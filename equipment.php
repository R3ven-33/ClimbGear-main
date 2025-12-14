<?php
// Include configuration and utility functions
require_once 'config.php';

// Start session if not already started
if (session_status() == PHP_SESSION_NONE) {
    session_start();
}

// Only allow POST requests for adding equipment
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendJsonResponse(['error' => 'Method not allowed'], 405);
}

// Require login and owner role
requireOwner();

// Get JSON input data
$input = getJsonInput();
if (!$input) {
    sendJsonResponse(['error' => 'Invalid JSON input'], 400);
}

// Validate required fields
$required_fields = ['name', 'description', 'category', 'daily_rate'];
foreach ($required_fields as $field) {
    if (!isset($input[$field]) || empty(trim($input[$field]))) {
        sendJsonResponse(['error' => "Field '$field' is required"], 400);
    }
}

// Sanitize inputs
$name = sanitizeInput($input['name']);
$description = sanitizeInput($input['description']);
$category = sanitizeInput($input['category']);
$daily_rate = floatval($input['daily_rate']);
$deposit = isset($input['deposit']) ? floatval($input['deposit']) : 0;
$status = isset($input['status']) ? sanitizeInput($input['status']) : 'available';

// Validate daily_rate
if ($daily_rate <= 0) {
    sendJsonResponse(['error' => 'Daily rate must be greater than 0'], 400);
}

// Validate status
$valid_statuses = ['available', 'rented', 'maintenance', 'unavailable'];
if (!in_array($status, $valid_statuses)) {
    sendJsonResponse(['error' => 'Invalid status'], 400);
}

// Get category_id from category name
try {
    $pdo = getDBConnection();
    $stmt = $pdo->prepare("SELECT id FROM equipment_categories WHERE name = ?");
    $stmt->execute([$category]);
    $category_row = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$category_row) {
        sendJsonResponse(['error' => 'Invalid category'], 400);
    }
    $category_id = $category_row['id'];
} catch (PDOException $e) {
    error_log("Database error: " . $e->getMessage());
    sendJsonResponse(['error' => 'Database error'], 500);
}

// Handle image upload if provided
$image_path = null;
if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
    $file = $_FILES['image'];

    // Validate file type
    $allowed_types = ALLOWED_EXTENSIONS;
    $file_extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    if (!in_array($file_extension, $allowed_types)) {
        sendJsonResponse(['error' => 'Invalid file type'], 400);
    }

    // Validate file size
    if ($file['size'] > MAX_FILE_SIZE) {
        sendJsonResponse(['error' => 'File size exceeds limit'], 400);
    }

    // Generate unique filename
    $unique_filename = generateRandomString() . '.' . $file_extension;
    $upload_path = UPLOAD_DIR . $unique_filename;

    // Ensure upload directory exists
    if (!is_dir(UPLOAD_DIR)) {
        mkdir(UPLOAD_DIR, 0755, true);
    }

    // Move uploaded file
    if (!move_uploaded_file($file['tmp_name'], $upload_path)) {
        sendJsonResponse(['error' => 'Failed to upload image'], 500);
    }

    $image_path = $upload_path;
}

// Insert equipment into database
try {
    $owner_id = getCurrentUserId();
    $stmt = $pdo->prepare("
        INSERT INTO equipment (owner_id, category_id, name, description, daily_rate, deposit, image_path, status, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
    ");
    $stmt->execute([$owner_id, $category_id, $name, $description, $daily_rate, $deposit, $image_path, $status]);

    $equipment_id = $pdo->lastInsertId();

    sendJsonResponse([
        'success' => true,
        'message' => 'Equipment added successfully',
        'equipment_id' => $equipment_id
    ], 201);

} catch (PDOException $e) {
    error_log("Database error: " . $e->getMessage());
    sendJsonResponse(['error' => 'Failed to add equipment'], 500);
}
?>

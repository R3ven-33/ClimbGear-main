<?php
// setup.php - Database setup and initialization

require_once 'config.php';

try {
    // Create database if it doesn't exist
    $pdo->exec("CREATE DATABASE IF NOT EXISTS " . DB_NAME);
    $pdo->exec("USE " . DB_NAME);

    // Read and execute the schema file
    $schema = file_get_contents('db_schema.sql');
    if ($schema === false) {
        throw new Exception("Could not read db_schema.sql file");
    }

    // Split the schema into individual statements
    $statements = array_filter(array_map('trim', explode(';', $schema)));

    foreach ($statements as $statement) {
        if (!empty($statement) && !preg_match('/^--/', $statement)) {
            $pdo->exec($statement);
        }
    }

    // Create default admin user if not exists
    $stmt = $pdo->prepare("SELECT COUNT(*) FROM users WHERE role = 'Owner'");
    $stmt->execute();
    $ownerCount = $stmt->fetchColumn();

    if ($ownerCount == 0) {
        $hashedPassword = password_hash('admin123', PASSWORD_DEFAULT);
        $stmt = $pdo->prepare("INSERT INTO users (username, email, password_hash, role, full_name, phone) VALUES (?, ?, ?, 'Owner', ?, ?)");
        $stmt->execute(['admin', 'admin@climbgear.com', $hashedPassword, 'Administrator', '+1234567890']);
        echo "Default admin user created: admin / admin123\n";
    }

    echo "Database setup completed successfully!\n";

} catch (PDOException $e) {
    die("Database setup failed: " . $e->getMessage());
} catch (Exception $e) {
    die("Setup failed: " . $e->getMessage());
}
?>

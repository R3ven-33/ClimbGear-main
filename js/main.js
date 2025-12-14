// js/main.js
// ClimbGear Application JavaScript

// Import IndexedDB utility for persistent image storage
import('./indexeddb.js').then(() => {
    console.log('IndexedDB utility loaded');
}).catch(console.error);

// Sample equipment data (in a real app, this would come from an API)
const equipmentData = [
    {
        id: 1,
        name: "2-Person Tent",
        description: "Lightweight and durable tent suitable for 2 people. Water-resistant with good ventilation.",
        daily_rate: 250000,
        deposit: 500000,
        category: "tent",
        image: "images/tent.jpg",
        status: "available"
    },
    {
        id: 2,
        name: "Sleeping Bag (-10°C)",
        description: "Warm sleeping bag suitable for cold weather conditions. Compact and lightweight.",
        daily_rate: 150000,
        deposit: 300000,
        category: "sleeping_bag",
        image: "images/sleeping_bag.jpg",
        status: "available"
    },
    {
        id: 3,
        name: "60L Hiking Backpack",
        description: "Spacious and comfortable backpack for long hikes. Multiple compartments and hydration system compatible.",
        daily_rate: 200000,
        deposit: 400000,
        category: "backpack",
        image: "images/backpack.jpg",
        status: "available"
    },
    {
        id: 4,
        name: "Hiking Shoes (Men/Women)",
        description: "Durable hiking shoes with excellent grip and ankle support for various terrains.",
        daily_rate: 180000,
        deposit: 350000,
        category: "hiking_shoes",
        image: "images/hiking_shoes.jpg",
        status: "available"
    },
    {
        id: 5,
        name: "Cooking Set",
        description: "Complete cooking set including pots, pans, utensils, and portable stove.",
        daily_rate: 100000,
        deposit: 200000,
        category: "cooking_gear",
        image: "images/cooking_gear.jpg",
        status: "available"
    },
    {
        id: 6,
        name: "Safety Harness",
        description: "Full-body safety harness for climbing and mountaineering activities.",
        daily_rate: 120000,
        deposit: 250000,
        category: "safety_gear",
        image: "images/safety_gear.jpg",
        status: "available"
    },
    {
        id: 7,
        name: "4-Person Family Tent",
        description: "Large tent suitable for family camping with separate rooms and vestibule.",
        daily_rate: 350000,
        deposit: 700000,
        category: "tent",
        image: "images/family_tent.jpg",
        status: "available"
    },
    {
        id: 8,
        name: "Ice Axe",
        description: "Professional grade ice axe for technical climbing and mountaineering.",
        daily_rate: 220000,
        deposit: 500000,
        category: "safety_gear",
        image: "images/ice_axe.jpg",
        status: "rented"
    }
];

// Sample rental data
const rentalData = [
    {
        id: 1,
        equipment_name: "2-Person Tent",
        start_date: "2025-01-15",
        end_date: "2025-01-20",
        total_amount: 1250000,
        status: "active"
    },
    {
        id: 2,
        equipment_name: "Sleeping Bag (-10°C)",
        start_date: "2025-02-10",
        end_date: "2025-02-15",
        total_amount: 750000,
        status: "upcoming"
    }
];

// Load featured equipment on the home page
function loadFeaturedEquipment() {
    updateEquipmentData(); // Load any saved equipment data

    const container = document.getElementById('featuredEquipment');
    if (!container) return;

    // Get first 3 equipment items
    const featuredItems = window.equipmentData.slice(0, 3);

    container.innerHTML = '';

    featuredItems.forEach(item => {
        const equipmentCard = createEquipmentCard(item);
        container.appendChild(equipmentCard);
    });
}

// Check if user is logged in
function isLoggedIn() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

// Get user role
function getUserRole() {
    return localStorage.getItem('userRole') || 'Pelanggan';
}

// Check if user role is owner or admin
function isOwnerOrAdmin() {
    const role = getUserRole();
    return role === 'Owner';
}

// Check if user is superadmin
function isSuperAdmin() {
    return false; // SuperAdmin role has been removed
}

// Get current user ID
function getCurrentUserId() {
    return localStorage.getItem('userId');
}

// Set user session
function setUserSession(user) {
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('username', user.username);
    localStorage.setItem('userRole', user.role);
    localStorage.setItem('userId', user.id);
    if (user.email) {
        localStorage.setItem('userEmail', user.email);
    }
}

// Clear user session
function clearUserSession() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userId');
    localStorage.removeItem('userEmail');
}

// Get all users from storage
function getAllUsers() {
    return JSON.parse(localStorage.getItem('users') || '[]');
}

// Save users to storage
function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

// Find user by username or email
function findUser(usernameOrEmail) {
    const users = getAllUsers();
    return users.find(user => user.username === usernameOrEmail || user.email === usernameOrEmail);
}

// Validate login credentials
function validateLogin(usernameOrEmail, password) {
    // Ensure default users are initialized if none exist
    initializeDefaultUsers();

    const user = findUser(usernameOrEmail);
    if (user && user.password_hash === password) {
        return user;
    }
    return null;
}

// Create equipment card element
function createEquipmentCard(equipment) {
    const col = document.createElement('div');
    col.className = 'col-md-4 mb-4';

    col.innerHTML = `
        <div class="card h-100 equipment-card">
            <img src="${equipment.image || 'images/default-equipment.jpg'}" class="card-img-top" alt="${equipment.name}">
            <div class="card-body d-flex flex-column">
                <h5 class="card-title">${equipment.name}</h5>
                <p class="card-text flex-grow-1">${equipment.description.substring(0, 100)}${equipment.description.length > 100 ? '...' : ''}</p>
                <div class="mt-auto">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="fw-bold text-primary">Rp ${formatCurrency(equipment.daily_rate)}/day</span>
                        ${equipment.deposit > 0 ? `<small class="text-muted">Deposit: Rp ${formatCurrency(equipment.deposit)}</small>` : ''}
                    </div>
                    <div class="d-flex justify-content-between">
                        <span class="badge bg-secondary">${formatCategoryName(equipment.category)}</span>
                        <span class="badge ${equipment.status === 'available' ? 'bg-success' : 'bg-danger'}">${capitalizeFirst(equipment.status)}</span>
                    </div>
                    ${isLoggedIn() ? `<a href="rent.html?equipment_id=${equipment.id}" class="btn btn-primary w-100 mt-2">Rent Now</a>` : `<a href="login.html" class="btn btn-primary w-100 mt-2">Login to Rent</a>`}
                </div>
            </div>
        </div>
    `;

    return col;
}

// Format currency (IDR)
function formatCurrency(amount) {
    return amount.toLocaleString('id-ID');
}

// Format category name for display
function formatCategoryName(category) {
    const categoryNames = {
        'tent': 'Tent',
        'sleeping_bag': 'Sleeping Bag',
        'backpack': 'Backpack',
        'hiking_shoes': 'Hiking Shoes',
        'cooking_gear': 'Cooking Gear',
        'safety_gear': 'Safety Gear'
    };
    
    return categoryNames[category] || capitalizeFirst(category.replace(/_/g, ' '));
}

// Capitalize first letter of string
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Load all equipment on equipment page
function loadAllEquipment() {
    updateEquipmentData(); // Load any saved equipment data

    const container = document.getElementById('equipmentContainer');
    if (!container) return;

    container.innerHTML = '';

    if (window.equipmentData.length === 0) {
        document.getElementById('noResults').classList.remove('d-none');
        return;
    }

    document.getElementById('noResults').classList.add('d-none');

    window.equipmentData.forEach(item => {
        const equipmentCard = createEquipmentCard(item);
        container.appendChild(equipmentCard);
    });
}

// Filter equipment by category
function filterEquipmentByCategory(category) {
    updateEquipmentData(); // Load any saved equipment data

    const container = document.getElementById('equipmentContainer');
    if (!container) return;

    container.innerHTML = '';

    let filteredItems = window.equipmentData;

    if (category) {
        filteredItems = window.equipmentData.filter(item => item.category === category);
    }

    if (filteredItems.length === 0) {
        document.getElementById('noResults').classList.remove('d-none');
        return;
    }

    document.getElementById('noResults').classList.add('d-none');

    filteredItems.forEach(item => {
        const equipmentCard = createEquipmentCard(item);
        container.appendChild(equipmentCard);
    });
}

// Search equipment based on form inputs
function searchEquipment() {
    const category = document.getElementById('categorySelect').value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    // In a real app, this would make an API call with these parameters
    // For this demo, we'll just navigate to the equipment page
    window.location.href = `equipment.html?category=${category}&start_date=${startDate}&end_date=${endDate}`;
}

// Load user rentals on dashboard
function loadUserRentals() {
    const tableBody = document.getElementById('rentalsTableBody');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    if (rentalData.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6" class="text-center">No rentals found</td></tr>';
        return;
    }
    
    rentalData.forEach(rental => {
        const row = document.createElement('tr');
        
        let statusClass = '';
        switch(rental.status) {
            case 'active':
                statusClass = 'text-success';
                break;
            case 'upcoming':
                statusClass = 'text-primary';
                break;
            case 'completed':
                statusClass = 'text-secondary';
                break;
            case 'cancelled':
                statusClass = 'text-danger';
                break;
            default:
                statusClass = 'text-warning';
        }
        
        row.innerHTML = `
            <td>${rental.equipment_name}</td>
            <td>${formatDate(rental.start_date)}</td>
            <td>${formatDate(rental.end_date)}</td>
            <td>Rp ${formatCurrency(rental.total_amount)}</td>
            <td><span class="badge ${statusClass}">${capitalizeFirst(rental.status)}</span></td>
            <td>
                <button class="btn btn-sm btn-outline-primary">Details</button>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Format date for display
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Simulate API call to get equipment by category
function getEquipmentByCategory(category) {
    if (!category) return equipmentData;
    return equipmentData.filter(item => item.category === category);
}

// Simulate login
function simulateLogin(username, password) {
    // This is just for demonstration
    if (username && password) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('username', username);
        window.location.href = 'customer_dashboard.html';
    } else {
        document.getElementById('loginError').classList.remove('d-none');
    }
}

// Initialize default users if none exist
function initializeDefaultUsers() {
    let users = getAllUsers();
    let hasOwner = users.some(user => user.username === 'owner');
    let hasCustomer = users.some(user => user.username === 'customer');

    if (!hasOwner) {
        users.push({
            id: Date.now(),
            username: 'owner',
            email: 'owner@climbgear.com',
            password_hash: 'owner123',
            role: 'Owner'
        });
    }

    if (!hasCustomer) {
        users.push({
            id: Date.now() + 1,
            username: 'customer',
            email: 'customer@climbgear.com',
            password_hash: 'customer123',
            role: 'Pelanggan'
        });
    }

    if (!hasOwner || !hasCustomer) {
        saveUsers(users);
    }
}

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeDefaultUsers();

    // Check if we're on the index page and need to load featured equipment
    if (document.getElementById('featuredEquipment')) {
        loadFeaturedEquipment();
    }

    // Check if we're on the equipment page and need to load equipment
    if (document.getElementById('equipmentContainer')) {
        loadAllEquipment();
    }

    // Check if we're on the dashboard and need to load rentals
    if (document.getElementById('rentalsTableBody')) {
        loadUserRentals();
    }

    // Check if we're on the add equipment page
    if (document.getElementById('equipmentForm')) {
        setupImageUpload();
    }
});

// Set up image upload functionality (for add_equipment.html)
function setupImageUpload() {
    const dropZone = document.getElementById('dropZone');
    const imageUpload = document.getElementById('imageUpload');
    const imagePreview = document.getElementById('imagePreview');
    const removeImageBtn = document.getElementById('removeImage');

    if (!dropZone) return; // Exit if elements don't exist

    // Click on drop zone to trigger file input
    dropZone.addEventListener('click', function() {
        imageUpload.click();
    });

    // Handle file selection
    imageUpload.addEventListener('change', function(e) {
        if (e.target.files && e.target.files[0]) {
            handleImageUpload(e.target.files[0]);
        }
    });

    // Drag and drop functionality
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, highlight, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, unhighlight, false);
    });

    function highlight() {
        dropZone.classList.add('dragover');
    }

    function unhighlight() {
        dropZone.classList.remove('dragover');
    }

    // Handle dropped file
    dropZone.addEventListener('drop', function(e) {
        const dt = e.dataTransfer;
        const file = dt.files[0];

        if (file && file.type.match('image.*')) {
            handleImageUpload(file);
        }
    });

    // Handle image preview and upload
    async function handleImageUpload(file) {
        // Check file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            alert('File size exceeds 5MB limit');
            return;
        }

        // Create a data URL for the image
        const reader = new FileReader();

        reader.onload = async function(event) {
            const imageData = event.target.result;

            // Store in IndexedDB for persistence
            try {
                const tempId = `temp_${Date.now()}`;
                await window.imageStorage.storeImage(tempId, imageData, file.name, file.type);
                window.currentImageId = tempId;
                window.currentImageData = imageData;
            } catch (error) {
                console.error('Failed to store image in IndexedDB:', error);
                alert('Failed to store image. Please try again.');
                return;
            }

            imagePreview.src = event.target.result;
            imagePreview.style.display = 'block';
            removeImageBtn.classList.remove('d-none');
        }

        reader.readAsDataURL(file);
    }

    // Remove image
    removeImageBtn.addEventListener('click', async function() {
        imagePreview.src = '';
        imagePreview.style.display = 'none';
        removeImageBtn.classList.add('d-none');
        imageUpload.value = '';

        // Remove from IndexedDB if exists
        if (window.currentImageId) {
            try {
                await window.imageStorage.deleteImage(window.currentImageId.split('_')[1]); // Extract equipment ID
                window.currentImageId = null;
            } catch (error) {
                console.error('Failed to delete image:', error);
            }
        }
    });
}

// Add new equipment (for add_equipment.html)
async function addNewEquipment() {
    // Get form data
    const name = document.getElementById('equipmentName')?.value;
    const description = document.getElementById('equipmentDescription')?.value;
    const category = document.getElementById('category')?.value;
    const status = document.getElementById('status')?.value;
    const dailyRate = document.getElementById('dailyRate')?.value;
    const deposit = document.getElementById('deposit')?.value;

    if (!name || !description || !category || !dailyRate) {
        alert('Please fill in all required fields');
        return;
    }

    // Generate equipment ID
    const equipmentId = Date.now();

    // Handle image storage
    let imageUrl = 'images/default-equipment.jpg'; // Default image

    if (window.currentImageId && window.currentImageData) {
        try {
            // Update the image with the actual equipment ID
            await window.imageStorage.updateImage(equipmentId, window.currentImageData, 'uploaded_image.jpg', 'image/jpeg');
            imageUrl = `data:image/jpeg;base64,${window.currentImageData.split(',')[1]}`; // Use data URL for display
        } catch (error) {
            console.error('Failed to store image:', error);
            alert('Failed to store image. Equipment will be saved without image.');
        }
    }

    // Create new equipment object
    const newEquipment = {
        id: equipmentId,
        name: name,
        description: description,
        daily_rate: parseFloat(dailyRate),
        deposit: parseFloat(deposit) || 0,
        category: category,
        image: imageUrl,
        status: status || 'available'
    };

    // In a real application, this would be sent to the backend API
    // For this demo, we'll just store it in localStorage
    let equipmentList = JSON.parse(localStorage.getItem('equipmentData') || JSON.stringify(equipmentData));
    equipmentList.push(newEquipment);
    localStorage.setItem('equipmentData', JSON.stringify(equipmentList));

    // Show success message
    alert('Equipment added successfully!');

    // Reset form
    document.getElementById('equipmentForm').reset();

    // Reset image preview and references
    if (document.getElementById('imagePreview')) {
        document.getElementById('imagePreview').src = '';
        document.getElementById('imagePreview').style.display = 'none';
        document.getElementById('removeImage').classList.add('d-none');
        document.getElementById('imageUpload').value = '';
        window.currentImageId = null;
        window.currentImageData = null;
    }

    // In a real app, redirect to equipment list or dashboard
    // setTimeout(() => {
    //     window.location.href = 'owner_equipment.html';
    // }, 1000);
}

// Load equipment data from localStorage or fallback to default
function loadEquipmentData() {
    const savedData = localStorage.getItem('equipmentData');
    return savedData ? JSON.parse(savedData) : equipmentData;
}

// Update equipment data array to use local storage data
function updateEquipmentData() {
    // Update the global equipmentData array with stored data
    const storedData = loadEquipmentData();
    if (storedData.length > 0) {
        // If we have stored data, use it instead of the default
        window.equipmentData = storedData;
    }
}
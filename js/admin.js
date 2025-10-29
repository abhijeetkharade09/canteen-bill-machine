// Admin interface functionality

// Show admin login
function showAdminLogin() {
    // Clear password field first
    document.getElementById('adminPassword').value = '';
    // Show login screen
    document.getElementById('loginScreen').style.display = 'flex';
}

// Admin login
function adminLogin(e) {
    e.preventDefault();
    
    const passwordInput = document.getElementById('adminPassword');
    const password = passwordInput.value;
    
    // Default password for demo
    if (password === 'abhi@2004') {
        // Clear the password field
        passwordInput.value = '';
        
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('userView').style.display = 'none';
        document.getElementById('adminPanel').style.display = 'block';
        
        // Render admin menu
        renderAdminMenu();
    } else {
        alert('Incorrect password!');
        // Clear the password on failed attempt
        passwordInput.value = '';
        passwordInput.focus();
    }
}

// Close login screen
function closeLoginScreen() {
    // Clear password field
    document.getElementById('adminPassword').value = '';
    // Hide login screen
    document.getElementById('loginScreen').style.display = 'none';
}

// Show user view
function showUserView() {
    // Clear password field when leaving admin view
    document.getElementById('adminPassword').value = '';
    
    document.getElementById('userView').style.display = 'block';
    document.getElementById('adminPanel').style.display = 'none';
    document.getElementById('loginScreen').style.display = 'none';
}

// Render admin menu
function renderAdminMenu() {
    const adminMenuList = document.getElementById('adminMenuList');
    adminMenuList.innerHTML = '';
    
    if (menuItems.length === 0) {
        adminMenuList.innerHTML = '<div class="no-items">No menu items found</div>';
        return;
    }
    
    menuItems.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-list-item';
        
        menuItem.innerHTML = `
            <div>
                <div class="item-name">${item.name}</div>
                <div class="item-price">₹${item.price.toFixed(2)} • ${getCategoryName(item.category)}</div>
            </div>
            <div class="menu-item-actions">
                <button class="btn btn-primary edit-btn" data-id="${item.id}">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-danger delete-btn" data-id="${item.id}">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        `;
        
        adminMenuList.appendChild(menuItem);
    });
    
    // Add event listeners to admin buttons
    document.querySelectorAll('.edit-btn').forEach(button => {
        button.addEventListener('click', function() {
            editItem(parseInt(this.dataset.id));
        });
    });
    
    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', function() {
            deleteItem(parseInt(this.dataset.id));
        });
    });
}

// Add new item
function addNewItem(e) {
    e.preventDefault();
    
    const name = document.getElementById('itemName').value;
    const price = parseFloat(document.getElementById('itemPrice').value);
    const category = document.getElementById('itemCategory').value;
    const image = document.getElementById('itemImage').value;
    
    // Generate new ID
    const newId = generateItemId();
    
    // Add new item
    menuItems.push({
        id: newId,
        name,
        price,
        category,
        image
    });
    
    // Save and update display
    saveAllData();
    renderAdminMenu();
    
    // Reset form
    document.getElementById('addItemForm').reset();
    
    alert('Item added successfully!');
}

// Edit item
function editItem(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    if (!item) return;
    
    const newName = prompt('Enter new name:', item.name);
    if (newName === null) return;
    
    const newPrice = parseFloat(prompt('Enter new price:', item.price));
    if (isNaN(newPrice)) {
        alert('Invalid price!');
        return;
    }
    
    item.name = newName;
    item.price = newPrice;
    
    // Save and update display
    saveAllData();
    renderAdminMenu();
    
    alert('Item updated successfully!');
}

// Delete item
function deleteItem(itemId) {
    if (!confirm('Are you sure you want to delete this item?')) return;
    
    menuItems = menuItems.filter(item => item.id !== itemId);
    
    // Save and update display
    saveAllData();
    renderAdminMenu();
    
    alert('Item deleted successfully!');
}
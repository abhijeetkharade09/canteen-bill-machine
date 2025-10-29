// User interface functionality

// Render menu items
function renderMenuItems(items = menuItems) {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = '';
    
    if (items.length === 0) {
        menuGrid.innerHTML = '<div class="no-items">No items found</div>';
        return;
    }
    
    items.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.dataset.id = item.id;
        
        menuItem.innerHTML = `
            <div class="item-image">
                ${item.image ? 
                    `<img src="${item.image}" alt="${item.name}" style="width:100%; height:100%; object-fit:cover;">` : 
                    `<i class="fas fa-utensils"></i>`
                }
            </div>
            <div class="item-details">
                <div class="item-name">${item.name}</div>
                <div class="item-price">₹${item.price.toFixed(2)}</div>
            </div>
        `;
        
        menuItem.addEventListener('click', function() {
            addToCart(item.id);
        });
        
        menuGrid.appendChild(menuItem);
    });
}

// Filter items by category
function filterItemsByCategory(category) {
    if (category === 'all') {
        renderMenuItems();
    } else {
        const filteredItems = menuItems.filter(item => item.category === category);
        renderMenuItems(filteredItems);
    }
}

// Filter items by name
function filterItemsByName(searchTerm) {
    if (!searchTerm) {
        const activeCategory = document.querySelector('.category-btn.active').dataset.category;
        filterItemsByCategory(activeCategory);
        return;
    }
    
    const filteredItems = menuItems.filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    renderMenuItems(filteredItems);
}

// Add item to cart
function addToCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    if (!item) return;
    
    const existingItem = cart.find(i => i.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    saveCart();
}

// Update cart display
function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const itemCount = document.getElementById('itemCount');
    const subtotalEl = document.getElementById('subtotal');
    const discountEl = document.getElementById('discount');
    const gstEl = document.getElementById('gst');
    const grandTotalEl = document.getElementById('grandTotal');
    
    // Update item count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    itemCount.textContent = totalItems;
    
    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discount = subtotal * 0.05;
    const gst = (subtotal - discount) * 0.12;
    const grandTotal = subtotal - discount + gst;
    
    // Update display
    subtotalEl.textContent = subtotal.toFixed(2);
    discountEl.textContent = discount.toFixed(2);
    gstEl.textContent = gst.toFixed(2);
    grandTotalEl.textContent = grandTotal.toFixed(2);
    
    // Render cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        return;
    }
    
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        cartItem.innerHTML = `
            <div class="item-info">
                <div class="item-name">${item.name}</div>
                <div class="item-price">₹${item.price.toFixed(2)}</div>
            </div>
            <div class="quantity-controls">
                <button class="quantity-btn decrease-btn" data-id="${item.id}">
                    <i class="fas fa-minus"></i>
                </button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn increase-btn" data-id="${item.id}">
                    <i class="fas fa-plus"></i>
                </button>
                <button class="remove-btn" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        
        cartItems.appendChild(cartItem);
    });
    
    // Add event listeners to cart buttons
    document.querySelectorAll('.decrease-btn').forEach(button => {
        button.addEventListener('click', function() {
            updateQuantity(parseInt(this.dataset.id), -1);
        });
    });
    
    document.querySelectorAll('.increase-btn').forEach(button => {
        button.addEventListener('click', function() {
            updateQuantity(parseInt(this.dataset.id), 1);
        });
    });
    
    document.querySelectorAll('.remove-btn').forEach(button => {
        button.addEventListener('click', function() {
            removeFromCart(parseInt(this.dataset.id));
        });
    });
}

// Update item quantity
function updateQuantity(itemId, change) {
    const item = cart.find(i => i.id === itemId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(itemId);
    } else {
        updateCartDisplay();
        saveCart();
    }
}

// Remove item from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartDisplay();
    saveCart();
}

// Clear cart
function clearCart() {
    if (cart.length === 0) return;
    
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        updateCartDisplay();
        saveCart();
    }
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discount = subtotal * 0.05;
    const gst = (subtotal - discount) * 0.12;
    const grandTotal = subtotal - discount + gst;
    
    // Generate receipt
    generateReceipt(subtotal, discount, gst, grandTotal);
    
    // Save as last bill
    lastBill = {
        date: new Date().toLocaleString(),
        items: [...cart],
        subtotal,
        discount,
        gst,
        grandTotal
    };
    
    // Clear cart
    cart = [];
    updateCartDisplay();
    
    // Save data and display last bill
    saveAllData();
    displayLastBill();
}

// Generate receipt
function generateReceipt(subtotal, discount, gst, grandTotal) {
    const receiptItems = document.getElementById('receiptItems');
    const receiptSubtotal = document.getElementById('receiptSubtotal');
    const receiptDiscount = document.getElementById('receiptDiscount');
    const receiptGst = document.getElementById('receiptGst');
    const receiptGrandTotal = document.getElementById('receiptGrandTotal');
    const receiptBillNo = document.getElementById('receiptBillNo');
    const receiptDate = document.getElementById('receiptDate');
    
    // Generate random bill number
    const billNo = 'B' + Math.floor(1000 + Math.random() * 9000);
    receiptBillNo.textContent = billNo;
    
    // Set date
    receiptDate.textContent = new Date().toLocaleString();
    
    // Render receipt items
    receiptItems.innerHTML = '';
    cart.forEach(item => {
        const receiptItem = document.createElement('div');
        receiptItem.className = 'receipt-item';
        
        receiptItem.innerHTML = `
            <div>${item.name} x ${item.quantity}</div>
            <div>₹${(item.price * item.quantity).toFixed(2)}</div>
        `;
        
        receiptItems.appendChild(receiptItem);
    });
    
    // Update totals
    receiptSubtotal.textContent = subtotal.toFixed(2);
    receiptDiscount.textContent = discount.toFixed(2);
    receiptGst.textContent = gst.toFixed(2);
    receiptGrandTotal.textContent = grandTotal.toFixed(2);
    
    // Show receipt modal
    receiptModal.style.display = 'flex';
}

// Print receipt
function printReceipt() {
    const receiptContent = document.querySelector('.receipt-container').innerHTML;
    const originalContent = document.body.innerHTML;
    
    document.body.innerHTML = receiptContent;
    window.print();
    document.body.innerHTML = originalContent;
    
    // Re-initialize the application
    loadData();
    renderMenuItems();
    updateCartDisplay();
    setupEventListeners();
}

// Display last bill
function displayLastBill() {
    if (!lastBill) return;
    
    const lastBillSection = document.getElementById('lastBillSection');
    const lastBillDate = document.getElementById('lastBillDate');
    const lastBillContent = document.getElementById('lastBillContent');
    
    lastBillSection.style.display = 'block';
    lastBillDate.textContent = lastBill.date;
    
    let contentHTML = '';
    lastBill.items.forEach(item => {
        contentHTML += `
            <div class="bill-row">
                <span>${item.name} x ${item.quantity}</span>
                <span>₹${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `;
    });
    
    contentHTML += `
        <div class="bill-row">
            <span>Subtotal:</span>
            <span>₹${lastBill.subtotal.toFixed(2)}</span>
        </div>
        <div class="bill-row">
            <span>Discount:</span>
            <span>₹${lastBill.discount.toFixed(2)}</span>
        </div>
        <div class="bill-row">
            <span>GST:</span>
            <span>₹${lastBill.gst.toFixed(2)}</span>
        </div>
        <div class="bill-row bill-total">
            <span>Grand Total:</span>
            <span>₹${lastBill.grandTotal.toFixed(2)}</span>
        </div>
    `;
    
    lastBillContent.innerHTML = contentHTML;
}
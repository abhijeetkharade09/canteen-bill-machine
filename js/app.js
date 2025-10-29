// Main application initialization

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Load data from localStorage
    loadData();
    
    // Initialize user view
    renderMenuItems();
    updateCartDisplay();
    
    // Set up event listeners
    setupEventListeners();
});

// Set up event listeners
function setupEventListeners() {
    // Navigation buttons
    document.getElementById('adminViewBtn').addEventListener('click', showAdminLogin);
    document.getElementById('userViewBtn').addEventListener('click', showUserView);
    document.getElementById('backToUserBtn').addEventListener('click', showUserView);
    
    // Category filters
    document.querySelectorAll('.category-btn').forEach(button => {
        button.addEventListener('click', function() {
            document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            filterItemsByCategory(this.dataset.category);
        });
    });
    
    // Search functionality
    document.getElementById('searchInput').addEventListener('input', function() {
        filterItemsByName(this.value);
    });
    
    // Cart actions
    document.getElementById('checkoutBtn').addEventListener('click', checkout);
    document.getElementById('clearCartBtn').addEventListener('click', clearCart);
    
    // Admin functionality
    document.getElementById('loginForm').addEventListener('submit', adminLogin);
    document.getElementById('loginCloseBtn').addEventListener('click', closeLoginScreen);
    
    // Close login when clicking outside
    document.getElementById('loginScreen').addEventListener('click', function(e) {
        if (e.target === this) {
            closeLoginScreen();
        }
    });
    
    // Tab functionality
    document.querySelectorAll('.tab-btn').forEach(button => {
        button.addEventListener('click', function() {
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            document.querySelectorAll('.tab-content').forEach(content => content.style.display = 'none');
            document.getElementById(this.dataset.tab + 'Tab').style.display = 'block';
        });
    });
    
    document.getElementById('addItemForm').addEventListener('submit', addNewItem);
    
    // Receipt actions
    document.getElementById('printReceiptBtn').addEventListener('click', printReceipt);
    document.getElementById('closeReceiptBtn').addEventListener('click', function() {
        document.getElementById('receiptModal').style.display = 'none';
    });
}
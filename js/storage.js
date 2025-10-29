// Storage management for Smart Canteen System

// Sample menu data
const defaultMenuItems = [
    { id: 1, name: "Butter Chicken", price: 220, category: "hot", image: "" },
    { id: 2, name: "Paneer Butter Masala", price: 180, category: "hot", image: "" },
    { id: 3, name: "Veg Biryani", price: 150, category: "hot", image: "" },
    { id: 4, name: "Samosa", price: 30, category: "snacks", image: "" },
    { id: 5, name: "Vada Pav", price: 25, category: "snacks", image: "" },
    { id: 6, name: "Pav Bhaji", price: 80, category: "snacks", image: "" },
    { id: 7, name: "Dosa", price: 70, category: "south", image: "" },
    { id: 8, name: "Idli Sambar", price: 60, category: "south", image: "" },
    { id: 9, name: "Uttapam", price: 90, category: "south", image: "" },
    { id: 10, name: "Coffee", price: 30, category: "beverages", image: "" },
    { id: 11, name: "Tea", price: 20, category: "beverages", image: "" },
    { id: 12, name: "Fresh Lime", price: 40, category: "beverages", image: "" }
];

// Initialize data
let menuItems = [];
let cart = [];
let lastBill = null;

// Load data from localStorage
function loadData() {
    const savedMenu = localStorage.getItem('canteenMenu');
    const savedCart = localStorage.getItem('canteenCart');
    const savedLastBill = localStorage.getItem('canteenLastBill');
    
    if (savedMenu) {
        menuItems = JSON.parse(savedMenu);
    } else {
        menuItems = [...defaultMenuItems];
        saveMenu();
    }
    
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    
    if (savedLastBill) {
        lastBill = JSON.parse(savedLastBill);
    }
}

// Save menu to localStorage
function saveMenu() {
    localStorage.setItem('canteenMenu', JSON.stringify(menuItems));
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('canteenCart', JSON.stringify(cart));
}

// Save last bill to localStorage
function saveLastBill() {
    localStorage.setItem('canteenLastBill', JSON.stringify(lastBill));
}

// Save all data
function saveAllData() {
    saveMenu();
    saveCart();
    if (lastBill) {
        saveLastBill();
    }
}

// Get category name
function getCategoryName(category) {
    const categories = {
        'hot': 'Hot Meals',
        'snacks': 'Snacks',
        'south': 'South Indian',
        'beverages': 'Beverages'
    };
    
    return categories[category] || 'Unknown';
}

// Generate new item ID
function generateItemId() {
    return menuItems.length > 0 ? Math.max(...menuItems.map(item => item.id)) + 1 : 1;
}
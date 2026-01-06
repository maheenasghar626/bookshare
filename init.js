// Initialize empty database on first visit
function initializeDatabase() {
    // Check if this is first visit
    if (!localStorage.getItem('bookRentalInitialized')) {
        // Initialize empty arrays
        localStorage.setItem('bookRentalUsers', JSON.stringify([]));
        localStorage.setItem('bookRentalBooks', JSON.stringify([]));
        localStorage.setItem('bookRentalOrders', JSON.stringify([]));
        localStorage.setItem('bookRentalMessages', JSON.stringify([]));
        
        // Mark as initialized
        localStorage.setItem('bookRentalInitialized', 'true');
        
        console.log('Database initialized with empty data');
    }
}

// Run initialization on page load
document.addEventListener('DOMContentLoaded', initializeDatabase);
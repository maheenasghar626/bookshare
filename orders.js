// Order Management
class OrderManager {
    static getAllOrders() {
        return JSON.parse(localStorage.getItem('bookRentalOrders')) || [];
    }
    
    static getUserOrders(userId) {
        const orders = this.getAllOrders();
        return orders.filter(order => order.userId == userId);
    }
    
    static createOrder(order) {
        const orders = this.getAllOrders();
        orders.push(order);
        localStorage.setItem('bookRentalOrders', JSON.stringify(orders));
        return order;
    }
    
    static cancelOrder(orderId) {
        const orders = this.getAllOrders();
        const orderIndex = orders.findIndex(order => order.orderId === orderId);
        
        if (orderIndex !== -1) {
            orders[orderIndex].status = 'Cancelled';
            localStorage.setItem('bookRentalOrders', JSON.stringify(orders));
            return true;
        }
        return false;
    }
}
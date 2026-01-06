// Authentication System
class AuthManager {
    static checkAuth() {
        return localStorage.getItem('currentUser') !== null;
    }
    
    static getCurrentUser() {
        return JSON.parse(localStorage.getItem('currentUser'));
    }
    
    static login(email, password) {
        const users = JSON.parse(localStorage.getItem('bookRentalUsers')) || [];
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            const { password: pwd, ...userWithoutPassword } = user;
            localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
            return true;
        }
        return false;
    }
    
    static logout() {
        localStorage.removeItem('currentUser');
    }
    
    static signup(userData) {
        const users = JSON.parse(localStorage.getItem('bookRentalUsers')) || [];
        
        // Check if user exists
        if (users.some(u => u.email === userData.email)) {
            return false;
        }
        
        // Add new user
        users.push(userData);
        localStorage.setItem('bookRentalUsers', JSON.stringify(users));
        
        // Store session
        const { password, ...userWithoutPassword } = userData;
        localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
        
        return true;
    }
}
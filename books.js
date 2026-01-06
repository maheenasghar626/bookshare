// Book Management
class BookManager {
    static getAllBooks() {
        return JSON.parse(localStorage.getItem('bookRentalBooks')) || [];
    }
    
    static getBookById(id) {
        const books = this.getAllBooks();
        return books.find(book => book.id == id);
    }
    
    static addBook(book) {
        const books = this.getAllBooks();
        books.push(book);
        localStorage.setItem('bookRentalBooks', JSON.stringify(books));
        return book;
    }
    
    static searchBooks(query) {
        const books = this.getAllBooks();
        const searchTerm = query.toLowerCase();
        
        return books.filter(book => 
            book.title.toLowerCase().includes(searchTerm) ||
            book.author.toLowerCase().includes(searchTerm) ||
            book.category.toLowerCase().includes(searchTerm)
        );
    }
    
    static filterByCategory(category) {
        const books = this.getAllBooks();
        return books.filter(book => book.category === category);
    }
    
    // NEW: Add rating functions
    static addRating(bookId, userId, rating, comment = '') {
        const books = this.getAllBooks();
        const bookIndex = books.findIndex(book => book.id == bookId);
        
        if (bookIndex === -1) return false;
        
        if (!books[bookIndex].ratings) {
            books[bookIndex].ratings = [];
        }
        
        // Check if user already rated
        const existingRatingIndex = books[bookIndex].ratings.findIndex(r => r.userId == userId);
        
        if (existingRatingIndex !== -1) {
            // Update existing rating
            books[bookIndex].ratings[existingRatingIndex] = {
                userId,
                rating,
                comment,
                date: new Date().toISOString()
            };
        } else {
            // Add new rating
            books[bookIndex].ratings.push({
                userId,
                rating,
                comment,
                date: new Date().toISOString()
            });
        }
        
        // Calculate average rating
        const totalRatings = books[bookIndex].ratings.length;
        const sumRatings = books[bookIndex].ratings.reduce((sum, r) => sum + r.rating, 0);
        books[bookIndex].averageRating = totalRatings > 0 ? (sumRatings / totalRatings).toFixed(1) : 0;
        books[bookIndex].totalRatings = totalRatings;
        
        localStorage.setItem('bookRentalBooks', JSON.stringify(books));
        return true;
    }
    
    static getBookRating(bookId) {
        const book = this.getBookById(bookId);
        return {
            averageRating: book?.averageRating || 0,
            totalRatings: book?.totalRatings || 0,
            ratings: book?.ratings || []
        };
    }
    
    static getUserRating(bookId, userId) {
        const book = this.getBookById(bookId);
        if (!book || !book.ratings) return null;
        return book.ratings.find(r => r.userId == userId);
    }
    
    static getTopRatedBooks(limit = 6) {
        const books = this.getAllBooks();
        return books
            .filter(book => book.averageRating >= 4)
            .sort((a, b) => b.averageRating - a.averageRating)
            .slice(0, limit);
    }
}
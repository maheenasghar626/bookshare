// Book Upload Handler
class BookUploader {
    static validateBookData(bookData) {
        const required = ['title', 'author', 'category', 'condition', 'price', 'description'];
        
        for (const field of required) {
            if (!bookData[field] || bookData[field].trim() === '') {
                return { valid: false, message: `Please fill in ${field}` };
            }
        }
        
        if (bookData.price <= 0) {
            return { valid: false, message: 'Price must be greater than 0' };
        }
        
        return { valid: true };
    }
    
    static uploadBook(bookData) {
        const validation = this.validateBookData(bookData);
        if (!validation.valid) {
            return { success: false, message: validation.message };
        }
        
        const books = JSON.parse(localStorage.getItem('bookRentalBooks')) || [];
        books.push(bookData);
        localStorage.setItem('bookRentalBooks', JSON.stringify(books));
        
        return { success: true, book: bookData };
    }
}
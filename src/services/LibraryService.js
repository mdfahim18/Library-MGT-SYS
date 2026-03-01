export class LibrarySystem {
  #books;

  constructor() {
    this.#books = JSON.parse(localStorage.getItem('libraryBooks')) || [];
  }

  addBook(book) {
    this.#books.push(book);
    localStorage.setItem('libraryBooks', JSON.stringify(this.#books));
  }

  removeBook(bookId) {
    this.#books = this.#books.filter((book) => book.id !== bookId);
    localStorage.setItem('libraryBooks', JSON.stringify(this.#books));
  }

  getAvailableBooks() {
    return this.#books.filter((book) => book.isAvailable);
  }

  getAllBooks() {
    return this.#books;
  }

  getBookById(id) {
    return this.#books.find((b) => b.id === id);
  }
}

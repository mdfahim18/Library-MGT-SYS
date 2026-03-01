import { User } from './User';

const borrowedMap = new WeakMap();

export class Member extends User {
  constructor(name, email) {
    super(name, email);
    const borrowedFromStorage =
      JSON.parse(localStorage.getItem('borrowedBooks')) || [];
    borrowedMap.set(this, borrowedFromStorage);
  }

  borrowBook(book) {
    const borrowed = borrowedMap.get(this);
    borrowed.push(book.id);
    book.isAvailable = false;

    localStorage.setItem('borrowedBooks', JSON.stringify(borrowed));
  }

  returnBook(book) {
    const borrowed = borrowedMap.get(this);

    const updatedBorrowed = borrowed.filter((id) => id !== book.id);

    borrowedMap.set(this, updatedBorrowed);

    book.isAvailable = true;

    localStorage.setItem('borrowedBooks', JSON.stringify(updatedBorrowed));
  }

  getBorrowedBooks(library) {
    const borrowed = borrowedMap.get(this);

    return borrowed.map((id) => library.getBookById(id)).filter(Boolean);
  }
  getRole() {
    return 'Member';
  }
}

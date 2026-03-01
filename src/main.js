import { Admin } from './modules/Admin';
import { Book } from './modules/Book';
import { Member } from './modules/Member';
import { LibrarySystem } from './services/LibraryService';

const userSwitcher = document.getElementById('userSwitcher');

const bookSection = document.getElementById('bookSection');
const availableSection = document.getElementById('availableSection');
const borrowedSection = document.getElementById('borrowedSection');

const bookForm = document.getElementById('bookForm');
const bookList = document.getElementById('bookList');
const borrowedList = document.getElementById('borrowedList');

let currentUser = new Member('John Doe', 'john@gmail.com');
let library = new LibrarySystem();

userSwitcher.addEventListener('change', (e) => {
  const selected = e.target.value;
  currentUser =
    selected === 'admin'
      ? new Admin('Alice', 'alice@gmail.com')
      : new Member('John Doe', 'john@gmail.com');

  bookSection.style.display = selected === 'admin' ? 'block' : 'none';
  borrowedSection.style.display = selected === 'member' ? 'block' : 'none';

  renderBooks();
});

bookForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;
  const genre = document.getElementById('genre').value;

  const book = new Book(title, author, genre, true);
  library.addBook(book);

  renderBooks();
  bookForm.reset();
});

function renderBooks() {
  bookList.innerHTML = '';
  library.getAllBooks().forEach((book) => {
    const li = document.createElement('li');

    li.className =
      'bg-white p-4 rounded shadow flex justify-between items-center';

    let controls = '';

    if (currentUser.getRole() === 'Member' && book.isAvailable) {
      controls = `<button class='bg-green-500 text-white px-3 py-1 rounded' data-action='borrow' data-id='${book.id}'>Borrow</button>`;
    } else if (currentUser.getRole() === 'Admin') {
      controls = `<div><span class='text-sm text-gray-500'>
      ${book.isAvailable ? 'Available' : 'Borrowed'}</span>
      <button class="bg-red-600 text-white px-3 py-1 rounded"
        data-action="delete"
        data-id="${book.id}">
        Delete
      </button>
      </div>
      `;
    }

    li.innerHTML = `
    <div>
      <strong>${book.title}</strong> by ${book.author} <em>${book.genre}</em>
      </div>
      ${controls}
    `;

    bookList.appendChild(li);
  });
}

function renderBorrowed() {
  borrowedList.innerHTML = '';

  if (currentUser.getRole() !== 'Member') return;

  const borrowedBooks = currentUser.getBorrowedBooks(library);

  borrowedBooks.forEach((book) => {
    const li = document.createElement('li');
    li.className =
      'bg-yellow-100 p-4 rounded shadow flex justify-between items-center';
    li.innerHTML = `
        <div>
            ${book.title} by ${book.author}
        </div>
        <button class='bg-red-500 text-white px-3 py-1 rounded' data-action='return' data-id='${book.id}'>Return</button>
    `;
    borrowedList.appendChild(li);
  });
}

function removeBookFromBorrowed(bookId) {
  const borrowed = JSON.parse(localStorage.getItem('borrowedBooks')) || [];

  const updated = borrowed.filter((id) => id !== bookId);

  localStorage.setItem('borrowedBooks', JSON.stringify(updated));
}
bookList.addEventListener('click', (e) => {
  if (e.target.tagName === 'BUTTON') {
    const id = e.target.getAttribute('data-id');
    const action = e.target.getAttribute('data-action');
    const book = library.getBookById(id);
    console.log(id);
    console.log(book);

    if (
      action === 'borrow' &&
      currentUser.getRole() === 'Member' &&
      book.isAvailable
    ) {
      currentUser.borrowBook(book);
      renderBooks();
      renderBorrowed();
    }

    if (currentUser.getRole() === 'Admin' && action === 'delete') {
      library.removeBook(id);
      removeBookFromBorrowed(id);
      renderBooks();
      renderBorrowed();
    }
  }
});

borrowedList.addEventListener('click', (e) => {
  if (e.target.tagName === 'BUTTON') {
    const id = e.target.getAttribute('data-id');
    const action = e.target.getAttribute('data-action');
    const book = library.getBookById(id);
    console.log(id);
    console.log(book);

    if (action === 'return' && currentUser.getRole() === 'Member') {
      currentUser.returnBook(book);
      renderBooks();
      renderBorrowed();
    }
  }
});

bookSection.style.display = 'none';
renderBooks();
renderBorrowed();

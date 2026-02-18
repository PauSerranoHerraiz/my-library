const myLibrary = [];

function Book(title, author, pages, read) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = Number(pages);
  this.read = read;
}

Book.prototype.toggleRead = function () {
  this.read = !this.read;
};

function addBookToLibrary(title, author, pages, read) {
  const book = new Book(title, author, pages, read);
  myLibrary.push(book);
}

addBookToLibrary("Dungeon Crawler Carl", "Matt Dinniman", 446, true);
addBookToLibrary("Dune", "Frank Herbert", 412, false);

const libraryDiv = document.getElementById("library");

function renderLibrary() {
  libraryDiv.innerHTML = "";

  myLibrary.forEach((book) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.id = book.id;

    card.innerHTML = `
      <h3>${book.title}</h3>
      <p>${book.author}</p>
      <p>${book.pages} pages</p>
      <p>${book.read ? "Read" : "Not read"}</p>
      <button class="toggle">Read</button>
      <button class="delete">Delete</button>
    `;

    libraryDiv.appendChild(card);
  });
}

libraryDiv.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;

  const id = card.dataset.id;

  if (e.target.classList.contains("delete")) {
    const index = myLibrary.findIndex((book) => book.id === id);
    if (index !== -1) {
      myLibrary.splice(index, 1);
      renderLibrary();
    }
  }

  if (e.target.classList.contains("toggle")) {
    const book = myLibrary.find((book) => book.id === id);
    if (book) {
      book.toggleRead();
      renderLibrary();
    }
  }
});

const dialog = document.getElementById("bookDialog");
const newBookBtn = document.getElementById("newBookBtn");

newBookBtn.addEventListener("click", () => {
  dialog.showModal();
});

document.getElementById("closeDialog").addEventListener("click", () => {
  dialog.close();
});

const form = document.getElementById("bookForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = document.getElementById("pages").value;
  const read = document.getElementById("read").checked;

  addBookToLibrary(title, author, pages, read);

  renderLibrary();
  form.reset();
  dialog.close();
});

renderLibrary();

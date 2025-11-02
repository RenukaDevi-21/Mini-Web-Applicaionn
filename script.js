const apiURL = "http://localhost:3001/books";

async function fetchBooks() {
  const res = await fetch(apiURL);
  const books = await res.json();
  const tbody = document.querySelector("#bookTable tbody");
  tbody.innerHTML = "";

  books.forEach(book => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${book.book_id}</td>
      <td>${book.title}</td>
      <td>${book.author}</td>
      <td>${book.price}</td>
    `;
    tbody.appendChild(row);
  });
}

document.querySelector("#bookForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const book = {
    book_id: document.getElementById("book_id").value,
    title: document.getElementById("title").value,
    author: document.getElementById("author").value,
    price: document.getElementById("price").value
  };

  await fetch(apiURL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(book)
  });

  e.target.reset();
  fetchBooks();
});

fetchBooks();

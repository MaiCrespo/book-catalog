import { useEffect, useState } from "react";
import BookCard from "./components/BookCard";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const bookIDs = ["9781617294136", "9781789957645"];
    Promise.all(
      bookIDs.map((id) =>
        fetch(`https://api.itbook.store/1.0/books/${id}`).then((res) =>
          res.json()
        )
      )
    ).then(setBooks);
  }, []);

  return (
    <div className="App">
      <header>
        <h1>My Book Catalog</h1>
      </header>

      <main>
        <div className="book-grid">
          {books.map((book) => (
            <BookCard key={book.isbn13} book={book} />
          ))}
          <div className="book-card add-button">Add +</div>
        </div>
      </main>

      <footer>
        <p>© 2025 Mai Crespo</p>
      </footer>
    </div>
  );
}

export default App;

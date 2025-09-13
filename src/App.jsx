import { useEffect, useState } from "react";
import BookCard from "./components/BookCard";
import "./App.css";

export default function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const listRes = await fetch("https://api.itbook.store/1.0/new");
        const listData = await listRes.json();

        const topTwo = (listData?.books || []).slice(0, 2).map((b) => b.isbn13);

        const details = await Promise.all(
          topTwo.map(async (id) => {
            const r = await fetch(`https://api.itbook.store/1.0/books/${id}`);
            const d = await r.json();

            return d?.error === "0" ? d : null;
          })
        );

        setBooks(details.filter(Boolean));
      } catch (e) {
        console.error("Failed to load books:", e);
        setBooks([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="App">
      <header>
        <h1>My Book Catalog</h1>
      </header>

      <main>
        <div className="book-grid">
          {loading && <div className="book-card">Loading…</div>}

          {!loading &&
            books.map((book) => <BookCard key={book.isbn13} book={book} />)}

          {/* Keep Add the same size as cards */}
          <div className="book-card add-button">Add +</div>
        </div>
      </main>

      <footer>
        <p>© 2025 Mai Crespo</p>
      </footer>
    </div>
  );
}

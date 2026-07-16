import { useState } from "react";
import Navbar from "./bookstore/Navbar";
import Header from "./bookstore/Header";
import AddBookForm from "./bookstore/AddBookFrom"; 
import CategoryFilter from "./bookstore/CategoryFilter";
import BookList from "./bookstore/BookList";
import Footer from "./bookstore/Footer";

const CATEGORIES = ["Story", "Bestseller", "Horror", "Science-Fiction"];

const INITIAL_BOOKS = [
  { id: 1, title: "ReZero", author: "Tappei Nagatsuki", categories: ["Story", "Bestseller"], available: true, image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1682975228i/123210741.jpg" },
  { id: 2, title: "Death Note", author: "Tsugumi Ohba", categories: ["Horror", "Story"], available: false, image: "https://tse4.mm.bing.net/th/id/OIP.ljCfio1zl2wwRsXbF92DTgHaLq?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 3, title: "JoJo Lands", author: "Hirohiko Araki", categories: ["Story", "Science-Fiction"], available: true, image: "https://tse2.mm.bing.net/th/id/OIP.WLAA_Q2x7mf3So86mErgaQHaLw?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 4, title: "Dragon Ball", author: "Akira Tomiyama", categories: ["Story", "Science-Fiction"], available: true, image: "https://dwgkfo5b3odmw.cloudfront.net/manga/thumbs/thumb-89540-DragonBallSuper_GN13_C1_Web-3-LkXUkkzuDYsA0Y9fSLHgOg.jpg" }
];

function App() {
  const [books, setBooks] = useState(INITIAL_BOOKS);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const filteredBooks = books.filter(b => 
    (selectedCategory === "All" || b.categories.includes(selectedCategory)) &&
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  const addBook = (newBook) => {
    setBooks([...books, { ...newBook, id: Date.now() }]);
    setShowForm(false);
  };

  const toggleAvailability = (id) => {
    setBooks(books.map(b => b.id === id ? { ...b, available: !b.available } : b));
  };

  const boxStyle = { flex: "1", backgroundColor: "#fff", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif", backgroundColor: "#f4f4f4", minHeight: "100vh" }}>
      <Navbar />
      <Header totalBooks={books.length} />

      <div style={{ display: "flex", gap: "20px" }}>
        
        <div style={boxStyle}>
          <h2 style={{color: "black"}}>Search & Categories</h2>
          
          <input
            style={{ width: "100%", padding: "10px", fontSize: "16px", border: "1px solid #ccc", borderRadius: "4px", boxSizing: "border-box", marginBottom: "15px" }}
            type="text"
            placeholder="Search books..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <p style={{ margin: "-10px 0 15px 0", color: "#666", fontSize: "14px" }}>
              Searching for: <strong>{search}</strong>
            </p>
          )}

          <CategoryFilter
            categories={CATEGORIES}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />

          <button 
            onClick={() => setShowForm(!showForm)}
            style={{ backgroundColor: "#007bff", color: "#fff", border: "none", padding: "10px 15px", borderRadius: "4px", cursor: "pointer", fontWeight: "bold", width: "100%", marginTop: "15px" }}
          >
            {showForm ? "Hide Add Book Form" : "Show Add Book Form"}
          </button>

          {showForm && (
            <div style={{ marginTop: "20px", borderTop: "1px solid #eee", paddingTop: "20px" }}>
              <AddBookForm categories={CATEGORIES} onAddBook={addBook} />
            </div>
          )}
        </div>

        <div style={{ ...boxStyle, flex: "2" }}>
          <h2>Books ({filteredBooks.length})</h2>
          <BookList books={filteredBooks} onToggleAvailability={toggleAvailability} />
        </div>

      </div>

      <Footer />
    </div>
  );
}

export default App;
import { useState } from "react";

function AddBookForm({ categories, onAddBook }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [image, setImage] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);

  const handleCategoryChange = (category) => {
    setSelectedCategories(
      selectedCategories.includes(category)
        ? selectedCategories.filter((c) => c !== category)
        : [...selectedCategories, category]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !author) return;

    onAddBook({
      title,
      author,
      image: image || "https://via.placeholder.com/150",
      categories: selectedCategories.length > 0 ? selectedCategories : ["Fiction"],
      available: true
    });

    setTitle("");
    setAuthor("");
    setImage("");
    setSelectedCategories([]);
  };

  const inputStyle = { padding: "10px", border: "1px solid #ccc", borderRadius: "4px" };
  const labelContainerStyle = { display: "flex", flexDirection: "column", gap: "5px" };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
      
      <div style={labelContainerStyle}>
        <label style={{ fontWeight: "bold", fontSize: "14px" }}>Manga Book Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={inputStyle}
          required
        />
      </div>

      <div style={labelContainerStyle}>
        <label style={{ fontWeight: "bold", fontSize: "14px" }}>Author</label>
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          style={inputStyle}
          required
        />
      </div>

      <div style={labelContainerStyle}>
        <label style={{ fontWeight: "bold", fontSize: "14px" }}>Cover Of The Manga (Optional)</label>
        <input
          type="text"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          style={inputStyle}
        />
      </div>

      <div style={labelContainerStyle}>
        <label style={{ fontWeight: "bold", fontSize: "14px" }}>Categories</label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "5px" }}>
          {categories.map((cat) => (
            <label key={cat} style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "14px" }}>
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat)}
                onChange={() => handleCategoryChange(cat)}
              />
              {cat}
            </label>
          ))}
        </div>
      </div>

      <button type="submit" style={{
        backgroundColor: "#10b981",
        color: "#fff",
        border: "none",
        padding: "12px",
        borderRadius: "4px",
        cursor: "pointer",
        fontWeight: "bold",
        fontSize: "16px"
      }}>
        Add Book
      </button>
    </form>
  );
}

export default AddBookForm;
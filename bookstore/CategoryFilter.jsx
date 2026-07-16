function CategoryFilter({ categories, selectedCategory, setSelectedCategory }) {
  const getStyle = (isActive) => ({
    padding: "8px 16px",
    borderRadius: "20px",
    border: "1px solid #cbd5e1",
    cursor: "pointer",
    fontWeight: "bold",
    backgroundColor: isActive ? "#007bff" : "#ffffff",
    color: isActive ? "#ffffff" : "#475569"
  });

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", margin: "15px 0" }}>
      <button
        onClick={() => setSelectedCategory("All")}
        style={getStyle(selectedCategory === "All")}
      >
        All
      </button>
      
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setSelectedCategory(cat)}
          style={getStyle(selectedCategory === cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
import React from "react";

function BookCard({ book, onToggleAvailability }) {
  return (
    <div style={{
      backgroundColor: "#ffffff",
      border: "1px solid #e2e8f0",
      borderRadius: "8px",
      overflow: "hidden",
      boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
      display: "flex",
      flexDirection: "column"
    }}>
      <img 
        src={book.image} 
        alt={book.title} 
        style={{
          width: "100%",
          height: "180px",
          objectFit: "cover"
        }}
      />
      <div style={{ padding: "15px", display: "flex", flexDirection: "column", flexGrow: 1 }}>
        <h3 style={{ margin: "0 0 5px 0", fontSize: "18px" }}>{book.title}</h3>
        <p style={{ margin: "0 0 10px 0", color: "#64748b", fontSize: "14px" }}>by {book.author}</p>
        
        <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "15px" }}>
          {book.categories.map((cat) => (
            <span key={cat} style={{
              backgroundColor: "#f1f5f9",
              color: "#475569",
              padding: "3px 8px",
              borderRadius: "12px",
              fontSize: "11px",
              fontWeight: "bold"
            }}>
              {cat}
            </span>
          ))}
        </div>

        <div style={{ marginTop: "auto" }}>
          <div style={{
            color: book.available ? "#10b981" : "#ef4444",
            fontWeight: "bold",
            fontSize: "14px",
            marginBottom: "10px"
          }}>
            {book.available ? "● Available" : "● Borrowed"}
          </div>
          <button
            onClick={onToggleAvailability}
            style={{
              width: "100%",
              padding: "8px",
              backgroundColor: book.available ? "#2563eb" : "#475569",
              color: "#ffffff",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            {book.available ? "Borrow" : "Return"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookCard;
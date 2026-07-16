import React from "react";

function Header({ totalBooks }) {
  return (
    <header style={{
      textAlign: "center",
      padding: "40px 20px",
      backgroundColor: "#ffffff",
      borderRadius: "8px",
      border: "1px solid #e2e8f0",
      marginBottom: "30px"
    }}>
      <h1 style={{ margin: "0 0 10px 0", color: "#1e293b", fontSize: "32px" }}>City Central Manga Shop</h1>
      <p style={{ margin: "0 0 10px 0", color: "#3b82f6", fontWeight: "600" }}>Read More. Learn More.</p>
      <blockquote style={{ margin: "0 0 20px 0", color: "#64748b", fontStyle: "italic" }}>
        "A room without books is like a body without a soul."
      </blockquote>
      <div style={{
        display: "inline-block",
        backgroundColor: "#eff6ff",
        color: "#1d4ed8",
        padding: "8px 16px",
        borderRadius: "20px",
        fontWeight: "bold",
        fontSize: "14px"
      }}>
        Total Mangas Books in Catalog: {totalBooks}
      </div>
    </header>
  );
}

export default Header;
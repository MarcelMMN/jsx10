import React from "react";

function Navbar() {
  const logoUrl = "https://static.vecteezy.com/system/resources/previews/008/147/482/non_2x/modern-bookstore-logo-design-illustration-vector.jpg";

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 30px",
      backgroundColor: "#ffffff",
      borderBottom: "1px solid #e2e8f0",
      borderRadius: "8px",
      marginBottom: "20px"
    }}>
      <div>
        <img 
          src={logoUrl} 
          alt="Library Logo" 
          style={{
            height: "50px",
            objectFit: "contain"
          }} 
        />
      </div>
      <div style={{
        display: "flex",
        gap: "20px"
      }}>
        <a href="#home" style={{ textDecoration: "none", color: "#475569", fontWeight: "600" }}>Home</a>
        <a href="#books" style={{ textDecoration: "none", color: "#475569", fontWeight: "600" }}>Mangas books</a>
        <a href="#add" style={{ textDecoration: "none", color: "#475569", fontWeight: "600" }}>Add Manga</a>
        <a href="#categories" style={{ textDecoration: "none", color: "#475569", fontWeight: "600" }}>Categories</a>
        <a href="#contact" style={{ textDecoration: "none", color: "#475569", fontWeight: "600" }}>Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
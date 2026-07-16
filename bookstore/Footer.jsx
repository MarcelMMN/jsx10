import React from "react";

function Footer() {
  return (
    <footer style={{
      marginTop: "40px",
      padding: "20px 0",
      borderTop: "1px solid #ddd",
      textAlign: "center"
    }}>
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        marginBottom: "10px"
      }}>
        <a href="#facebook" style={{ textDecoration: "none", color: "#3b82f6", fontSize: "14px" }}>Facebook</a>
        <a href="#github" style={{ textDecoration: "none", color: "#0f172a", fontSize: "14px" }}>GitHub</a>
        <a href="#linkedin" style={{ textDecoration: "none", color: "#0077b5", fontSize: "14px" }}>LinkedIn</a>
        <a href="#email" style={{ textDecoration: "none", color: "#ea4335", fontSize: "14px" }}>Email</a>
      </div>
      <p style={{ margin: "0", color: "#64748b", fontSize: "12px" }}>
        &copy; 2026 City Central Manga shop App. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
import React from "react";
import BookCard from "./BookCard";

function BookList({ books, onToggleAvailability }) {
  if (books.length === 0) {
    return (
      <div style={{
        textAlign: "center",
        padding: "40px",
        color: "#64748b",
        fontSize: "16px"
      }}>
        No books found matching your selection.
      </div>
    );
  }

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
      gap: "20px",
      marginTop: "10px"
    }}>
      {books.map((book) => (
        <BookCard 
          key={book.id} 
          book={book} 
          onToggleAvailability={() => onToggleAvailability(book.id)} 
        />
      ))}
    </div>
  );
}

export default BookList;
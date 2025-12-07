import React, { useState } from "react";
import { addBook } from "../services/bookService";

interface AddBookModalProps {
  onClose: () => void;
  onBookAdded: () => void;
}

export default function AddBookModal({ onClose, onBookAdded }: AddBookModalProps) {
  const [book, setBook] = useState({ 
    title: "", 
    author: "", 
    description: "", 
    isAvailable: true 
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      console.log("Submitting book:", book);

      // Add book to DB
      await addBook(book);

      // Refresh book list
      onBookAdded();

      // Close modal
      onClose();
    } catch (error) {
      console.error("Error adding book:", error);
      alert("Failed to add book. Please try again.");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Add New Book</h2>
        <form onSubmit={handleSubmit}>
          <input
            placeholder="Title"
            value={book.title}
            onChange={(e) => setBook({ ...book, title: e.target.value })}
            required
          />
          <input
            placeholder="Author"
            value={book.author}
            onChange={(e) => setBook({ ...book, author: e.target.value })}
            required
          />
          <textarea
            placeholder="Description"
            value={book.description}
            onChange={(e) => setBook({ ...book, description: e.target.value })}
            required
          ></textarea>
          
          <div className="availability-switch">
            <span>Availability Status:</span>
            <label className="switch">
              <input 
                type="checkbox" 
                checked={book.isAvailable} 
                onChange={(e) => setBook({ ...book, isAvailable: e.target.checked })}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="modal-actions">
            <button type="submit" className="edit-btn">
              Save
            </button>
            <button type="button" className="delete-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

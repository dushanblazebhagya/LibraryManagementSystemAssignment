import React, { useState, useEffect } from "react";
import { updateBook } from "../services/bookService";

interface EditBookModalProps {
  bookData: any;           // book to edit
  onClose: () => void;     // close modal
  onBookUpdated: () => void; // refresh list
}

export default function EditBookModal({ bookData, onClose, onBookUpdated }: EditBookModalProps) {
  const [book, setBook] = useState({
    id: 0,
    title: "",
    author: "",
    description: "",
    isAvailable: true
  });

  // Load selected book into local state
  useEffect(() => {
    setBook({
      id: bookData.id,
      title: bookData.title,
      author: bookData.author,
      description: bookData.description,
      isAvailable: bookData.isAvailable
    });
  }, [bookData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      console.log("Updating book:", book);

      await updateBook(book.id, book);

      onBookUpdated();
      onClose();
    } catch (error) {
      console.error("Error updating book:", error);
      alert("Failed to update book. Please try again.");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">

        <h2>Edit Book</h2>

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

          {/* 👇 SAME UI AS ADD MODAL */}
          <div className="availability-switch">
            <span>Availability Status:</span>

            <label className="switch">
              <input
                type="checkbox"
                checked={book.isAvailable}
                onChange={(e) =>
                  setBook({ ...book, isAvailable: e.target.checked })
                }
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="modal-actions">
            <button type="submit" className="edit-btn">
              Update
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

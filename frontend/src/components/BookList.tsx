import { useEffect, useState } from "react";
import { getBooks, deleteBook } from "../services/bookService";
import React from "react";
import "../styles/BookList.css";
import AddBookModal from "./AddBookModal";
import EditBookModal from "./EditBookModal";

export default function BookList() {
  const [books, setBooks] = useState<any[]>([]);
  const [openDescription, setOpenDescription] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [addModalOpen, setAddModalOpen] = useState(false);

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedBookId, setSelectedBookId] = useState<number | null>(null);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    const res = await getBooks();
    setBooks(res.data);
  };

  const handleDelete = async (id: number) => {
    await deleteBook(id);
    loadBooks();
  };

  const toggleDescription = (id: number) => {
    setOpenDescription(openDescription === id ? null : id);
  };

  const handleBookAdded = () => {
    setAddModalOpen(false);
    loadBooks();
  };

  const handleBookUpdated = () => {
    setEditModalOpen(false);
    setSelectedBookId(null);
    loadBooks();
  };

  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase())
  );

  const selectedBook = books.find((b) => b.id === selectedBookId);

  return (
    <div className={`container ${(addModalOpen || editModalOpen) ? "blurred" : ""}`}>
      <h2 className="title">Library Books Management System</h2>

      <div className="top-bar">
        <input
          className="search-box"
          type="text"
          placeholder="Search by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="add-btn" onClick={() => setAddModalOpen(true)}>
          Add Books
        </button>
      </div>

      <div className="table-wrapper">
        <table className="book-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th className="desktop-only">Description</th>
              <th>Availability</th>
              <th className="action-header">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredBooks.map((book) => (
              <React.Fragment key={book.id}>
                <tr className="book-row">
                  <td className="combined-cell">
                    {book.title}
                    <div className="mobile-actions-row">
                      <button
                        className="edit-btn"
                        onClick={() => {
                          setSelectedBookId(book.id);
                          setEditModalOpen(true);
                        }}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(book.id)}
                      >
                        Delete
                      </button>

                      <button
                        className="dropdown-btn"
                        onClick={() => toggleDescription(book.id)}
                      >
                        {openDescription === book.id
                          ? "Hide Description"
                          : "Show Description"}
                      </button>
                    </div>
                  </td>

                  <td>{book.author}</td>

                  <td className="desktop-only">
                    <button
                      className="dropdown-btn"
                      onClick={() => toggleDescription(book.id)}
                    >
                      {openDescription === book.id
                        ? "Hide Description"
                        : "Show Description"}
                    </button>
                  </td>

                  <td className="availability-cell">
                    {book.isAvailable ? (
                      <span className="available">Available</span>
                    ) : (
                      <span className="not-available">Not Available</span>
                    )}
                  </td>

                  <td className="action-cell desktop-only-action">
                    <button
                      className="edit-btn"
                      onClick={() => {
                        setSelectedBookId(book.id);
                        setEditModalOpen(true);
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(book.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>

                {openDescription === book.id && (
                  <tr className="description-row mobile-description-row">
                    <td colSpan={4}>
                      <div className="description-box active">
                        {book.description}
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {addModalOpen && (
        <AddBookModal
          onClose={() => setAddModalOpen(false)}
          onBookAdded={handleBookAdded}
        />
      )}

      {editModalOpen && selectedBook && (
        <EditBookModal
          bookData={selectedBook}
          onClose={() => setEditModalOpen(false)}
          onBookUpdated={handleBookUpdated}
        />
      )}
    </div>
  );
}

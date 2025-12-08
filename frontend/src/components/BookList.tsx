import { useEffect, useState } from "react";
import { getBooks, deleteBook } from "../services/bookService";
import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/BookList.css";
import AddBookModal from "./AddBookModal";
import EditBookModal from "./EditBookModal";

interface DeleteModalProps {
  bookTitle: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmationModal: React.FC<DeleteModalProps> = ({
  bookTitle,
  onConfirm,
  onCancel,
}) => (
  <div className="modal-overlay">
    <div className="modal-box">
      <h3>Confirm Delete</h3>
      <p>Are you really want to delete the book "{bookTitle}"?</p>
      <div className="modal-buttons">
        <button className="modal-btn accept-btn" onClick={onConfirm}>
          Yes
        </button>
        <button className="modal-btn reject-btn" onClick={onCancel}>
          No
        </button>
      </div>
    </div>
  </div>
);

export default function BookList() {
  const [books, setBooks] = useState<any[]>([]);
  const [openDescription, setOpenDescription] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedBookId, setSelectedBookId] = useState<number | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteBookId, setDeleteBookId] = useState<number | null>(null);
  const [deleteBookTitle, setDeleteBookTitle] = useState<string>("");

  const navigate = useNavigate();

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    const res = await getBooks();
    setBooks(res.data);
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

  const confirmDelete = (id: number, title: string) => {
    setDeleteBookId(id);
    setDeleteBookTitle(title);
    setDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (deleteBookId !== null) {
      await deleteBook(deleteBookId);
      loadBooks();
      setDeleteModalOpen(false);
      setDeleteBookId(null);
      setDeleteBookTitle("");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/login");
  };

  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase())
  );

  const selectedBook = books.find((b) => b.id === selectedBookId);

  return (
    <div
      className={`container ${
        addModalOpen || editModalOpen || deleteModalOpen ? "blurred" : ""
      }`}>
      <div className="header-bar">
        <h2 className="title">Library Books Management System</h2>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
      <div className="top-bar">
        <input
          className="search-box"
          type="text"
          placeholder="Search by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="button-group">
          <button className="add-btn" onClick={() => setAddModalOpen(true)}>
            Add Books
          </button>
        </div>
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
                        onClick={() => confirmDelete(book.id, book.title)}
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
                      onClick={() => confirmDelete(book.id, book.title)}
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

      {deleteModalOpen && (
        <DeleteConfirmationModal
          bookTitle={deleteBookTitle}
          onConfirm={handleDelete}
          onCancel={() => setDeleteModalOpen(false)}
        />
      )}
    </div>
  );
}

import axios from "axios";

const API_URL = "http://localhost:5226/api/Books"; 

//Get all books
export const getBooks = () => axios.get(API_URL);

//Get book by ID
export const getBookById = (id: number) => axios.get(`${API_URL}/${id}`);

//Add a new book
export const addBook = (book: any) => axios.post(API_URL, book);

//Update book details
export const updateBook = (id: number, book: any) => axios.put(`${API_URL}/${id}`, book);

//Delete a book
export const deleteBook = (id: number) => axios.delete(`${API_URL}?id=${id}`);

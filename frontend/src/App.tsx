// frontend/src/App.tsx

import { BrowserRouter, Routes, Route } from "react-router-dom";
import BookList from "./components/BookList";
// import EditBook from "./components/EditBookModal"; 

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BookList />} /> 
        {/* <Route path="/edit/:id" element={<EditBook />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
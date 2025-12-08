import { BrowserRouter, Routes, Route } from "react-router-dom";
import BookList from "./components/BookList";
import AuthForm from "./components/AuthForm";
// import EditBook from "./components/EditBookModal"; 

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing page shows login form */}
        <Route path="/" element={<AuthForm key="login" type="login" />} />
        <Route path="/login" element={<AuthForm key="login2" type="login" />} /> {/* Added login route */}
        <Route path="/signup" element={<AuthForm key="signup" type="signup" />} />
        <Route path="/books" element={<BookList />} /> 
        {/* <Route path="/edit/:id" element={<EditBook />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;

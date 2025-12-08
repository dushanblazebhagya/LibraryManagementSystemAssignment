import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/AuthForm.css";

interface AuthFormProps {
  type: "login" | "signup";
}

interface PopupProps {
  message: string;
  type: "success" | "error";
  onClose: () => void;
}

const PopupMessage: React.FC<PopupProps> = ({ message, type, onClose }) => (
  <div className={`popup ${type}`}>
    <span>{message}</span>
    <button onClick={onClose}>×</button>
  </div>
);

const AuthForm: React.FC<AuthFormProps> = ({ type }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [popup, setPopup] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setUsername("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setPopup(null);
  }, [location.pathname]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (type === "signup" && password !== confirmPassword) {
      setPopup({ message: "Passwords do not match!", type: "error" });
      return;
    }

    try {
      const API_BASE = "http://localhost:5226";
      const url = type === "login" ? `${API_BASE}/api/Auth/signin` : `${API_BASE}/api/Auth/signup`;

      const body =
        type === "login"
          ? { username, password }
          : { username, email, passwordHash: password };

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const textData = await response.text();

      if (!response.ok) {
        setPopup({ message: textData || "Error occurred!", type: "error" });
        return;
      }

      let data: any = null;
      if (type === "login") {
        data = JSON.parse(textData);
        localStorage.setItem("token", data.token);
        localStorage.setItem("username", data.username);
        setPopup({ message: "Login successful!", type: "success" });
      } else {
        setPopup({ message: "Signup successful!", type: "success" });
      }

      setTimeout(() => {
        navigate("/books");
      }, 1200);
    } catch (err) {
      setPopup({ message: "Server error. Try again later.", type: "error" });
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>{type === "login" ? "Login" : "Sign Up"}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          {type === "signup" && (
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          )}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {type === "signup" && (
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          )}
          <button type="submit">{type === "login" ? "Login" : "Sign Up"}</button>
        </form>

        {type === "login" ? (
          <p>
            Don't have an account?{" "}
            <span className="switch" onClick={() => navigate("/signup")}>
              Sign Up
            </span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span className="switch" onClick={() => navigate("/login")}>
              Login
            </span>
          </p>
        )}
      </div>

      {popup && (
        <PopupMessage
          message={popup.message}
          type={popup.type}
          onClose={() => setPopup(null)}
        />
      )}
    </div>
  );
};

export default AuthForm;

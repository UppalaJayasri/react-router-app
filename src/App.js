import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Home Page Component
function Home() {
  return (
    <div>
      <h1>Welcome to Home Page</h1>
      <p>This is the homepage of our React app.</p>
    </div>
  );
}

// Courses Page Component
function Courses() {
  return (
    <div>
      <h1>Our Courses</h1>
      <p>Here you can find details about our courses.</p>
    </div>
  );
}

// Contact Page Component
function Contact() {
  return (
    <div>
      <h1>Contact Us</h1>
      <p>Email: contact@example.com</p>
    </div>
  );
}

// Main App Component
function App() {
  return (
    <Router>
      <div>
        {/* Navigation Bar */}
        <nav
          style={{
            backgroundColor: "#282c34",
            padding: "10px",
            textAlign: "center",
          }}
        >
          <Link to="/" style={{ color: "white", margin: "10px" }}>
            Home
          </Link>
          <Link to="/courses" style={{ color: "white", margin: "10px" }}>
            Courses
          </Link>
          <Link to="/contact" style={{ color: "white", margin: "10px" }}>
            Contact
          </Link>
        </nav>

        {/* Page Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">Potter's House Word Church</div>
        <div className={`nav-links ${open ? "open" : ""}`}>
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setOpen(false)}>About</Link>
          <Link to="/services" onClick={() => setOpen(false)}>Services</Link>
          <Link to="/events" onClick={() => setOpen(false)}>Events</Link>
          <Link to="/ministries" onClick={() => setOpen(false)}>Ministries</Link>
          <Link to="/giving" onClick={() => setOpen(false)}>Giving</Link>
          <Link to="/sermons" onClick={() => setOpen(false)}>Sermons</Link>
          <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
        </div>
        <div className={`hamburger ${open ? "open" : ""}`} onClick={() => setOpen(!open)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
}
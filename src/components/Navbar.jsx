// src/components/Navbar.jsx
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="header d-flex align-items-center light-background sticky-top">
      <div className="container d-flex align-items-center justify-content-between">
        
        {/* Hamburger Toggle (visible only on mobile) */}
        <i
          className={`mobile-nav-toggle bi ${menuOpen ? "bi-x" : "bi-list"}`}
          onClick={toggleMenu}
        ></i>

        {/* Navbar Links */}
        <nav id="navmenu" className={`navmenu ${menuOpen ? "open" : ""}`}>
          <ul className="list-unstyled mb-0">
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/resume">Resume</NavLink></li>
            <li><NavLink to="/services">Services</NavLink></li>
            <li><NavLink to="/portfolio">Portfolio</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
        </nav>

        {/* Social Icons (hidden on mobile) */}
        <div className="header-social-links d-flex align-items-center">
          <a href="https://twitter.com" className="twitter px-2"><i className="bi bi-twitter"></i></a>
          <a href="https://facebook.com" className="facebook px-2"><i className="bi bi-facebook"></i></a>
          <a href="https://instagram.com" className="instagram px-2"><i className="bi bi-instagram"></i></a>
          <a href="https://linkedin.com" className="linkedin px-2"><i className="bi bi-linkedin"></i></a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

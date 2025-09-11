import React, { useState } from 'react'
import './Navbar.css'
import logo from '../../Assets/logo.png'
import search from '../../Assets/search-icon.png'

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="navbar">
      <div className="navbar-search">
        <img className='search-icon' src={search} alt="" />
        <input type="text" placeholder='Search' />
      </div>

      <div className="navbar-logo">
          <img src={logo} alt="" />
      </div>

      <div className={`navbar-links ${menuOpen ? "open" : ""}`}>
        <a href="#about">ABOUT</a>
        <a href="#books">BOOKS</a>
        <a href="#contact">CONTACT</a>
      </div>

      <div className={`hamburger ${menuOpen ? "active" : ""}`}
           onClick={() => setMenuOpen(!menuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );
};

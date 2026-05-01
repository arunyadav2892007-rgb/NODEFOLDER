import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaBell, FaUserCircle } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'nav-dark' : ''}`}>
      <div className="nav-container">
        <div className="nav-left">
          <Link to="/" className="nav-logo">
            NETFLIX
          </Link>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/category/tv">TV Shows</Link></li>
            <li><Link to="/category/movies">Movies</Link></li>
            <li><Link to="/category/popular">New & Popular</Link></li>
            <li><Link to="/category/list">My List</Link></li>
          </ul>
        </div>
        <div className="nav-right">
          <FaSearch className="nav-icon" />
          <span>KIDS</span>
          <FaBell className="nav-icon" />
          <div className="nav-profile">
            <FaUserCircle className="nav-icon profile-icon" />
            <div className="dropdown"></div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

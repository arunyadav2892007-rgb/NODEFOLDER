import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaBell, FaUserCircle } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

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

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchActive(false);
    }
  };

  const handleSearchIconClick = () => {
    if (isSearchActive && searchQuery.trim()) {
      handleSearchSubmit();
    } else {
      setIsSearchActive(!isSearchActive);
    }
  };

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
          <div className={`nav-search ${isSearchActive ? 'active' : ''}`}>
            <FaSearch 
              className="nav-icon" 
              onClick={handleSearchIconClick} 
            />
            <form onSubmit={handleSearchSubmit}>
              <input 
                type="text" 
                placeholder="Titles, people, genres"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onBlur={() => !searchQuery && setIsSearchActive(false)}
                className={isSearchActive ? 'active' : ''}
              />
            </form>
          </div>
          <span>KIDS</span>
          <FaBell className="nav-icon" />
          <div className="nav-profile">
            <FaUserCircle className="nav-icon profile-icon" />
            <div className="dropdown">
              <Link to="/account" className="dropdown-link">Account</Link>
              <a href="#" className="dropdown-link">Help Center</a>
              <a href="#" className="dropdown-link">Sign out of Netflix</a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

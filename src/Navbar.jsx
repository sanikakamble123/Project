import React from 'react';
import './Navbar.css';
import { FaArrowDown } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">ADVENTURE AURA</div>
      <ul className="nav-links">
        <li><Link to="/About"><h2>About</h2></Link></li>
        <li><Link to="/packages"><h2>Packages</h2></Link></li>
        <li><Link to="/Contact"><h2>Contact</h2></Link></li>
        <li><Link to="/Plan"><h2>Plan Your Trip</h2></Link></li>
      </ul>
      <FaArrowDown style={{ color: '#fff' }} />
    </nav>
  );
};

export default Navbar;

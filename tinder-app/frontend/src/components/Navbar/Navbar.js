import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          💕 ConnectApp
        </Link>

        <div className="navbar-menu">
          <Link to="/" className="navbar-link">Discover</Link>
          <Link to="/matches" className="navbar-link">Matches</Link>
          <Link to="/requests" className="navbar-link">Requests</Link>
          <Link to="/profile" className="navbar-link">Profile</Link>
          <button onClick={handleLogout} className="btn btn-outline btn-sm">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

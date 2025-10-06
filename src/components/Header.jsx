import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import './Header.css';

export default function Header() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check if user is logged in
    const checkUserStatus = () => {
      const token = localStorage.getItem('token');
      const userInfo = localStorage.getItem('user');
      if (token && userInfo) {
        setUser(JSON.parse(userInfo));
      } else {
        setUser(null);
      }
    };

    // Check on mount and location change
    checkUserStatus();

    // Listen for storage changes (in case user logs in/out in another tab)
    const handleStorageChange = () => {
      checkUserStatus();
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Custom event for same-tab localStorage changes
    const handleCustomAuth = () => {
      checkUserStatus();
    };
    
    window.addEventListener('authChange', handleCustomAuth);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('authChange', handleCustomAuth);
    };
  }, [location]); // Re-run when location changes

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    
    // Dispatch custom event to notify of logout
    window.dispatchEvent(new Event('authChange'));
    
    navigate('/');
  };

  return (
    <header className="header">
      <div className="header-left">
        <h1 className="company">Amit Mehta Inc.</h1>
        <div className="subtitle">COMMERCIAL REAL ESTATE</div>
      </div>
      <nav className="header-nav">
        <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
        <NavLink to="/property-search" className={({ isActive }) => isActive ? 'active' : ''}>Properties</NavLink>
        <NavLink to="/trec" className={({ isActive }) => isActive ? 'active' : ''}>TREC</NavLink>
        <NavLink to="/iabs" className={({ isActive }) => isActive ? 'active' : ''}>IABS Disclosure</NavLink>
        {user ? (
          <>
            <NavLink to="/upload-property" className={({ isActive }) => isActive ? 'active' : ''}>Upload Property</NavLink>
            <span className="user-info">Welcome, {user.name || user.email}</span>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <NavLink to="/login" className={({ isActive }) => isActive ? 'active' : ''}>Login</NavLink>
        )}
      </nav>
    </header>
  );
}
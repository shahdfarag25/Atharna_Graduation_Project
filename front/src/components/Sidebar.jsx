import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Sidebar.css';
import logo from "../../src/Assets/Atharna.png";


const Sidebar = () => {
  const navigate = useNavigate();
  const [isMinimized, setIsMinimized] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/signin');
  };

  const toggleSidebar = () => {
    setIsMinimized(!isMinimized);
  };

  return (
    <div className={`sidebar ${isMinimized ? 'minimized' : ''}`}>
      <button className="toggle-btn" onClick={toggleSidebar}>
        {isMinimized ? '→' : '←'}
      </button>
         <div className="logo-container">
              <img src={logo} alt="Logo" className="logo" onClick={() => navigate("/dashboard")} />
            </div>
      <ul className="sidebar-menu">
        <li className="sidebar-item">
          <Link to="/users">
            {!isMinimized ? 'Users' : <span title="Users">U</span>}
          </Link>
        </li>
        <li className="sidebar-item">
          <Link to="/approvals">
            {!isMinimized ? 'Approvals' : <span title="Approvals">A</span>}
          </Link>
        </li>
        <li className="sidebar-item">
          <Link to="/adminmuseums">
            {!isMinimized ? 'Museums' : <span title="Museums">M</span>}
          </Link>
        </li>
        <li className="sidebar-item">
          <button onClick={handleLogout}>
            {!isMinimized ? 'Logout' : <span title="Logout">L</span>}
          </button>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
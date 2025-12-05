import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "../styles/nav.css";
import logo from "../../src/Assets/Atharna.png";
import { GiPharoah } from "react-icons/gi";


function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false); // dropdown from user icooon
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  //to handle change in local storge to affect in website immeditaily
    useEffect(() => {
      const handleStorageChange = () => {
        setUser(localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null);
      };
      window.addEventListener("storage", handleStorageChange);
      return () => window.removeEventListener("storage", handleStorageChange);
    }, []);

    const handleNavigation = (path) => {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        navigate(path);
      } else {
        navigate("/signin");
      }
    };
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    navigate("/");
  };


  // if i click outside the dropdown close 
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".dropdown")) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  //to scroll down
  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth > 768) {  // to make scroll movement activate on laptop or pc only
        setScrolled(window.scrollY > 100);
      } else {
        setScrolled(false); // if mobile it not activate
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const location = useLocation();
  const isPostsPage = location.pathname === "/posts" || location.pathname === "/museums" || location.pathname === "/about" || location.pathname === "/myposts";



  return (
      <header className={`navbar-container ${scrolled ? "scrolled" : ""} ${isPostsPage ? "navbar-small" : ""}`}>
      <div className="logo-container">
        <img src={logo} alt="Logo" className="logo" onClick={() => navigate("/")} />
      </div>
      <nav className="navbar">
        <Link to="/museums" className="nav-item">Museums</Link>
        <button className="nav-item" onClick={() => handleNavigation("/chatbot")}>Suggest Place</button>
        <button className="nav-item" onClick={() => handleNavigation("/games")}>Games</button>
        {user ?(<button className="nav-item" onClick={() => handleNavigation("/posts")}>Feed</button>) : (<></>)}
        <Link to="/about" className="nav-item">About Us</Link>
        {user ? (
           <div className="user-menu">
          <button className="nav-item create">Points: {user.points}</button>
            
           <span className="username dropdown" onClick={() => setDropdownOpen(!dropdownOpen)}>
           <GiPharoah className="user-icon" />
             {user.firstName}
             {dropdownOpen && (
             <div className="dropdown-content">
               <button onClick={() => navigate("/myposts")}>My Posts</button>
               <button onClick={() => navigate("/editprofile")}>Edit Profile</button>
               <button onClick={handleLogout}>Log Out</button>
             </div>
           )}
           </span>
         </div>
        ) : (
          <>
            <Link to="/signin" className="nav-item auth">Sign In</Link>
            <Link to="/signup" className="nav-item auth">Sign Up</Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;

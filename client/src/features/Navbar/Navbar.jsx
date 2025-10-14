import { useNavigate } from "react-router-dom"
import "./Navbar.css";
import { useState } from "react";
import logo from '../../assets/logo.png'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  return (
    <nav className="navbar">
      <div className="logo" onClick={() => navigate('/')}>
        <img src={logo} alt="" /><span>tremSoft</span>
      </div>
      <ul className={`nav-links ${isOpen ? "active" : ""}`}>
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/products">Products</a></li>
        <li><a href="/contact">Contact</a></li>
        <li id="nav-profile"><a href="/profile">Profile</a></li>
      </ul>
      {
        localStorage.getItem("token") ? <button className="login-btn" onClick={() => navigate('/profile')}>Profile</button> : <button className="login-btn" onClick={() => navigate('/auth')}>Log In</button>
      }

      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>

    </nav>
  );
};

export default Navbar;

import React, { useState } from 'react';
import '../styles/auth.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios'; 
import { FaUser, FaLock } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";



const SignIn = ({ setUser }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:5000/auth/login', {
        email,
        password,
      });
      const data = response.data;
      const token = response.headers["authorization"].split(' ')[1] || response.headers["Authorization"].split(' ')[1];

      if (response.status === 200) {
        if (!token) {
          console.log("Token not found in response headers.");
          return;
        }

        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("token", token); // to Store token fromm header
        setUser(data.user);
  

        if (data.user.role === 'ADMIN') {
          navigate('/dashboard'); 
        } else if (data.user.role === 'USER') {
          navigate('/');
        } 
      } else {
        toast.error(data.message || 'Sign-in failed');
      }
    } catch (error) {
      console.error('Error signing in:', error.response?.data || error.message);
      toast.error(error.response?.data?.message || 'An error occurred');
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-box">
        <h2 className="auth-title">Sign In</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-field">
          <FaUser className="icon" />
            <label className="auth-label">Email:</label>
            <input
              type="email"
              className="auth-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="auth-field">
          <FaLock className="icon" />
            <label className="auth-label">Password:</label>
            <input
              type="password"
              className="auth-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="login-btn">➝</button>
        <p className="auth-text">
        <Link to="/forgetpassword" className="auth-link">Forget Password?</Link>
        </p>
        </form>
        <p className="auth-text">
          Don't have an account? <Link to="/signup" className="auth-link">Sign Up</Link>
        </p>
      </div>
            <ToastContainer />
    </div>
  );
};

export default SignIn;
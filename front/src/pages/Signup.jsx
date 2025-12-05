import React, { useState } from 'react';
import '../styles/auth.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';  
import { IoPersonSharp } from "react-icons/io5";
import { FaUser, FaLock } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SignUp = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [Fname, setFirstName] = useState('');
  const [Lname, setLastName] = useState('');
  const [secretWord, setsecretWord] = useState('');
  const [error, setError] = useState("");

  const navigate = useNavigate(); 

  const handleSubmit = async (e) => {
    e.preventDefault();

  

    try {
      const response = await axios.post('http://localhost:5000/auth/signup', {
        Fname,
        Lname,
        email,
        password,
        secretWord
      });

      if (response.status === 201) {
      toast.success("user created successfully")
        setTimeout(() => {
        navigate("/signin");
      }, 1000); // set timmmer
      } else {
        toast.error(response.data.message || 'Sign-up failed');
      }
    } catch (error) {
      console.error('Error signing up:', error);
      toast.error('An error occurred');
    }
  };


   const validatePassword = (value) => {
    const pattern = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!pattern.test(value)) {
      setError(
        "Password must be at least 8 characters, include a capital letter and a number."
      );
    } else {
      setError("");
    }
    setPassword(value);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-box">
        <h2 className="auth-title">Sign Up</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          
          <div className="auth-field">
           <IoPersonSharp  className="icon" />
            <label className="auth-label">First Name :</label>
            <input
              type="text"
              className="auth-input"
              value={Fname}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
          </div>
          <div className="auth-field">
          <IoPersonSharp  className="icon" />
            <label className="auth-label">Last Name : </label>
            <input
              type="text"
              className="auth-input"
              value={Lname}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </div>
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
              onChange={(e) => validatePassword(e.target.value)}
              required
            />
             {error && <p style={{ color: "red", fontSize: "12px" }}>{error}</p>}
          </div>
            <div className="auth-field">
            <FaLock className="icon" />
            <label className="auth-label">Secret Word:</label>
            <input
              type="password"
              className="auth-input"
              placeholder='keep it secret'
              value={secretWord}
              onChange={(e) => setsecretWord(e.target.value)}
              required
            />
          </div>
                    <button type="submit" className="login-btn">➝</button>
        </form>
        <p className="auth-text">
          Already have an account? <Link to="/signin" className="auth-link">Sign In</Link>
        </p>
      </div>
          <ToastContainer />
    </div>
  );
};

export default SignUp;
import React, { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import '../styles/auth.css';
import '../styles/editprofile.css'

function ForgetPassword() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    secretWord: "",
    newPassword: "",
  });

  const [error, setError] = useState("");

  const validatePassword = (value) => {
    const pattern = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!pattern.test(value)) {
      setError(
        "Password must be at least 8 characters, include a capital letter and a number."
      );
    } else {
      setError("");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "newPassword") validatePassword(value);
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (error) return;

    if (!form.secretWord || !form.newPassword || !form.email) {
      toast.warning("Please fill all fields.");
      return;
    }

    try {
      await axios.post("http://localhost:5000/auth/forgetPassword", {
        email: form.email,
        secretWord: form.secretWord,
        newPassword: form.newPassword,
      });

      toast.success("Password reset successful. You can now login.");
      setForm({ secretWord: "", newPassword: "" });

      setTimeout(() => {
        navigate("/signin");
      }, 2000); // set timeee

    } catch (err) {
      toast.error(err.response?.data?.message || "Error resetting password");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-box">
        <h2 className="auth-title">Forget Password</h2>
        <form className="auth-box" onSubmit={handleSubmit}style={{width : "50%", maxHeight : "400px"}}>
          
            <div className="auth-field">
            <label className="auth-label" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="auth-input"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="secretWord">
              Secret Word
            </label>
            <input
              type="password"
              id="secretWord"
              name="secretWord"
              value={form.secretWord}
              onChange={handleChange}
              className="auth-input"
              placeholder="Enter your secret word"
              required
            />
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="newPassword">
              New Password
            </label>
            <input
              type="password"
              id="newPassword"
              name="newPassword"
              value={form.newPassword}
              onChange={handleChange}
              className="auth-input"
              placeholder="Enter new password"
              required
            />
            {error && <p style={{ color: "red", fontSize: "12px" }}>{error}</p>}
          </div>

          <button type="submit" className="auth-button">
            Reset Password
          </button>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
}

export default ForgetPassword;

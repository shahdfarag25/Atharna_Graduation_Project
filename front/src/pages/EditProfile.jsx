import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import '../styles/auth.css';
import '../styles/editprofile.css';
import logo from "../../src/Assets/Atharna.png";

function EditProfile() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [form, setForm] = useState({
    Fname: "",
    Lname: "",
    email: "",
    newPassword: "",
    secretWord: "",
  });

  const [error, setError] = useState("");
  // formatt pass: minimum 8 chars, at least 1 uppercase and 1 digit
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

    if (name === "newPassword") {
      validatePassword(value);
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  //to edit firstname
  const patchFirstName = async (Fname) => {
    try {
      const res = await axios.patch(
        "http://localhost:5000/editProfile/fname",
        { Fname },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (error) {
      throw error.response?.data?.message || error.message;
    }
  };

  // to edit last name
  const patchLastName = async (Lname) => {
    try {
      const res = await axios.patch(
        "http://localhost:5000/editProfile/lname",
        { Lname },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (error) {
      throw error.response?.data?.message || error.message;
    }
  };

  // to edit email
  const patchEmail = async (email) => {
    try {
      const res = await axios.patch(
        "http://localhost:5000/editProfile/email",
        { email },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (error) {
      throw error.response?.data?.message || error.message;
    }
  };

  // to edit password
  const patchPasswordAndSecret = async (newPassword, secretWord) => {
    try {
      const res = await axios.patch(
        "http://localhost:5000/editProfile/password",
        { newPassword, secretWord },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (error) {
      throw error.response?.data?.message || error.message;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (error) return;

    // Check the 2 boxes are available
    if ((form.newPassword && !form.secretWord) || (!form.newPassword && form.secretWord)) {
      toast.warning("Both Password and Secret word must be provided to change password.");
      return;
    }

    // Collect field to use it
    const updates = {};
    if (form.Fname) updates.Fname = form.Fname;
    if (form.Lname) updates.Lname = form.Lname;
    if (form.email) updates.email = form.email;
    if (form.newPassword && form.secretWord) {
      updates.newPassword = form.newPassword;
      updates.secretWord = form.secretWord;
    }

    if (Object.keys(updates).length === 0) {
      toast.warning("You didn't update any fields.");
      return;
    }

    try {
      if (updates.Fname) await patchFirstName(updates.Fname);
      if (updates.Lname) await patchLastName(updates.Lname);
      if (updates.email) await patchEmail(updates.email);
      if (updates.newPassword && updates.secretWord)
        await patchPasswordAndSecret(updates.newPassword, updates.secretWord);

      toast.success("Changes saved successfully.");

      // to update localstorge
    const currentUser = JSON.parse(localStorage.getItem("user")) || {};
    const updatedUser = {
      ...currentUser,
      ...(updates.Fname && { firstName: updates.Fname }),
      ...(updates.Lname && { lastName: updates.Lname }),
      ...(updates.email && { email: updates.email }),
    };
    localStorage.setItem("user", JSON.stringify(updatedUser));

    //if i enable view any component depends on the change in this page i need this line
    // window.dispatchEvent(new Event("storage"));
      setForm({
        Fname: "",
        Lname: "",
        email: "",
        newPassword: "",
        secretWord: "",
      });
    } catch (errorMessage) {
      toast.error(`Error: ${errorMessage}`);
    }
  };

  return (
    <div className="edit-profile">
      <div className="auth-wrapper">
        <div className="auth-box">
          <div className="logo-container">
            <img
              src={logo}
              alt="Logo"
              className="logo"
              onClick={() => navigate("/")}
              style={{ cursor: "pointer" }}
            />
          </div>

          <h2 className="auth-title">Edit Profile</h2>
          <form  className="auth-box" onSubmit={handleSubmit} style={{width : "50%", maxHeight : "600px" }}>
            <div className="auth-field">
              <label className="auth-label" htmlFor="firstName">
                First Name
              </label>
              <input
                id="firstName"
                type="text"
                name="Fname"
                value={form.Fname}
                onChange={handleChange}
                className="auth-input"
                placeholder="Enter new first name"
              />
            </div>

            <div className="auth-field">
              <label className="auth-label" htmlFor="lastName">
                Last Name
              </label>
              <input
                id="lastName"
                type="text"
                name="Lname"
                value={form.Lname}
                onChange={handleChange}
                className="auth-input"
                placeholder="Enter new last name"
              />
            </div>

            <div className="auth-field">
              <label className="auth-label" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="auth-input"
                placeholder="Enter new email"
              />
            </div>

            <div className="auth-field password-group" style={{ display: "flex", gap: "10px" }}>
              <div style={{ flex: 1 }}>
                <label className="auth-label" htmlFor="password">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  name="newPassword"
                  value={form.newPassword}
                  onChange={handleChange}
                  className="auth-input"
                  placeholder="Enter new password"
                />
                {error && (
                  <p style={{ color: "red", fontSize: "10px", margin: "4px" }}>
                    {error}
                  </p>
                )}
              </div>
              <div style={{ flex: 1 }}>
                <label className="auth-label" htmlFor="secretKey">
                  Secret Key
                </label>
                <input
                  id="secretKey"
                  type="password"
                  name="secretWord"
                  value={form.secretWord}
                  onChange={handleChange}
                  className="auth-input"
                  placeholder="Enter secret key"
                />
              </div>
            </div>
            <p className="info-text" style={{ marginTop: "5px", fontSize: "0.9em", color: "#555" }}>
              To change password, both Password and Secret Key are required.
            </p>
            <button type="submit" className="auth-button">
              Save Changes
            </button>
          </form>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}

export default EditProfile;

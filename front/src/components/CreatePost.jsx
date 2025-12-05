import React, { useState } from "react";
import axios from "axios";
import "../styles/createpost.css";
import { TfiWrite } from "react-icons/tfi";
import { useNavigate } from "react-router-dom";

function CreatePost() {
  const navigate = useNavigate();
  const [postData, setPostData] = useState({
    name: "",
    description: "",
    image: null,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setPostData({ ...postData, image: files[0] });
    } else {
      setPostData({ ...postData, [name]: value });
    }
  };

  const handlePost = async () => {
    if (!postData.name.trim() || !postData.description.trim()) {
      setError("Title and description are required.");
      return;
    }

    setLoading(true);
    setError("");

    const storedUser = localStorage.getItem("user");
    const user = storedUser ? JSON.parse(storedUser) : null;

    if (!user || !user.id) {
      setError("User not found.");
      navigate("/signin");
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append("title", postData.name);
    formData.append("content", postData.description);
    formData.append("userId", user.id);
    if (postData.image) formData.append("image", postData.image);

    try {
      await axios.post("http://localhost:5000/posts", formData);
      setPostData({ name: "", description: "", image: null });
    } catch (err) {
      console.error(err);
      setError("Failed to post.");
    } finally {
      setLoading(false);
    }
  };

  return (
<div id = "1" className="create-post">
  <div className="post-header">
    <TfiWrite className="post-icon" />
    <input
      type="text"
      name="name"
      placeholder="Title..."
      value={postData.name}
      onChange={handleChange}
      className="post-input"
    />
  </div>

  <textarea
    name="description"
    placeholder="Share a historical fact or artifact..."
    value={postData.description}
    onChange={handleChange}
    className="post-textarea"
    rows="3"
  />

  {postData.image && (
    <div className="image-preview">
      <img
        src={URL.createObjectURL(postData.image)}
        alt="Preview"
        className="preview-image"
      />
    </div>
  )}

  {error && <p className="error-text">{error}</p>}

  <div className="post-actions">
    <label className="upload-label">
      🖼️ Upload Image (optional)
      <input
        type="file"
        name="image"
        accept="image/*"
        hidden
        onChange={handleChange}
      />
    </label>

    <button
      className="submit-button"
      onClick={handlePost}
      disabled={loading}
    >
      {loading ? "Posting..." : "Post"}
    </button>
  </div>

  <hr />

  <div className="post-categories">
    <div className="category-item"><span className="category-icon">🏺</span> Artifact</div>
    <div className="category-item"><span className="category-icon">📍</span> Historical Site</div>
    <div className="category-item"><span className="category-icon">📖</span> Cultural Fact</div>
  </div>
</div>

  );
}

export default CreatePost;

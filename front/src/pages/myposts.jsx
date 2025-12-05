import React, { useEffect, useState } from "react"; 
import axios from "axios";
import '../styles/posts.css';
import Navbar from "../components/Navbar";

function MyPosts() {
  const [posts, setPosts] = useState([]);
  const username = JSON.parse(localStorage.getItem("user"))?.Fname || "user";
    const token = localStorage.getItem("token");
useEffect(() => {
  const fetchPosts = async () => {
    try {
      const { data } = await axios.get("http://localhost:5000/api/feed");
      const userId = JSON.parse(localStorage.getItem("user"))?.id;

      const filteredPosts = data.filter(post => post.userId === userId);
      setPosts(filteredPosts);
    } catch (error) {
      console.error("Error loading posts:", error);
    }
  };

  fetchPosts();
}, []);


  const delete_option = async (PostId) => {
    try {
      const res = await axios.delete(`http://localhost:5000/api/posts/${PostId}`,{
        headers: { Authorization: `Bearer ${token}` }
      });
      setPosts(prev => prev.filter(post => post.id !== PostId));
    }
    catch (err) {
      console.error('Failed to delete', err);
    }
  };
  return (
<div className="post-feed-wrapper">
  <Navbar />
  {posts.map((post, i) => (
    <div className="post-card" key={i}>
      <div className="post-header-bar" />
      <div className="post-user-info">
        <div className="post-user-name">{post.user?.Fname || "Unknown"} {post.user?.Lname}</div>
        <div className="post-date">
          {new Date(post.createdAt).toLocaleDateString("EG", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
        <button className="home-button"
        style={{color:"white", backgroundColor:"#9E2A2F"}}
        onClick={()=> delete_option(post.id)}>delete</button>
      </div>
      <div className="post-title">{post.title}</div>
      <div className="post-content">{post.content}</div>
      {post.imageUrl && (
        <img
          src={`http://localhost:5000${post.imageUrl}`}
          alt="post"
          className="post-image"
        />
      )}
    </div>
  ))}
</div>
  );
}

export default MyPosts;

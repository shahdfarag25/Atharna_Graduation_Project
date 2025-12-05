import React, { useEffect, useState } from "react"; 
import axios from "axios";
import '../styles/posts.css';
import Navbar from "../components/Navbar";
import CreatePost from "../components/CreatePost";


function AllApprovedPosts() {
  const [posts, setPosts] = useState([]);
  const username = JSON.parse(localStorage.getItem("user"))?.Fname || "user";
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/feed");
        setPosts(data);
      } catch (error) {
        console.error("Error loading posts:", error);
      }
    };

    fetchPosts();
  }, []);

  return (
<div className="post-feed-wrapper">
  <Navbar />
  <CreatePost />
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

export default AllApprovedPosts;

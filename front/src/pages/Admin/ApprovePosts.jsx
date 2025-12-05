import React, { useState, useEffect } from 'react';
import axios from 'axios';
import "../../styles/ApprovePosts.css";
import Sidebar from "../../components/Sidebar";
function ApprovePosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const token = localStorage.getItem('token');
        const { data } = await axios.get('http://localhost:5000/api/admin/posts', {
          headers: { 'Authorization': `Bearer ${token}` },
        });
        const pendingPosts = data.posts.filter(post => post.status === 'PENDING');
        setPosts(pendingPosts);
      } catch (err) {
        setError('error in fetching');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const approvePost = async (postId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/posts/${postId}/approve`, {}, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      setPosts(posts.filter(post => post.id !== postId));
    } catch (err) {
      setError('error in approve');
    }
  };

  if (loading) return <p className="approve-posts-loading">loading</p>;
  if (error) return <p className="approve-posts-error">{error}</p>;

  return (  
      <div className="admin-museums-wrapper">
          <Sidebar />
    <div className="approve-posts-container">
      <h2 className="approve-posts-title">posts</h2>
      {posts.length === 0 ? (
        <p className="approve-posts-empty">not found</p>
      ) : (
        <ul className="approve-posts-list">
          {posts.map(post => (
            <li key={post.id} className="approve-posts-item">
              <h3 className="approve-posts-item-title">{post.title}</h3>
              <p className="approve-posts-item-content">{post.content}</p>
              {post.imageUrl && (
                <img
                  className="approve-posts-item-image"
                  src={`http://localhost:5000${post.imageUrl}`}
                  alt="post preview"
                />
              )}
              <button
                className="approve-posts-item-button"
                onClick={() => approvePost(post.id)}
              >
                approve
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  </div>
  );
}

export default ApprovePosts;

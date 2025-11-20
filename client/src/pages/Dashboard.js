import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import './Dashboard.css';

function Dashboard({ user }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserPosts();
  }, []);

  const fetchUserPosts = async () => {
    try {
      const response = await API.get('/posts');
      const userPosts = response.data.filter(post => post.authorId === user.id);
      setPosts(userPosts);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching posts:', error);
      setLoading(false);
    }
  };

  const handleDelete = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;

    try {
      await API.delete(`/posts/${postId}`);
      setPosts(posts.filter(post => post._id !== postId));
    } catch (error) {
      console.error('Error deleting post:', error);
      alert('Failed to delete post');
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <main className="container dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <Link to="/create-post" className="btn-primary">
          <i className="fas fa-plus"></i> New Post
        </Link>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card stat-card">
          <i className="fas fa-file-alt"></i>
          <h3>Total Posts</h3>
          <p>{posts.length}</p>
        </div>
        <div className="dashboard-card stat-card">
          <i className="fas fa-user"></i>
          <h3>Welcome</h3>
          <p>{user.username}</p>
        </div>
      </div>

      <section className="dashboard-section">
        <h2>Your Posts</h2>
        <div className="posts-grid">
          {posts.length === 0 ? (
            <p className="no-posts">You haven't created any posts yet. <Link to="/create-post">Create your first post!</Link></p>
          ) : (
            posts.map(post => (
              <article key={post._id} className="post-card dashboard-post">
                <h3>{post.title}</h3>
                <p className="post-meta">Created on {new Date(post.createdAt).toLocaleDateString()}</p>
                <p className="post-excerpt">{post.content.substring(0, 150)}...</p>
                <div className="post-actions">
                  <button className="btn-delete" onClick={() => handleDelete(post._id)}>
                    <i className="fas fa-trash-alt"></i> Delete
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </main>
  );
}

export default Dashboard;

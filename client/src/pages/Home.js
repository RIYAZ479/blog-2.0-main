import React, { useState, useEffect } from 'react';
import API from '../api/axios';
import Sidebar from '../components/Sidebar';
import './Home.css';

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await API.get('/posts');
      setPosts(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching posts:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading posts...</div>;
  }

  return (
    <main className="home-container">
      <section className="hero">
        <h1>Welcome to TechBlog Platform</h1>
        <p>Discover insightful articles and share your knowledge with the community</p>
      </section>

      <div className="home-layout">
        <section className="posts-section">
          <h2>Latest Posts</h2>
          <div className="posts-grid">
          {posts.length === 0 ? (
            <p className="no-posts">No posts yet. Be the first to create one!</p>
          ) : (
            posts.map(post => (
              <article key={post._id} className="post-card">
                <div className="post-header">
                  <div className="post-avatar">{post.author.charAt(0).toUpperCase()}</div>
                  <div className="post-author-info">
                    <div className="post-author-name">{post.author}</div>
                    <div className="post-time">{new Date(post.createdAt).toLocaleDateString()}</div>
                  </div>
                </div>
                <div className="post-content">
                  <h3>{post.title}</h3>
                  <p className="post-excerpt">{post.content.substring(0, 150)}...</p>
                </div>
                <div className="post-footer">
                  <div className="post-action">❤️ Like</div>
                  <div className="post-action">💬 Comment</div>
                  <div className="post-action">📤 Share</div>
                </div>
              </article>
            ))
          )}
          </div>
        </section>
        {user && <Sidebar user={user} />}
      </div>
    </main>
  );
}

export default Home;

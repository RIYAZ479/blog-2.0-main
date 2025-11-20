import React, { useState, useEffect } from 'react';
import API from '../api/axios';
import './Home.css';

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
    <main className="container">
      <section className="hero">
        <h1>Welcome to TechBlog Platform</h1>
        <p>Discover insightful articles and share your knowledge with the community</p>
      </section>

      <section className="posts-section">
        <h2>Latest Posts</h2>
        <div className="posts-grid">
          {posts.length === 0 ? (
            <p className="no-posts">No posts yet. Be the first to create one!</p>
          ) : (
            posts.map(post => (
              <article key={post._id} className="post-card">
                <h3>{post.title}</h3>
                <p className="post-meta">By {post.author} | {new Date(post.createdAt).toLocaleDateString()}</p>
                <p className="post-excerpt">{post.content.substring(0, 150)}...</p>
              </article>
            ))
          )}
        </div>
      </section>
    </main>
  );
}

export default Home;

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import Sidebar from '../components/Sidebar';
import './Home.css';

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [likedPosts, setLikedPosts] = useState({});
  const [commentText, setCommentText] = useState({});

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

  const handleLike = async (postId) => {
    if (!user) {
      alert('Please login to like posts');
      return;
    }

    try {
      const response = await API.post(`/posts/${postId}/like`);
      setLikedPosts({
        ...likedPosts,
        [postId]: response.data.liked
      });
      fetchPosts();
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleComment = async (postId) => {
    if (!user) {
      alert('Please login to comment');
      return;
    }

    const text = commentText[postId];
    if (!text || text.trim().length === 0) {
      alert('Please enter a comment');
      return;
    }

    try {
      await API.post(`/posts/${postId}/comment`, { text });
      setCommentText({ ...commentText, [postId]: '' });
      fetchPosts();
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  const handleShare = async (postId) => {
    try {
      await API.post(`/posts/${postId}/share`);
      alert('Post shared successfully!');
      fetchPosts();
    } catch (error) {
      console.error('Error sharing post:', error);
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
                <Link to={`/post/${post._id}`} className="post-link">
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
                </Link>
                <div className="post-footer">
                  <div 
                    className={`post-action ${likedPosts[post._id] ? 'liked' : ''}`}
                    onClick={() => handleLike(post._id)}
                  >
                    ❤️ Like ({post.likes?.length || 0})
                  </div>
                  <Link to={`/post/${post._id}`} className="post-action">
                    💬 Comment ({post.comments?.length || 0})
                  </Link>
                  <div 
                    className="post-action"
                    onClick={() => handleShare(post._id)}
                  >
                    📤 Share ({post.shares || 0})
                  </div>
                </div>
                {user && (
                  <div className="post-comment-section">
                    <input
                      type="text"
                      placeholder="Add a comment..."
                      value={commentText[post._id] || ''}
                      onChange={(e) => setCommentText({ ...commentText, [post._id]: e.target.value })}
                      className="comment-input"
                    />
                    <button 
                      onClick={() => handleComment(post._id)}
                      className="comment-btn"
                    >
                      Post
                    </button>
                  </div>
                )}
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

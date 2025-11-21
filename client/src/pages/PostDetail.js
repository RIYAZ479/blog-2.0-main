/**
 * PostDetail Page
 * Created by: Venu
 * Purpose: Display full post with comments section
 * Date: November 2025
 */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import CommentsSection from '../components/CommentsSection';
import './PostDetail.css';

function PostDetail() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    fetchPost();
  }, [postId]);

  const fetchPost = async () => {
    try {
      const response = await API.get('/posts');
      const foundPost = response.data.find(p => p._id === postId);
      if (foundPost) {
        setPost(foundPost);
        setLiked(foundPost.likes?.includes(user?._id));
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching post:', error);
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (!user) {
      alert('Please login to like posts');
      return;
    }

    try {
      const response = await API.post(`/posts/${postId}/like`);
      setLiked(response.data.liked);
      fetchPost();
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleShare = async () => {
    try {
      await API.post(`/posts/${postId}/share`);
      alert('Post shared successfully!');
      fetchPost();
    } catch (error) {
      console.error('Error sharing post:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await API.delete(`/posts/${postId}`);
        alert('Post deleted successfully!');
        navigate('/');
      } catch (error) {
        console.error('Error deleting post:', error);
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading post...</div>;
  }

  if (!post) {
    return (
      <div className="post-not-found">
        <h2>Post not found</h2>
        <button onClick={() => navigate('/')}>Back to Home</button>
      </div>
    );
  }

  return (
    <div className="post-detail-container">
      <button className="back-btn" onClick={() => navigate('/')}>
        ← Back to Posts
      </button>

      <article className="post-detail">
        <div className="post-detail-header">
          <div className="post-avatar">{post.author.charAt(0).toUpperCase()}</div>
          <div className="post-author-info">
            <h4>{post.author}</h4>
            <p>{new Date(post.createdAt).toLocaleDateString()}</p>
          </div>
          {user && user.username === post.author && (
            <button className="btn-delete" onClick={handleDelete}>
              🗑️ Delete
            </button>
          )}
        </div>

        <div className="post-detail-content">
          <h1>{post.title}</h1>
          <p className="post-body">{post.content}</p>
        </div>

        <div className="post-detail-stats">
          <div className="stat">
            <span>❤️ {post.likes?.length || 0} Likes</span>
          </div>
          <div className="stat">
            <span>💬 {post.comments?.length || 0} Comments</span>
          </div>
          <div className="stat">
            <span>📤 {post.shares || 0} Shares</span>
          </div>
        </div>

        <div className="post-detail-actions">
          <button 
            className={`action-btn ${liked ? 'liked' : ''}`}
            onClick={handleLike}
          >
            ❤️ {liked ? 'Unlike' : 'Like'}
          </button>
          <button className="action-btn" onClick={handleShare}>
            📤 Share
          </button>
        </div>

        <div className="comments-wrapper">
          <CommentsSection 
            postId={postId}
            isAuthenticated={!!user}
            user={user}
          />
        </div>
      </article>
    </div>
  );
}

export default PostDetail;

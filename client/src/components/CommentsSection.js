/**
 * CommentsSection Component
 * Created by: Venu
 * Purpose: Display and manage comments on blog posts
 * Date: November 2025
 */

import React, { useState, useEffect } from 'react';
import API from '../api/axios';
import './CommentsSection.css';

function CommentsSection({ postId, isAuthenticated, user }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState('');
  const [message, setMessage] = useState('');
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editText, setEditText] = useState('');

  useEffect(() => {
    fetchComments();
  }, [postId]);

  const fetchComments = async () => {
    try {
      const response = await API.get(`/comments/post/${postId}`);
      setComments(response.data.comments);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching comments:', error);
      setLoading(false);
    }
  };

  const handleSubmitComment = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      setMessage('❌ Please login to comment');
      return;
    }

    if (!newComment.trim()) {
      setMessage('❌ Comment cannot be empty');
      return;
    }

    try {
      await API.post('/comments/create', {
        postId,
        text: newComment
      });

      setMessage('✅ Comment posted successfully!');
      setNewComment('');
      setTimeout(() => setMessage(''), 3000);
      fetchComments();
    } catch (error) {
      setMessage('❌ Error posting comment');
      console.error('Error:', error);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      try {
        await API.delete(`/comments/${commentId}`);
        setMessage('✅ Comment deleted!');
        setTimeout(() => setMessage(''), 3000);
        fetchComments();
      } catch (error) {
        setMessage('❌ Error deleting comment');
        console.error('Error:', error);
      }
    }
  };

  const handleEditComment = (comment) => {
    setEditingCommentId(comment._id);
    setEditText(comment.text);
  };

  const handleSaveEdit = async (commentId) => {
    if (!editText.trim()) {
      setMessage('❌ Comment cannot be empty');
      return;
    }

    try {
      await API.put(`/comments/${commentId}`, {
        text: editText
      });
      setMessage('✅ Comment updated!');
      setEditingCommentId(null);
      setEditText('');
      setTimeout(() => setMessage(''), 3000);
      fetchComments();
    } catch (error) {
      setMessage('❌ Error updating comment');
      console.error('Error:', error);
    }
  };

  const handleCancelEdit = () => {
    setEditingCommentId(null);
    setEditText('');
  };

  const handleLikeComment = async (commentId) => {
    try {
      await API.post(`/comments/${commentId}/like`);
      fetchComments();
    } catch (error) {
      console.error('Error liking comment:', error);
    }
  };

  const getTimeAgo = (date) => {
    const now = new Date();
    const commentDate = new Date(date);
    const diffInSeconds = Math.floor((now - commentDate) / 1000);

    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  if (loading) {
    return <div className="comments-section">Loading comments...</div>;
  }

  return (
    <div className="comments-section">
      <h3>💬 Comments ({comments.length})</h3>

      {message && <div className="message">{message}</div>}

      {isAuthenticated && (
        <form onSubmit={handleSubmitComment} className="comment-form">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write a comment..."
            rows="3"
            maxLength="5000"
          />
          <div className="form-footer">
            <span className="char-count">{newComment.length}/5000</span>
            <button type="submit" className="btn-submit">
              📤 Post Comment
            </button>
          </div>
        </form>
      )}

      {!isAuthenticated && (
        <div className="login-prompt">
          <p>Please login to comment on this post</p>
        </div>
      )}

      <div className="comments-list">
        {comments.length === 0 ? (
          <div className="no-comments">
            <p>No comments yet. Be the first to comment!</p>
          </div>
        ) : (
          comments.map((comment) => (
            <div key={comment._id} className="comment-card">
              <div className="comment-header">
                <div className="author-info">
                  <strong>{comment.author}</strong>
                  <span className="time">{getTimeAgo(comment.createdAt)}</span>
                </div>
                {isAuthenticated && user && user.username === comment.author && (
                  <div className="comment-actions-header">
                    <button
                      onClick={() => handleEditComment(comment)}
                      className="btn-edit"
                      title="Edit comment"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDeleteComment(comment._id)}
                      className="btn-delete"
                      title="Delete comment"
                    >
                      🗑️
                    </button>
                  </div>
                )}
              </div>

              {editingCommentId === comment._id ? (
                <div className="edit-form">
                  <textarea
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    maxLength="5000"
                    rows="3"
                  />
                  <div className="edit-actions">
                    <span className="char-count">{editText.length}/5000</span>
                    <div className="buttons">
                      <button
                        onClick={() => handleSaveEdit(comment._id)}
                        className="btn-save"
                      >
                        💾 Save
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="btn-cancel"
                      >
                        ❌ Cancel
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <p className="comment-text">{comment.text}</p>

                  {comment.isEdited && (
                    <span className="edited-label">
                      (edited {getTimeAgo(comment.editedAt)})
                    </span>
                  )}
                </>
              )}

              <div className="comment-actions">
                <button
                  onClick={() => handleLikeComment(comment._id)}
                  className="btn-like"
                >
                  ❤️ {comment.likes.length}
                </button>
              </div>

              {comment.replies && comment.replies.length > 0 && (
                <div className="replies">
                  <p className="replies-label">Replies ({comment.replies.length})</p>
                  {comment.replies.map((reply, idx) => (
                    <div key={idx} className="reply">
                      <strong>{reply.author}</strong>
                      <p>{reply.text}</p>
                      <span className="reply-time">
                        {getTimeAgo(reply.createdAt)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default CommentsSection;

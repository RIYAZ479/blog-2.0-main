/**
 * UserNeedsManager Component
 * Created by: Venu
 * Purpose: Manage user needs and support ticket management
 * Date: November 2025
 * Developer: Venu
 */

import React, { useState, useEffect } from 'react';
import API from '../api/axios';
import './UserNeedsManager.css';

function UserNeedsManager() {
  const [needs, setNeeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    needType: 'feedback',
    title: '',
    description: '',
    priority: 'medium',
    category: 'general',
    tags: ''
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchNeeds();
  }, []);

  const fetchNeeds = async () => {
    try {
      const response = await API.get('/needs/my-needs');
      setNeeds(response.data.userNeeds);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching needs:', error);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const tagsArray = formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag);
      
      await API.post('/needs/create', {
        ...formData,
        tags: tagsArray
      });

      setMessage('✅ Need created successfully!');
      setFormData({
        needType: 'feedback',
        title: '',
        description: '',
        priority: 'medium',
        category: 'general',
        tags: ''
      });
      setShowForm(false);
      setTimeout(() => setMessage(''), 3000);
      fetchNeeds();
    } catch (error) {
      setMessage('❌ Error creating need');
      console.error('Error:', error);
    }
  };

  const handleStatusChange = async (needId, newStatus) => {
    try {
      await API.put(`/needs/${needId}/status`, { status: newStatus });
      setMessage('✅ Status updated!');
      setTimeout(() => setMessage(''), 3000);
      fetchNeeds();
    } catch (error) {
      setMessage('❌ Error updating status');
      console.error('Error:', error);
    }
  };

  const handleDeleteNeed = async (needId) => {
    if (window.confirm('Are you sure you want to delete this need?')) {
      try {
        await API.delete(`/needs/${needId}`);
        setMessage('✅ Need deleted!');
        setTimeout(() => setMessage(''), 3000);
        fetchNeeds();
      } catch (error) {
        setMessage('❌ Error deleting need');
        console.error('Error:', error);
      }
    }
  };

  const getPriorityColor = (priority) => {
    const colors = {
      low: '#00ff00',
      medium: '#ffa500',
      high: '#ff6b6b',
      urgent: '#ff0000'
    };
    return colors[priority] || '#d8d8d8';
  };

  const getStatusIcon = (status) => {
    const icons = {
      open: '📝',
      in_progress: '⏳',
      resolved: '✅',
      closed: '🔒',
      on_hold: '⏸️'
    };
    return icons[status] || '📋';
  };

  if (loading) {
    return <div className="needs-manager">Loading...</div>;
  }

  return (
    <div className="needs-manager">
      <h2>📋 Your Needs & Requests</h2>

      {message && <div className="message">{message}</div>}

      <button 
        onClick={() => setShowForm(!showForm)}
        className="btn-create-need"
      >
        {showForm ? '❌ Cancel' : '➕ Create New Need'}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} className="need-form">
          <div className="form-group">
            <label>Need Type *</label>
            <select 
              name="needType" 
              value={formData.needType}
              onChange={handleInputChange}
              required
            >
              <option value="technical_support">Technical Support</option>
              <option value="feature_request">Feature Request</option>
              <option value="bug_report">Bug Report</option>
              <option value="feedback">Feedback</option>
              <option value="partnership">Partnership</option>
              <option value="sponsorship">Sponsorship</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Title *</label>
            <input 
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Brief title of your need"
              required
            />
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea 
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Detailed description of your need"
              rows="5"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Priority</label>
              <select 
                name="priority"
                value={formData.priority}
                onChange={handleInputChange}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>

            <div className="form-group">
              <label>Category</label>
              <select 
                name="category"
                value={formData.category}
                onChange={handleInputChange}
              >
                <option value="account">Account</option>
                <option value="billing">Billing</option>
                <option value="technical">Technical</option>
                <option value="feature">Feature</option>
                <option value="general">General</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Tags (comma-separated)</label>
            <input 
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleInputChange}
              placeholder="e.g., urgent, bug, ui"
            />
          </div>

          <button type="submit" className="btn-submit">
            📤 Submit Need
          </button>
        </form>
      )}

      <div className="needs-list">
        {needs.length === 0 ? (
          <div className="no-needs">
            <p>No needs created yet. Create one to get started!</p>
          </div>
        ) : (
          needs.map(need => (
            <div key={need._id} className="need-card">
              <div className="need-header">
                <div className="need-title-section">
                  <span className="status-icon">{getStatusIcon(need.status)}</span>
                  <h3>{need.title}</h3>
                </div>
                <span 
                  className="priority-badge"
                  style={{ borderColor: getPriorityColor(need.priority) }}
                >
                  {need.priority.toUpperCase()}
                </span>
              </div>

              <div className="need-meta">
                <span className="meta-item">
                  <strong>Type:</strong> {need.needType.replace(/_/g, ' ')}
                </span>
                <span className="meta-item">
                  <strong>Category:</strong> {need.category}
                </span>
                <span className="meta-item">
                  <strong>Status:</strong> {need.status.replace(/_/g, ' ')}
                </span>
              </div>

              <p className="need-description">{need.description}</p>

              {need.tags.length > 0 && (
                <div className="tags">
                  {need.tags.map((tag, idx) => (
                    <span key={idx} className="tag">{tag}</span>
                  ))}
                </div>
              )}

              <div className="need-footer">
                <div className="status-controls">
                  <select 
                    value={need.status}
                    onChange={(e) => handleStatusChange(need._id, e.target.value)}
                    className="status-select"
                  >
                    <option value="open">Open</option>
                    <option value="in_progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="closed">Closed</option>
                    <option value="on_hold">On Hold</option>
                  </select>
                </div>

                <button 
                  onClick={() => handleDeleteNeed(need._id)}
                  className="btn-delete"
                >
                  🗑️ Delete
                </button>
              </div>

              <div className="need-dates">
                <small>Created: {new Date(need.createdAt).toLocaleDateString()}</small>
                {need.resolvedAt && (
                  <small>Resolved: {new Date(need.resolvedAt).toLocaleDateString()}</small>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default UserNeedsManager;

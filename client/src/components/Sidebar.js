import React from 'react';
import './Sidebar.css';

function Sidebar({ user }) {
  return (
    <aside className="sidebar">
      {user && (
        <>
          <div className="profile-card">
            <div className="profile-avatar">{user.username.charAt(0).toUpperCase()}</div>
            <h3>{user.username}</h3>
            <p>{user.email}</p>
            <div className="profile-stats">
              <div className="stat">
                <span className="stat-value">0</span>
                <span className="stat-label">Posts</span>
              </div>
              <div className="stat">
                <span className="stat-value">0</span>
                <span className="stat-label">Followers</span>
              </div>
              <div className="stat">
                <span className="stat-value">0</span>
                <span className="stat-label">Following</span>
              </div>
            </div>
          </div>

          <div className="suggestions-card">
            <h4>Suggested Users</h4>
            <div className="suggestion-item">
              <div className="suggestion-avatar">👤</div>
              <div className="suggestion-info">
                <p className="suggestion-name">Tech Writer</p>
                <button className="btn-follow">Follow</button>
              </div>
            </div>
            <div className="suggestion-item">
              <div className="suggestion-avatar">👨‍💻</div>
              <div className="suggestion-info">
                <p className="suggestion-name">Dev Guru</p>
                <button className="btn-follow">Follow</button>
              </div>
            </div>
            <div className="suggestion-item">
              <div className="suggestion-avatar">🎨</div>
              <div className="suggestion-info">
                <p className="suggestion-name">Design Master</p>
                <button className="btn-follow">Follow</button>
              </div>
            </div>
          </div>

          <div className="trending-card">
            <h4>Trending Topics</h4>
            <div className="trending-item">
              <p className="trending-tag">#React</p>
              <span className="trending-count">1.2K posts</span>
            </div>
            <div className="trending-item">
              <p className="trending-tag">#WebDevelopment</p>
              <span className="trending-count">2.5K posts</span>
            </div>
            <div className="trending-item">
              <p className="trending-tag">#JavaScript</p>
              <span className="trending-count">3.1K posts</span>
            </div>
            <div className="trending-item">
              <p className="trending-tag">#MongoDB</p>
              <span className="trending-count">890 posts</span>
            </div>
          </div>
        </>
      )}
    </aside>
  );
}

export default Sidebar;

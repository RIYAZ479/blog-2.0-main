/**
 * Credits Component
 * Displays system credits and developer information
 * Created by: Venu
 */

import React, { useState, useEffect } from 'react';
import API from '../api/axios';
import './Credits.css';

function Credits() {
  const [credits, setCredits] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('about');

  useEffect(() => {
    fetchCredits();
  }, []);

  const fetchCredits = async () => {
    try {
      const response = await API.get('/credits/all');
      setCredits(response.data.credits);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching credits:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="credits">Loading credits...</div>;
  }

  if (!credits) {
    return <div className="credits">Credits not available</div>;
  }

  return (
    <div className="credits">
      <div className="credits-header">
        <h1>🌟 TechBlog Platform</h1>
        <p className="version">Version {credits.version}</p>
        <p className="tagline">Created by Venu</p>
      </div>

      <div className="credits-tabs">
        <button 
          className={`tab ${activeTab === 'about' ? 'active' : ''}`}
          onClick={() => setActiveTab('about')}
        >
          About
        </button>
        <button 
          className={`tab ${activeTab === 'developers' ? 'active' : ''}`}
          onClick={() => setActiveTab('developers')}
        >
          Developers
        </button>
        <button 
          className={`tab ${activeTab === 'features' ? 'active' : ''}`}
          onClick={() => setActiveTab('features')}
        >
          Features
        </button>
        <button 
          className={`tab ${activeTab === 'technologies' ? 'active' : ''}`}
          onClick={() => setActiveTab('technologies')}
        >
          Technologies
        </button>
      </div>

      <div className="credits-content">
        {activeTab === 'about' && (
          <div className="tab-content">
            <h2>About TechBlog Platform</h2>
            <div className="about-info">
              <div className="info-item">
                <strong>System:</strong> {credits.system}
              </div>
              <div className="info-item">
                <strong>Version:</strong> {credits.version}
              </div>
              <div className="info-item">
                <strong>Created:</strong> {credits.createdDate}
              </div>
              <div className="info-item">
                <strong>Author:</strong> {credits.credits.author}
              </div>
              <div className="info-item">
                <strong>Role:</strong> {credits.credits.authorRole}
              </div>
              <div className="info-item">
                <strong>Status:</strong> <span className="status-badge">{credits.credits.status}</span>
              </div>
              <div className="info-item">
                <strong>License:</strong> {credits.credits.license}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'developers' && (
          <div className="tab-content">
            <h2>👨‍💻 Development Team</h2>
            <div className="developers-list">
              {credits.developers.map((dev, idx) => (
                <div key={idx} className="developer-card">
                  <div className="dev-header">
                    <h3>{dev.name}</h3>
                    <span className="role-badge">{dev.role}</span>
                  </div>
                  <p className="dev-email">📧 {dev.email}</p>
                  <p className="dev-contribution">{dev.contribution}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'features' && (
          <div className="tab-content">
            <h2>✨ Features</h2>
            <div className="features-list">
              {credits.features.map((feature, idx) => (
                <div key={idx} className="feature-card">
                  <div className="feature-header">
                    <h3>{feature.name}</h3>
                    <span className="creator">by {feature.createdBy}</span>
                  </div>
                  <p>{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'technologies' && (
          <div className="tab-content">
            <h2>🛠️ Technologies Used</h2>
            <div className="technologies-list">
              {credits.technologies.map((tech, idx) => (
                <div key={idx} className="tech-card">
                  <h3>{tech.name}</h3>
                  <div className="tech-stack">
                    {tech.stack.map((item, i) => (
                      <span key={i} className="tech-badge">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="credits-footer">
        <p>🌟 Created by <strong>Venu</strong> - November 2025</p>
        <p>© 2025 TechBlog Platform. All rights reserved.</p>
      </div>
    </div>
  );
}

export default Credits;

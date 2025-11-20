/**
 * EmailPreferences Component
 * Created by: Venu
 * Purpose: Manage user email preferences and needs
 * Date: November 2025
 */

import React, { useState, useEffect } from 'react';
import API from '../api/axios';
import './EmailPreferences.css';

function EmailPreferences() {
  const [emailProfile, setEmailProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [preferences, setPreferences] = useState({
    emailFrequency: 'weekly',
    receiveNotifications: true,
    receiveNewsletter: true,
    receiveUpdates: true,
    receivePromotions: false
  });
  const [needs, setNeeds] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchEmailProfile();
  }, []);

  const fetchEmailProfile = async () => {
    try {
      const response = await API.get('/email/profile');
      setEmailProfile(response.data.userEmail);
      setPreferences(response.data.userEmail.preferences);
      setNeeds(response.data.userEmail.needs);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching email profile:', error);
      setLoading(false);
    }
  };

  const handlePreferenceChange = (key, value) => {
    setPreferences({
      ...preferences,
      [key]: value
    });
  };

  const handleNeedToggle = (need) => {
    if (needs.includes(need)) {
      setNeeds(needs.filter(n => n !== need));
    } else {
      setNeeds([...needs, need]);
    }
  };

  const handleSavePreferences = async () => {
    try {
      await API.put('/email/preferences', preferences);
      setMessage('✅ Preferences saved successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('❌ Error saving preferences');
      console.error('Error:', error);
    }
  };

  const handleSaveNeeds = async () => {
    try {
      await API.put('/email/needs', { needs });
      setMessage('✅ Needs updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('❌ Error updating needs');
      console.error('Error:', error);
    }
  };

  const handleUnsubscribe = async () => {
    if (window.confirm('Are you sure you want to unsubscribe from all emails?')) {
      try {
        await API.post('/email/unsubscribe');
        setMessage('✅ Unsubscribed successfully!');
        setTimeout(() => setMessage(''), 3000);
        fetchEmailProfile();
      } catch (error) {
        setMessage('❌ Error unsubscribing');
        console.error('Error:', error);
      }
    }
  };

  if (loading) {
    return <div className="email-preferences">Loading...</div>;
  }

  return (
    <div className="email-preferences">
      <h2>📧 Email Preferences & Needs</h2>

      {message && <div className="message">{message}</div>}

      <div className="preferences-container">
        {/* Email Status */}
        <div className="section">
          <h3>Email Status</h3>
          <div className="status-info">
            <p><strong>Email:</strong> {emailProfile?.email}</p>
            <p><strong>Status:</strong> <span className={`status ${emailProfile?.status}`}>{emailProfile?.status}</span></p>
            <p><strong>Verified:</strong> {emailProfile?.isVerified ? '✅ Yes' : '❌ No'}</p>
          </div>
        </div>

        {/* Email Frequency */}
        <div className="section">
          <h3>Email Frequency</h3>
          <select 
            value={preferences.emailFrequency}
            onChange={(e) => handlePreferenceChange('emailFrequency', e.target.value)}
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="never">Never</option>
          </select>
        </div>

        {/* Email Preferences */}
        <div className="section">
          <h3>Email Preferences</h3>
          <div className="checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={preferences.receiveNotifications}
                onChange={(e) => handlePreferenceChange('receiveNotifications', e.target.checked)}
              />
              Receive Notifications
            </label>
            <label>
              <input
                type="checkbox"
                checked={preferences.receiveNewsletter}
                onChange={(e) => handlePreferenceChange('receiveNewsletter', e.target.checked)}
              />
              Receive Newsletter
            </label>
            <label>
              <input
                type="checkbox"
                checked={preferences.receiveUpdates}
                onChange={(e) => handlePreferenceChange('receiveUpdates', e.target.checked)}
              />
              Receive Updates
            </label>
            <label>
              <input
                type="checkbox"
                checked={preferences.receivePromotions}
                onChange={(e) => handlePreferenceChange('receivePromotions', e.target.checked)}
              />
              Receive Promotions
            </label>
          </div>
          <button onClick={handleSavePreferences} className="btn-save">
            💾 Save Preferences
          </button>
        </div>

        {/* User Needs */}
        <div className="section">
          <h3>Your Needs</h3>
          <div className="needs-grid">
            {['notifications', 'newsletter', 'updates', 'promotions', 'support', 'feedback', 'events', 'community'].map(need => (
              <label key={need} className="need-checkbox">
                <input
                  type="checkbox"
                  checked={needs.includes(need)}
                  onChange={() => handleNeedToggle(need)}
                />
                {need.charAt(0).toUpperCase() + need.slice(1)}
              </label>
            ))}
          </div>
          <button onClick={handleSaveNeeds} className="btn-save">
            💾 Save Needs
          </button>
        </div>

        {/* Danger Zone */}
        <div className="section danger-zone">
          <h3>⚠️ Danger Zone</h3>
          <button onClick={handleUnsubscribe} className="btn-danger">
            🚫 Unsubscribe from All Emails
          </button>
        </div>
      </div>
    </div>
  );
}

export default EmailPreferences;

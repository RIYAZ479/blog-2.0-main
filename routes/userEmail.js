/**
 * User Email Routes
 * Created by: Venu
 * Purpose: Handle email preference management endpoints
 * Date: November 2025
 */

const express = require('express');
const UserEmail = require('../models/UserEmail');
const User = require('../models/User');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Get user email profile
router.get('/profile', authMiddleware, async (req, res) => {
  try {
    const userEmail = await UserEmail.findOne({ userId: req.user.id });
    
    if (!userEmail) {
      return res.status(404).json({ message: 'Email profile not found' });
    }

    res.json({
      message: 'Email profile retrieved',
      userEmail
    });
  } catch (error) {
    console.error('Get email profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create or update email profile
router.post('/profile', authMiddleware, async (req, res) => {
  try {
    const { needs, preferences, notes } = req.body;
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    let userEmail = await UserEmail.findOne({ userId: req.user.id });

    if (!userEmail) {
      userEmail = new UserEmail({
        userId: req.user.id,
        email: user.email,
        username: user.username,
        needs: needs || [],
        preferences: preferences || {},
        notes: notes || ''
      });
    } else {
      if (needs) userEmail.needs = needs;
      if (preferences) userEmail.preferences = { ...userEmail.preferences, ...preferences };
      if (notes) userEmail.notes = notes;
    }

    await userEmail.save();

    res.json({
      message: 'Email profile updated successfully',
      userEmail
    });
  } catch (error) {
    console.error('Update email profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update email preferences
router.put('/preferences', authMiddleware, async (req, res) => {
  try {
    const { emailFrequency, receiveNotifications, receiveNewsletter, receiveUpdates, receivePromotions } = req.body;

    let userEmail = await UserEmail.findOne({ userId: req.user.id });

    if (!userEmail) {
      return res.status(404).json({ message: 'Email profile not found' });
    }

    userEmail.preferences = {
      emailFrequency: emailFrequency || userEmail.preferences.emailFrequency,
      receiveNotifications: receiveNotifications !== undefined ? receiveNotifications : userEmail.preferences.receiveNotifications,
      receiveNewsletter: receiveNewsletter !== undefined ? receiveNewsletter : userEmail.preferences.receiveNewsletter,
      receiveUpdates: receiveUpdates !== undefined ? receiveUpdates : userEmail.preferences.receiveUpdates,
      receivePromotions: receivePromotions !== undefined ? receivePromotions : userEmail.preferences.receivePromotions
    };

    await userEmail.save();

    res.json({
      message: 'Preferences updated successfully',
      preferences: userEmail.preferences
    });
  } catch (error) {
    console.error('Update preferences error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update email needs
router.put('/needs', authMiddleware, async (req, res) => {
  try {
    const { needs } = req.body;

    if (!Array.isArray(needs)) {
      return res.status(400).json({ message: 'Needs must be an array' });
    }

    let userEmail = await UserEmail.findOne({ userId: req.user.id });

    if (!userEmail) {
      return res.status(404).json({ message: 'Email profile not found' });
    }

    userEmail.needs = needs;
    await userEmail.save();

    res.json({
      message: 'Needs updated successfully',
      needs: userEmail.needs
    });
  } catch (error) {
    console.error('Update needs error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Verify email
router.post('/verify', authMiddleware, async (req, res) => {
  try {
    const { verificationToken } = req.body;

    const userEmail = await UserEmail.findOne({ 
      userId: req.user.id,
      verificationToken 
    });

    if (!userEmail) {
      return res.status(400).json({ message: 'Invalid verification token' });
    }

    userEmail.isVerified = true;
    userEmail.verificationToken = null;
    userEmail.status = 'active';
    await userEmail.save();

    res.json({
      message: 'Email verified successfully',
      isVerified: true
    });
  } catch (error) {
    console.error('Verify email error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Unsubscribe from emails
router.post('/unsubscribe', authMiddleware, async (req, res) => {
  try {
    const userEmail = await UserEmail.findOne({ userId: req.user.id });

    if (!userEmail) {
      return res.status(404).json({ message: 'Email profile not found' });
    }

    userEmail.status = 'unsubscribed';
    userEmail.preferences.receiveNotifications = false;
    userEmail.preferences.receiveNewsletter = false;
    userEmail.preferences.receiveUpdates = false;
    userEmail.preferences.receivePromotions = false;

    await userEmail.save();

    res.json({
      message: 'Unsubscribed successfully',
      status: userEmail.status
    });
  } catch (error) {
    console.error('Unsubscribe error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all user emails (admin only)
router.get('/admin/all', async (req, res) => {
  try {
    const userEmails = await UserEmail.find().populate('userId', 'username email');

    res.json({
      message: 'All user emails retrieved',
      count: userEmails.length,
      userEmails
    });
  } catch (error) {
    console.error('Get all emails error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

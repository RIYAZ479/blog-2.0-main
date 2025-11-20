/**
 * User Needs Routes
 * Created by: Venu
 * Purpose: Handle user needs and support ticket management endpoints
 * Date: November 2025
 */

const express = require('express');
const UserNeeds = require('../models/UserNeeds');
const User = require('../models/User');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Create a new need/request
router.post('/create', authMiddleware, async (req, res) => {
  try {
    const { needType, title, description, priority, category, tags } = req.body;
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (!needType || !title || !description) {
      return res.status(400).json({ message: 'needType, title, and description are required' });
    }

    const userNeed = new UserNeeds({
      userId: req.user.id,
      email: user.email,
      username: user.username,
      needType,
      title,
      description,
      priority: priority || 'medium',
      category: category || 'general',
      tags: tags || []
    });

    await userNeed.save();

    res.status(201).json({
      message: 'Need created successfully',
      userNeed
    });
  } catch (error) {
    console.error('Create need error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's needs
router.get('/my-needs', authMiddleware, async (req, res) => {
  try {
    const userNeeds = await UserNeeds.find({ userId: req.user.id }).sort({ createdAt: -1 });

    res.json({
      message: 'User needs retrieved',
      count: userNeeds.length,
      userNeeds
    });
  } catch (error) {
    console.error('Get user needs error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get specific need
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const userNeed = await UserNeeds.findById(req.params.id);

    if (!userNeed) {
      return res.status(404).json({ message: 'Need not found' });
    }

    // Check if user owns this need
    if (userNeed.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json({
      message: 'Need retrieved',
      userNeed
    });
  } catch (error) {
    console.error('Get need error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update need status
router.put('/:id/status', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;

    const userNeed = await UserNeeds.findById(req.params.id);

    if (!userNeed) {
      return res.status(404).json({ message: 'Need not found' });
    }

    if (userNeed.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    userNeed.status = status;
    if (status === 'resolved') {
      userNeed.resolvedAt = Date.now();
    }

    await userNeed.save();

    res.json({
      message: 'Need status updated',
      userNeed
    });
  } catch (error) {
    console.error('Update need status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add response to need
router.post('/:id/response', authMiddleware, async (req, res) => {
  try {
    const { message } = req.body;

    const userNeed = await UserNeeds.findById(req.params.id);

    if (!userNeed) {
      return res.status(404).json({ message: 'Need not found' });
    }

    if (userNeed.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    userNeed.responses.push({
      respondedBy: 'user',
      message
    });

    await userNeed.save();

    res.json({
      message: 'Response added successfully',
      userNeed
    });
  } catch (error) {
    console.error('Add response error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete need
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const userNeed = await UserNeeds.findById(req.params.id);

    if (!userNeed) {
      return res.status(404).json({ message: 'Need not found' });
    }

    if (userNeed.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await UserNeeds.findByIdAndDelete(req.params.id);

    res.json({
      message: 'Need deleted successfully'
    });
  } catch (error) {
    console.error('Delete need error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all needs (admin only)
router.get('/admin/all-needs', async (req, res) => {
  try {
    const allNeeds = await UserNeeds.find().sort({ createdAt: -1 });

    res.json({
      message: 'All needs retrieved',
      count: allNeeds.length,
      allNeeds
    });
  } catch (error) {
    console.error('Get all needs error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get needs by status (admin only)
router.get('/admin/by-status/:status', async (req, res) => {
  try {
    const needs = await UserNeeds.find({ status: req.params.status }).sort({ createdAt: -1 });

    res.json({
      message: `Needs with status "${req.params.status}" retrieved`,
      count: needs.length,
      needs
    });
  } catch (error) {
    console.error('Get needs by status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

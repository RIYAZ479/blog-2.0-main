/**
 * Comments Routes
 * Created by: Venu
 * Purpose: Handle comment management endpoints
 * Date: November 2025
 */

const express = require('express');
const Comment = require('../models/Comment');
const Post = require('../models/Post');
const User = require('../models/User');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Create a new comment
router.post('/create', authMiddleware, async (req, res) => {
  try {
    const { postId, text } = req.body;
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (!postId || !text) {
      return res.status(400).json({ message: 'postId and text are required' });
    }

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const comment = new Comment({
      postId,
      userId: req.user.id,
      author: user.username,
      authorId: req.user.id,
      text
    });

    await comment.save();

    res.status(201).json({
      message: 'Comment created successfully',
      comment
    });
  } catch (error) {
    console.error('Create comment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all comments for a post
router.get('/post/:postId', async (req, res) => {
  try {
    const comments = await Comment.find({ 
      postId: req.params.postId,
      status: 'active'
    })
      .populate('userId', 'username email')
      .populate('authorId', 'username')
      .sort({ createdAt: -1 });

    res.json({
      message: 'Comments retrieved',
      count: comments.length,
      comments
    });
  } catch (error) {
    console.error('Get comments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get specific comment
router.get('/:id', async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id)
      .populate('userId', 'username email')
      .populate('authorId', 'username');

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    res.json({
      message: 'Comment retrieved',
      comment
    });
  } catch (error) {
    console.error('Get comment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update comment
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { text } = req.body;
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    if (comment.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this comment' });
    }

    comment.text = text || comment.text;
    comment.isEdited = true;
    comment.editedAt = Date.now();

    await comment.save();

    res.json({
      message: 'Comment updated successfully',
      comment
    });
  } catch (error) {
    console.error('Update comment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete comment
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    if (comment.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this comment' });
    }

    comment.status = 'deleted';
    await comment.save();

    res.json({
      message: 'Comment deleted successfully'
    });
  } catch (error) {
    console.error('Delete comment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Like a comment
router.post('/:id/like', authMiddleware, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    const userId = req.user.id;
    const alreadyLiked = comment.likes.includes(userId);

    if (alreadyLiked) {
      comment.likes = comment.likes.filter(id => id.toString() !== userId);
    } else {
      comment.likes.push(userId);
    }

    await comment.save();

    res.json({
      message: alreadyLiked ? 'Comment unliked' : 'Comment liked',
      likes: comment.likes.length,
      liked: !alreadyLiked
    });
  } catch (error) {
    console.error('Like comment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add reply to comment
router.post('/:id/reply', authMiddleware, async (req, res) => {
  try {
    const { text } = req.body;
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    const reply = {
      userId: req.user.id,
      author: user.username,
      text
    };

    comment.replies.push(reply);
    await comment.save();

    res.status(201).json({
      message: 'Reply added successfully',
      comment
    });
  } catch (error) {
    console.error('Add reply error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Flag comment
router.post('/:id/flag', authMiddleware, async (req, res) => {
  try {
    const { reason } = req.body;
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    comment.status = 'flagged';
    comment.flagReason = reason || 'Inappropriate content';

    await comment.save();

    res.json({
      message: 'Comment flagged successfully',
      comment
    });
  } catch (error) {
    console.error('Flag comment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all comments (admin)
router.get('/admin/all-comments', async (req, res) => {
  try {
    const comments = await Comment.find()
      .populate('userId', 'username email')
      .populate('postId', 'title')
      .sort({ createdAt: -1 });

    res.json({
      message: 'All comments retrieved',
      count: comments.length,
      comments
    });
  } catch (error) {
    console.error('Get all comments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get flagged comments (admin)
router.get('/admin/flagged-comments', async (req, res) => {
  try {
    const comments = await Comment.find({ status: 'flagged' })
      .populate('userId', 'username email')
      .populate('postId', 'title')
      .sort({ createdAt: -1 });

    res.json({
      message: 'Flagged comments retrieved',
      count: comments.length,
      comments
    });
  } catch (error) {
    console.error('Get flagged comments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

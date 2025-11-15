const express = require('express');
const { addPost, getPosts, getPostById } = require('../utils/db');
const { findUserById } = require('../utils/db');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', (req, res) => {
  try {
    const posts = getPosts();
    res.json(posts);
  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
});

router.get('/:id', (req, res) => {
  try {
    const post = getPostById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found.' });
    }
    res.json(post);
  } catch (error) {
    console.error('Get post error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
});

router.post('/', authMiddleware, (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required.' });
    }

    const user = findUserById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const newPost = {
      id: Date.now().toString(),
      title,
      content,
      author: user.username,
      authorId: user.id,
      createdAt: new Date().toISOString()
    };

    addPost(newPost);

    res.status(201).json({
      message: 'Post created successfully.',
      post: newPost
    });
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router;

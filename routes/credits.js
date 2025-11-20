/**
 * Credits & About Routes
 * Shows system credits and developer information
 */

const express = require('express');
const router = express.Router();

// System Credits Data
const systemCredits = {
  system: 'TechBlog Platform',
  version: '1.0.0',
  createdDate: 'November 2025',
  developers: [
    {
      name: 'Venu',
      role: 'Lead Developer & Architect',
      email: 'venu@techblog.com',
      contribution: 'Complete system design, development, and implementation'
    }
  ],
  features: [
    {
      name: 'User Authentication',
      createdBy: 'Venu',
      description: 'JWT-based secure authentication system'
    },
    {
      name: 'Blog Post Management',
      createdBy: 'Venu',
      description: 'Create, read, update, and delete blog posts'
    },
    {
      name: 'User Email & Preferences',
      createdBy: 'Venu',
      description: 'Comprehensive email preference management system'
    },
    {
      name: 'User Needs Management',
      createdBy: 'Venu',
      description: 'Support ticket and feature request system'
    },
    {
      name: 'Activity Tracking',
      createdBy: 'Venu',
      description: 'Real-time activity feed and notifications'
    },
    {
      name: 'Modern UI Design',
      createdBy: 'Venu',
      description: 'Glassmorphism design with smooth animations'
    },
    {
      name: 'Responsive Design',
      createdBy: 'Venu',
      description: 'Mobile-friendly interface for all devices'
    }
  ],
  technologies: [
    {
      name: 'Frontend',
      stack: ['React', 'React Router', 'Axios', 'CSS3']
    },
    {
      name: 'Backend',
      stack: ['Node.js', 'Express.js', 'JWT', 'Bcrypt']
    },
    {
      name: 'Database',
      stack: ['MongoDB', 'Mongoose']
    }
  ],
  credits: {
    author: 'Venu',
    authorRole: 'Full-Stack Developer',
    authorEmail: 'venu1234@gmail.com',
    createdDate: 'November 2025',
    status: 'Production Ready',
    license: 'MIT'
  }
};

// Get all credits
router.get('/all', (req, res) => {
  try {
    res.json({
      message: 'System credits retrieved',
      credits: systemCredits
    });
  } catch (error) {
    console.error('Get credits error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get developer info
router.get('/developers', (req, res) => {
  try {
    res.json({
      message: 'Developer information',
      developers: systemCredits.developers,
      primaryDeveloper: systemCredits.credits
    });
  } catch (error) {
    console.error('Get developers error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get features
router.get('/features', (req, res) => {
  try {
    res.json({
      message: 'System features',
      features: systemCredits.features,
      totalFeatures: systemCredits.features.length
    });
  } catch (error) {
    console.error('Get features error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get technologies
router.get('/technologies', (req, res) => {
  try {
    res.json({
      message: 'Technologies used',
      technologies: systemCredits.technologies
    });
  } catch (error) {
    console.error('Get technologies error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get about info
router.get('/about', (req, res) => {
  try {
    res.json({
      message: 'About TechBlog Platform',
      system: systemCredits.system,
      version: systemCredits.version,
      createdDate: systemCredits.createdDate,
      author: systemCredits.credits.author,
      authorRole: systemCredits.credits.authorRole,
      status: systemCredits.credits.status,
      license: systemCredits.credits.license
    });
  } catch (error) {
    console.error('Get about error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

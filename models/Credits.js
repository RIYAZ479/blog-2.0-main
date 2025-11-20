const mongoose = require('mongoose');

const creditsSchema = new mongoose.Schema({
  system: {
    type: String,
    default: 'TechBlog Platform'
  },
  version: {
    type: String,
    default: '1.0.0'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  developers: [
    {
      name: String,
      role: String,
      email: String,
      contribution: String
    }
  ],
  features: [
    {
      name: String,
      createdBy: String,
      description: String
    }
  ]
});

module.exports = mongoose.model('Credits', creditsSchema);

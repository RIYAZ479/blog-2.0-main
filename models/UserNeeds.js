/**
 * UserNeeds Model
 * Created by: Venu
 * Purpose: Store and manage user needs, requests, and support tickets
 * Date: November 2025
 */

const mongoose = require('mongoose');

const userNeedsSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true
  },
  username: {
    type: String,
    required: true
  },
  needType: {
    type: String,
    enum: [
      'technical_support',
      'feature_request',
      'bug_report',
      'feedback',
      'partnership',
      'sponsorship',
      'other'
    ],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['open', 'in_progress', 'resolved', 'closed', 'on_hold'],
    default: 'open'
  },
  category: {
    type: String,
    enum: [
      'account',
      'billing',
      'technical',
      'feature',
      'general',
      'other'
    ],
    default: 'general'
  },
  attachments: {
    type: [String],
    default: []
  },
  responses: [
    {
      respondedBy: {
        type: String,
        default: 'support_team'
      },
      message: String,
      respondedAt: {
        type: Date,
        default: Date.now
      }
    }
  ],
  tags: {
    type: [String],
    default: []
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  resolvedAt: {
    type: Date,
    default: null
  }
});

// Update the updatedAt field before saving
userNeedsSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('UserNeeds', userNeedsSchema);

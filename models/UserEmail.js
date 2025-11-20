/**
 * UserEmail Model
 * Created by: Venu
 * Purpose: Store and manage user email preferences and needs
 * Date: November 2025
 */

const mongoose = require('mongoose');

const userEmailSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    match: /.+\@.+\..+/
  },
  username: {
    type: String,
    required: true
  },
  needs: {
    type: [String],
    default: [],
    enum: [
      'notifications',
      'newsletter',
      'updates',
      'promotions',
      'support',
      'feedback',
      'events',
      'community'
    ]
  },
  preferences: {
    emailFrequency: {
      type: String,
      enum: ['daily', 'weekly', 'monthly', 'never'],
      default: 'weekly'
    },
    receiveNotifications: {
      type: Boolean,
      default: true
    },
    receiveNewsletter: {
      type: Boolean,
      default: true
    },
    receiveUpdates: {
      type: Boolean,
      default: true
    },
    receivePromotions: {
      type: Boolean,
      default: false
    }
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'unsubscribed', 'bounced'],
    default: 'active'
  },
  verificationToken: {
    type: String,
    default: null
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  lastEmailSent: {
    type: Date,
    default: null
  },
  emailCount: {
    type: Number,
    default: 0
  },
  notes: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
userEmailSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('UserEmail', userEmailSchema);

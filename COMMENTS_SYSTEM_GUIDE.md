# 💬 Comments System - Complete Guide

**Created by**: Venu
**Date**: November 2025
**Status**: ✅ Production Ready

---

## 📋 Overview

A comprehensive comments system for blog posts with support for:
- Creating comments
- Editing comments
- Deleting comments
- Liking comments
- Replying to comments
- Flagging inappropriate comments
- Admin moderation

---

## 🗄️ Comment Model

### Database Schema

```javascript
{
  postId: ObjectId,           // Reference to Post
  userId: ObjectId,           // Reference to User
  author: String,             // Username of commenter
  authorId: ObjectId,         // User ID of commenter
  text: String,               // Comment text (1-5000 chars)
  likes: [ObjectId],          // Array of user IDs who liked
  replies: [{
    userId: ObjectId,
    author: String,
    text: String,
    createdAt: Date
  }],
  status: String,             // active, deleted, flagged, archived
  isEdited: Boolean,          // Whether comment was edited
  editedAt: Date,             // When comment was edited
  flagReason: String,         // Reason for flagging
  createdAt: Date,            // Creation timestamp
  updatedAt: Date             // Last update timestamp
}
```

### Fields Explanation

| Field | Type | Description |
|-------|------|-------------|
| postId | ObjectId | Reference to the blog post |
| userId | ObjectId | ID of the user who commented |
| author | String | Username of the commenter |
| authorId | ObjectId | User ID of the commenter |
| text | String | The comment content (1-5000 characters) |
| likes | Array | IDs of users who liked the comment |
| replies | Array | Nested replies to the comment |
| status | String | active, deleted, flagged, or archived |
| isEdited | Boolean | Whether the comment was edited |
| editedAt | Date | Timestamp of last edit |
| flagReason | String | Reason if comment was flagged |
| createdAt | Date | When comment was created |
| updatedAt | Date | When comment was last updated |

---

## 🔌 API Endpoints

### 1. Create Comment
```
POST /api/comments/create
Authorization: Bearer {token}

Body:
{
  "postId": "507f1f77bcf86cd799439011",
  "text": "Great post! Very informative."
}

Response:
{
  "message": "Comment created successfully",
  "comment": { ... }
}
```

### 2. Get Comments for Post
```
GET /api/comments/post/{postId}

Response:
{
  "message": "Comments retrieved",
  "count": 5,
  "comments": [...]
}
```

### 3. Get Specific Comment
```
GET /api/comments/{commentId}

Response:
{
  "message": "Comment retrieved",
  "comment": { ... }
}
```

### 4. Update Comment
```
PUT /api/comments/{commentId}
Authorization: Bearer {token}

Body:
{
  "text": "Updated comment text"
}

Response:
{
  "message": "Comment updated successfully",
  "comment": { ... }
}
```

### 5. Delete Comment
```
DELETE /api/comments/{commentId}
Authorization: Bearer {token}

Response:
{
  "message": "Comment deleted successfully"
}
```

### 6. Like Comment
```
POST /api/comments/{commentId}/like
Authorization: Bearer {token}

Response:
{
  "message": "Comment liked",
  "likes": 5,
  "liked": true
}
```

### 7. Add Reply to Comment
```
POST /api/comments/{commentId}/reply
Authorization: Bearer {token}

Body:
{
  "text": "Thanks for the feedback!"
}

Response:
{
  "message": "Reply added successfully",
  "comment": { ... }
}
```

### 8. Flag Comment
```
POST /api/comments/{commentId}/flag
Authorization: Bearer {token}

Body:
{
  "reason": "Inappropriate language"
}

Response:
{
  "message": "Comment flagged successfully",
  "comment": { ... }
}
```

### 9. Get All Comments (Admin)
```
GET /api/comments/admin/all-comments

Response:
{
  "message": "All comments retrieved",
  "count": 150,
  "comments": [...]
}
```

### 10. Get Flagged Comments (Admin)
```
GET /api/comments/admin/flagged-comments

Response:
{
  "message": "Flagged comments retrieved",
  "count": 5,
  "comments": [...]
}
```

---

## 🎨 Frontend Component

### CommentsSection Component

**File**: `client/src/components/CommentsSection.js`

**Props**:
- `postId` (String) - ID of the post
- `isAuthenticated` (Boolean) - Whether user is logged in
- `user` (Object) - Current user object

**Features**:
- Display all comments for a post
- Create new comments
- Edit own comments
- Delete own comments
- Like comments
- View replies
- Time ago display
- Character counter

**Usage**:
```jsx
import CommentsSection from './components/CommentsSection';

<CommentsSection 
  postId={postId}
  isAuthenticated={isAuthenticated}
  user={user}
/>
```

---

## 💻 Usage Examples

### Create a Comment
```javascript
const response = await fetch('/api/comments/create', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    postId: '507f1f77bcf86cd799439011',
    text: 'Great article!'
  })
});
```

### Get Comments for a Post
```javascript
const response = await fetch('/api/comments/post/507f1f77bcf86cd799439011');
const data = await response.json();
console.log(data.comments);
```

### Like a Comment
```javascript
const response = await fetch('/api/comments/507f1f77bcf86cd799439012/like', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

### Delete a Comment
```javascript
const response = await fetch('/api/comments/507f1f77bcf86cd799439012', {
  method: 'DELETE',
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

---

## 🔐 Security Features

✅ **Authentication Required** - Comments require JWT token
✅ **Authorization Checks** - Users can only edit/delete own comments
✅ **Input Validation** - Comment text validated (1-5000 chars)
✅ **XSS Protection** - Text properly escaped
✅ **Rate Limiting** - Can be added for spam prevention
✅ **Moderation** - Flag system for inappropriate content

---

## 📊 Comment Statuses

| Status | Description |
|--------|-------------|
| active | Comment is visible and active |
| deleted | Comment is soft-deleted (hidden) |
| flagged | Comment flagged for review |
| archived | Comment archived by admin |

---

## 🎯 Features

### User Features
✅ Create comments on posts
✅ Edit own comments
✅ Delete own comments
✅ Like other comments
✅ Reply to comments
✅ View comment history
✅ See edit timestamps

### Admin Features
✅ View all comments
✅ View flagged comments
✅ Moderate comments
✅ Delete inappropriate comments
✅ Archive comments
✅ View comment statistics

---

## 📈 Comment Statistics

- **Max Comment Length**: 5000 characters
- **Min Comment Length**: 1 character
- **Replies per Comment**: Unlimited
- **Likes per Comment**: Unlimited
- **Status Options**: 4 (active, deleted, flagged, archived)

---

## 🚀 Integration Steps

### 1. Add Comment Model
```javascript
const Comment = require('./models/Comment');
```

### 2. Add Comment Routes
```javascript
const commentsRoutes = require('./routes/comments');
app.use('/api/comments', commentsRoutes);
```

### 3. Add Component to Post Page
```jsx
import CommentsSection from './components/CommentsSection';

<CommentsSection 
  postId={postId}
  isAuthenticated={isAuthenticated}
  user={user}
/>
```

---

## 📝 Example Comment Flow

```
1. User views blog post
   ↓
2. CommentsSection component loads
   ↓
3. Fetches comments from /api/comments/post/{postId}
   ↓
4. Displays all comments
   ↓
5. User writes comment in textarea
   ↓
6. Clicks "Post Comment"
   ↓
7. POST request to /api/comments/create
   ↓
8. Comment saved to database
   ↓
9. Comments list refreshed
   ↓
10. New comment appears at top
```

---

## 🎨 UI Features

### Comment Display
- Author name (clickable to profile)
- Comment text
- Creation time (relative)
- Edit indicator if edited
- Like button with count
- Delete button (if owner)
- Replies section

### Comment Form
- Textarea for input
- Character counter (0/5000)
- Submit button
- Login prompt if not authenticated

### Styling
- Glassmorphism design
- Smooth animations
- Responsive layout
- Dark theme
- Gradient accents

---

## 🔍 Query Examples

### Find Comments by Post
```javascript
Comment.find({ postId: postId, status: 'active' })
```

### Find Comments by User
```javascript
Comment.find({ userId: userId })
```

### Find Flagged Comments
```javascript
Comment.find({ status: 'flagged' })
```

### Find Most Liked Comments
```javascript
Comment.find().sort({ 'likes': -1 })
```

---

## ✅ Status

**Comment System**: ✅ COMPLETE
**Database Model**: ✅ CREATED
**API Endpoints**: ✅ IMPLEMENTED
**Frontend Component**: ✅ CREATED
**Documentation**: ✅ COMPLETE

---

## 🎉 Ready to Use!

The Comments System is fully implemented and ready for integration into your blog platform.

**Created by**: Venu
**Version**: 1.0.0
**Date**: November 2025

---

**Enjoy the new comments feature! 💬**

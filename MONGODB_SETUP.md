# MongoDB Integration Setup Guide

## Changes Made

### 1. **New Dependencies Added**
- `mongoose` - MongoDB ODM for Node.js

### 2. **New Files Created**

#### Models
- `models/User.js` - User schema with password hashing
- `models/Post.js` - Post schema with author reference

#### Configuration
- `config/db.js` - MongoDB connection setup

#### Updated Routes
- `routes/auth.js` - Updated to use MongoDB User model
- `routes/posts.js` - Updated to use MongoDB Post model

### 3. **Environment Variables Updated**
```
MONGODB_URI=mongodb://localhost:27017/techblog
NODE_ENV=development
```

## Installation Steps

### Step 1: Install MongoDB
**Windows:**
- Download from: https://www.mongodb.com/try/download/community
- Run the installer and follow the setup wizard
- MongoDB will be installed as a service

**Or use MongoDB Atlas (Cloud):**
- Go to https://www.mongodb.com/cloud/atlas
- Create a free account
- Create a cluster
- Get connection string and update `.env`:
  ```
  MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/techblog
  ```

### Step 2: Install Node Dependencies
```bash
npm install
```

### Step 3: Start MongoDB Service
**Windows (if installed locally):**
```bash
# MongoDB should start automatically as a service
# Or manually start it:
mongod
```

### Step 4: Start the Application
```bash
npm start
```

## Features

### User Model
- Username (unique, required)
- Email (unique, required)
- Password (hashed with bcrypt)
- Created date

### Post Model
- Title (required)
- Content (required)
- Author name
- Author ID (reference to User)
- Created/Updated dates

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Posts
- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get post by ID
- `POST /api/posts` - Create post (requires auth)
- `DELETE /api/posts/:id` - Delete post (requires auth)

## Testing

1. Register a new user at `/register.html`
2. Login at `/login.html`
3. Create posts at `/post.html`
4. View all posts at `/index.html`
5. View your posts at `/dashboard.html`

## Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB service is running
- Check MONGODB_URI in .env file
- Verify MongoDB is listening on port 27017

**Authentication Error:**
- Clear browser localStorage
- Re-login with valid credentials
- Check JWT_SECRET in .env

**Post Creation Error:**
- Ensure you're logged in
- Check that title and content are provided
- Verify MongoDB is connected

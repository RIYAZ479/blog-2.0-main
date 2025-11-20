# Quick Start Guide - TechBlog Platform

## Prerequisites
- Node.js installed
- MongoDB installed or MongoDB Atlas account
- Git (optional)

## Step 1: Setup MongoDB

### Option A: Local MongoDB
```bash
# Windows - MongoDB should start as a service automatically
# Or manually start:
mongod
```

### Option B: MongoDB Atlas (Cloud)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string
5. Update `.env` with connection string

## Step 2: Install Backend Dependencies

```bash
# In root directory
npm install
```

## Step 3: Configure Environment

Create/Update `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/techblog
JWT_SECRET=techblog_super_secret_key_2024_production_ready
PORT=3000
NODE_ENV=development
```

## Step 4: Install Frontend Dependencies

```bash
cd client
npm install
cd ..
```

## Step 5: Start Backend Server

```bash
npm start
```

Expected output:
```
MongoDB connected successfully
Server is running on http://localhost:3000
```

## Step 6: Start Frontend (New Terminal)

```bash
cd client
npm start
```

Expected output:
```
Compiled successfully!
You can now view techblog-client in the browser.
Local: http://localhost:3001
```

## Step 7: Access Application

Open browser and go to: **http://localhost:3001**

## Step 8: Test Features

1. **Register** - Create new account
2. **Login** - Login with credentials
3. **Create Post** - Write and publish a post
4. **View Posts** - See all posts on homepage
5. **Dashboard** - View your posts
6. **Delete Post** - Remove your posts

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Start MongoDB service or check connection string

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3000
```
**Solution:** Change PORT in .env or kill process using port

### CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:** Backend CORS is configured, check API URL in frontend

### Module Not Found
```
Cannot find module 'mongoose'
```
**Solution:** Run `npm install` in root directory

### React App Won't Start
```
npm ERR! code ENOENT
```
**Solution:** Run `npm install` in client directory

## File Structure

```
techblog-platform/
├── server.js              # Backend entry point
├── config/db.js           # MongoDB connection
├── models/                # Database schemas
├── routes/                # API endpoints
├── middleware/            # Auth middleware
├── client/                # React frontend
│   ├── src/
│   │   ├── App.js
│   │   ├── pages/
│   │   ├── components/
│   │   └── api/
│   └── package.json
├── .env                   # Environment variables
└── package.json
```

## API Endpoints

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create post (auth required)
- `DELETE /api/posts/:id` - Delete post (auth required)

## Default Credentials (for testing)

After registration, use your credentials to login.

## Features

✅ User authentication with JWT
✅ Create and publish blog posts
✅ View all posts
✅ Personal dashboard
✅ Delete own posts
✅ Modern UI with animations
✅ Responsive design
✅ MongoDB database

## Support

For issues:
1. Check error messages in console
2. Verify MongoDB is running
3. Check .env configuration
4. Ensure ports 3000 and 3001 are available
5. Clear browser cache and localStorage

## Next Steps

- Customize styling in CSS files
- Add more features (comments, likes, etc.)
- Deploy to production
- Add email verification
- Implement post editing
- Add search functionality

Enjoy using TechBlog Platform! 🚀

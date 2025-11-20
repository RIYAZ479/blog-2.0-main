# Complete Installation & Setup Guide

## 🎯 Overview

TechBlog Platform is a full-stack blog application with:
- **Backend:** Node.js + Express + MongoDB
- **Frontend:** React 18 with React Router
- **Authentication:** JWT-based
- **Database:** MongoDB with Mongoose

## 📋 Prerequisites

Before starting, ensure you have:
- Node.js v14+ installed
- npm or yarn package manager
- MongoDB (local or MongoDB Atlas account)
- Git (optional)

## 🚀 Step-by-Step Installation

### Step 1: Clone/Download Project

```bash
# If using git
git clone <repository-url>
cd techblog-platform

# Or extract downloaded zip file
```

### Step 2: Setup MongoDB

#### Option A: Local MongoDB (Windows)

1. Download MongoDB Community Edition from https://www.mongodb.com/try/download/community
2. Run the installer and follow the setup wizard
3. MongoDB will be installed as a Windows service
4. Verify installation:
   ```bash
   mongod --version
   ```

#### Option B: MongoDB Atlas (Cloud - Recommended)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new project
4. Create a cluster (free tier available)
5. Get connection string
6. Update `.env` file with connection string

### Step 3: Backend Setup

```bash
# Install backend dependencies
npm install

# Create .env file in root directory
# Add the following:
```

Create `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/techblog
JWT_SECRET=techblog_super_secret_key_2024_production_ready
PORT=3000
NODE_ENV=development
```

**For MongoDB Atlas:**
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/techblog
JWT_SECRET=techblog_super_secret_key_2024_production_ready
PORT=3000
NODE_ENV=development
```

### Step 4: Frontend Setup

```bash
# Navigate to client directory
cd client

# Install React dependencies
npm install

# Create .env file (optional, uses default API URL)
# echo "REACT_APP_API_URL=http://localhost:3000/api" > .env

# Return to root directory
cd ..
```

### Step 5: Start MongoDB Service

#### Windows
```bash
# MongoDB should start automatically as a service
# Or manually start:
mongod

# In another terminal, verify connection:
mongo
```

#### macOS/Linux
```bash
# Start MongoDB
brew services start mongodb-community

# Or manually
mongod
```

### Step 6: Start Backend Server

```bash
# In root directory
npm start

# Expected output:
# MongoDB connected successfully
# Server is running on http://localhost:3000
```

### Step 7: Start Frontend (New Terminal)

```bash
# Navigate to client directory
cd client

# Start React development server
npm start

# Expected output:
# Compiled successfully!
# You can now view techblog-client in the browser.
# Local: http://localhost:3001
```

### Step 8: Access Application

Open your browser and navigate to:
```
http://localhost:3001
```

## ✅ Verification Checklist

- [ ] MongoDB is running
- [ ] Backend server started (http://localhost:3000)
- [ ] Frontend server started (http://localhost:3001)
- [ ] Browser shows TechBlog homepage
- [ ] No console errors

## 🧪 Testing the Application

### 1. Register New User
- Click "Register" button
- Fill in username, email, password
- Click "Register"
- Should redirect to dashboard

### 2. Create a Post
- Click "Create Post" in navbar
- Enter title and content
- Click "Publish Post"
- Should redirect to dashboard

### 3. View Posts
- Click "Home" to see all posts
- Your post should appear in the list

### 4. Dashboard
- Click "Dashboard" to see your posts
- Should show post count and your posts

### 5. Delete Post
- In dashboard, click "Delete" on a post
- Confirm deletion
- Post should be removed

### 6. Logout
- Click "Logout" button
- Should redirect to home
- Navigation should show Login/Register

## 🔧 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:**
- Ensure MongoDB service is running
- Check MONGODB_URI in .env
- Verify MongoDB is on port 27017

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3000
```
**Solution:**
- Change PORT in .env file
- Or kill process using the port:
  ```bash
  # Windows
  netstat -ano | findstr :3000
  taskkill /PID <PID> /F
  
  # macOS/Linux
  lsof -i :3000
  kill -9 <PID>
  ```

### CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:**
- Backend CORS is configured
- Check API URL in frontend
- Ensure backend is running

### Module Not Found
```
Cannot find module 'mongoose'
```
**Solution:**
```bash
# In root directory
npm install

# In client directory
cd client
npm install
```

### React App Won't Start
```
npm ERR! code ENOENT
```
**Solution:**
```bash
# Clear cache and reinstall
cd client
rm -rf node_modules package-lock.json
npm install
npm start
```

### Token Expired
```
Invalid token error
```
**Solution:**
- Clear browser localStorage
- Re-login to get new token
- Tokens expire after 7 days

## 📁 Project Structure

```
techblog-platform/
├── server.js                 # Express server entry point
├── config/
│   └── db.js                # MongoDB connection
├── models/
│   ├── User.js              # User schema
│   └── Post.js              # Post schema
├── routes/
│   ├── auth.js              # Authentication routes
│   └── posts.js             # Post routes
├── middleware/
│   └── authMiddleware.js    # JWT verification
├── client/                  # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js
│   │   ├── index.js
│   │   ├── api/
│   │   │   └── axios.js
│   │   ├── components/
│   │   │   └── Navbar.js
│   │   └── pages/
│   │       ├── Home.js
│   │       ├── Login.js
│   │       ├── Register.js
│   │       ├── Dashboard.js
│   │       └── CreatePost.js
│   └── package.json
├── .env                     # Environment variables
├── package.json             # Backend dependencies
└── Documentation files
```

## 🔐 Environment Variables

### Backend (.env)
```
# MongoDB connection string
MONGODB_URI=mongodb://localhost:27017/techblog

# JWT secret key (change in production)
JWT_SECRET=your_secret_key_here

# Server port
PORT=3000

# Environment
NODE_ENV=development
```

### Frontend (client/.env - Optional)
```
# API base URL
REACT_APP_API_URL=http://localhost:3000/api
```

## 📚 API Endpoints

### Authentication
```
POST /api/auth/register
POST /api/auth/login
```

### Posts
```
GET /api/posts
GET /api/posts/:id
POST /api/posts (requires auth)
DELETE /api/posts/:id (requires auth)
```

## 🎨 Features

✅ User registration and login
✅ JWT-based authentication
✅ Create and publish posts
✅ View all posts
✅ Personal dashboard
✅ Delete own posts
✅ Modern UI with animations
✅ Responsive design
✅ MongoDB database
✅ Protected routes

## 📖 Documentation

- **QUICK_START.md** - Fast setup guide
- **REACT_SETUP.md** - Detailed React setup
- **MONGODB_SETUP.md** - MongoDB configuration
- **PROJECT_SUMMARY.md** - Project overview

## 🚀 Deployment

### Backend Deployment (Heroku/Railway)
1. Push code to Git repository
2. Connect to deployment platform
3. Set environment variables
4. Deploy

### Frontend Deployment (Vercel/Netlify)
1. Build: `npm run build`
2. Deploy build folder
3. Set API URL environment variable

## 💡 Tips

- Keep `.env` file secure, never commit to Git
- Use strong JWT_SECRET in production
- Enable MongoDB authentication in production
- Use HTTPS in production
- Implement rate limiting for APIs
- Add input validation on frontend and backend

## ❓ FAQ

**Q: Can I use MongoDB Atlas instead of local MongoDB?**
A: Yes, update MONGODB_URI in .env with your Atlas connection string.

**Q: How do I change the port?**
A: Update PORT in .env file.

**Q: How long are JWT tokens valid?**
A: 7 days by default. Change in routes/auth.js if needed.

**Q: Can I run both servers on the same port?**
A: No, use different ports. Frontend will auto-use next available port.

**Q: How do I reset the database?**
A: Delete all collections in MongoDB or create new database.

## 🆘 Getting Help

1. Check error messages in console
2. Review documentation files
3. Verify all prerequisites are installed
4. Check environment variables
5. Ensure MongoDB is running
6. Clear browser cache and localStorage

## ✨ Next Steps

After successful installation:
1. Explore the application
2. Create test posts
3. Customize styling
4. Add more features
5. Deploy to production

---

**Happy Blogging! 🎉**

For more information, see PROJECT_SUMMARY.md

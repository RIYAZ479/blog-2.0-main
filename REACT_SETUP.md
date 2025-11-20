# React Frontend + MongoDB Backend Setup Guide

## Project Structure

```
techblog-platform/
├── server.js                 # Express server
├── config/
│   └── db.js                # MongoDB connection
├── models/
│   ├── User.js              # User schema
│   └── Post.js              # Post schema
├── routes/
│   ├── auth.js              # Auth endpoints
│   └── posts.js             # Post endpoints
├── middleware/
│   └── authMiddleware.js    # JWT verification
├── client/                  # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js
│   │   ├── index.js
│   │   ├── api/
│   │   │   └── axios.js     # API client
│   │   ├── components/
│   │   │   └── Navbar.js
│   │   └── pages/
│   │       ├── Home.js
│   │       ├── Login.js
│   │       ├── Register.js
│   │       ├── Dashboard.js
│   │       └── CreatePost.js
│   └── package.json
├── .env
└── package.json
```

## Installation & Setup

### 1. Install MongoDB
- Download: https://www.mongodb.com/try/download/community
- Or use MongoDB Atlas: https://www.mongodb.com/cloud/atlas

### 2. Backend Setup
```bash
# Install backend dependencies
npm install

# Update .env file with MongoDB URI
MONGODB_URI=mongodb://localhost:27017/techblog
JWT_SECRET=your_secret_key
PORT=3000
```

### 3. Frontend Setup
```bash
# Navigate to client folder
cd client

# Install React dependencies
npm install

# Create .env file
echo "REACT_APP_API_URL=http://localhost:3000/api" > .env
```

### 4. Start the Application

**Terminal 1 - Backend:**
```bash
npm start
# Server runs on http://localhost:3000
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
# React app runs on http://localhost:3000 (will use port 3001 if 3000 is taken)
```

## Features

### Authentication
- User registration with validation
- Secure login with JWT tokens
- Token stored in localStorage
- Protected routes

### Blog Posts
- Create new posts
- View all posts
- View user's posts in dashboard
- Delete own posts
- Author information displayed

### UI/UX
- Modern glassmorphism design
- Responsive layout
- Smooth animations
- Dark theme with cyan/purple accents
- Real-time updates

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Posts
- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get post by ID
- `POST /api/posts` - Create post (requires auth)
- `DELETE /api/posts/:id` - Delete post (requires auth)

## Frontend Components

### App.js
- Main routing component
- Authentication state management
- Protected routes

### Navbar.js
- Navigation links
- Login/Logout buttons
- Responsive design

### Home.js
- Display all blog posts
- Post cards with preview

### Login.js & Register.js
- Authentication forms
- Error handling
- Form validation

### Dashboard.js
- User's posts
- Post statistics
- Delete functionality

### CreatePost.js
- Post creation form
- Title and content input
- Form submission

## API Client (axios.js)

- Centralized API configuration
- Automatic token injection in headers
- Base URL configuration
- Error handling

## Styling

- Modern CSS with glassmorphism
- Backdrop blur effects
- Gradient text and backgrounds
- Smooth transitions and animations
- Responsive grid layouts

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/techblog
JWT_SECRET=your_secret_key_here
PORT=3000
NODE_ENV=development
```

### Frontend (client/.env)
```
REACT_APP_API_URL=http://localhost:3000/api
```

## Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB service is running
- Check MONGODB_URI in .env
- Verify MongoDB is on port 27017

**CORS Error:**
- Backend CORS is configured for all origins
- Check API URL in frontend .env

**Port Already in Use:**
- Backend: Change PORT in .env
- Frontend: React will automatically use next available port

**Token Expiration:**
- Tokens expire after 7 days
- User needs to re-login after expiration

## Next Steps

1. Start MongoDB service
2. Install dependencies (backend and frontend)
3. Start backend server
4. Start React development server
5. Open http://localhost:3001 (or 3000 if available)
6. Register and create your first post!

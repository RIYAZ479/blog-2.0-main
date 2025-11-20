# 🚀 TechBlog Platform

A modern full-stack blog application built with React, Node.js, Express, and MongoDB.

## ✨ Features

- 👤 **User Authentication** - Secure registration and login with JWT
- 📝 **Blog Posts** - Create, read, and delete blog posts
- 🎨 **Modern UI** - Beautiful glassmorphism design with animations
- 📱 **Responsive** - Works seamlessly on desktop and mobile
- 🔐 **Secure** - Password hashing and token-based authentication
- ⚡ **Fast** - Optimized React components and MongoDB queries

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcrypt** - Password hashing

### Frontend
- **React 18** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Modern CSS** - Styling with animations

## 📋 Quick Start

### Prerequisites
- Node.js v14+
- MongoDB (local or Atlas)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd techblog-platform
```

2. **Install backend dependencies**
```bash
npm install
```

3. **Configure environment**
Create `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/techblog
JWT_SECRET=your_secret_key_here
PORT=3000
NODE_ENV=development
```

4. **Install frontend dependencies**
```bash
cd client
npm install
cd ..
```

5. **Start MongoDB**
```bash
mongod
```

6. **Start backend server**
```bash
npm start
# Server runs on http://localhost:3000
```

7. **Start frontend (new terminal)**
```bash
cd client
npm start
# App runs on http://localhost:3001
```

8. **Open in browser**
```
http://localhost:3001
```

## 📚 Documentation

- **[QUICK_START.md](./QUICK_START.md)** - Fast setup guide
- **[INSTALLATION_GUIDE.md](./INSTALLATION_GUIDE.md)** - Detailed installation
- **[REACT_SETUP.md](./REACT_SETUP.md)** - React configuration
- **[MONGODB_SETUP.md](./MONGODB_SETUP.md)** - Database setup
- **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Project overview
- **[COMPLETION_SUMMARY.md](./COMPLETION_SUMMARY.md)** - What was built

## 🎯 Features

### Authentication
- User registration with validation
- Secure login with JWT tokens
- Password hashing with bcrypt
- Protected routes
- Token-based authorization

### Blog Management
- Create new posts
- View all posts
- Personal dashboard
- Delete own posts
- Author information

### User Interface
- Modern glassmorphism design
- Smooth animations
- Responsive layout
- Dark theme with neon accents
- Real-time updates

## 📁 Project Structure

```
techblog-platform/
├── server.js                 # Express server
├── config/db.js              # MongoDB connection
├── models/                   # Database schemas
├── routes/                   # API endpoints
├── middleware/               # Authentication
├── client/                   # React frontend
│   ├── src/
│   │   ├── pages/           # Page components
│   │   ├── components/      # Reusable components
│   │   └── api/             # API client
│   └── package.json
├── .env                      # Environment variables
└── package.json
```

## 🔌 API Endpoints

### Authentication
```
POST /api/auth/register      - Register new user
POST /api/auth/login         - Login user
```

### Posts
```
GET /api/posts               - Get all posts
GET /api/posts/:id           - Get post by ID
POST /api/posts              - Create post (auth required)
DELETE /api/posts/:id        - Delete post (auth required)
```

## 🎨 Design

- **Color Scheme**: Cyan (#00d4ff), Purple (#7c3aed), Pink (#ff006e)
- **Effects**: Glassmorphism, gradients, smooth transitions
- **Typography**: Inter font family
- **Icons**: Font Awesome

## 🔐 Security

- ✅ Password hashing with bcrypt
- ✅ JWT token authentication
- ✅ Protected API routes
- ✅ Authorization checks
- ✅ CORS configuration
- ✅ Environment variable protection

## 🚀 Deployment

### Backend (Heroku/Railway)
1. Push to Git repository
2. Connect to deployment platform
3. Set environment variables
4. Deploy

### Frontend (Vercel/Netlify)
1. Build: `npm run build`
2. Deploy build folder
3. Set API URL

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB service is running
- Check MONGODB_URI in .env
- Verify MongoDB is on port 27017

### Port Already in Use
- Change PORT in .env
- Or kill process using the port

### CORS Error
- Check API URL in frontend
- Ensure backend is running

### Module Not Found
- Run `npm install` in root and client directories

## 📖 Usage

1. **Register** - Create new account
2. **Login** - Sign in with credentials
3. **Create Post** - Write and publish content
4. **View Posts** - See all posts on homepage
5. **Dashboard** - Manage your posts
6. **Delete** - Remove your posts
7. **Logout** - Sign out

## 🎓 Learning Resources

This project demonstrates:
- Full-stack web development
- React component architecture
- Express.js API design
- MongoDB database design
- JWT authentication
- RESTful API principles
- Modern CSS techniques

## 📝 License

MIT License - Feel free to use and modify

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 📞 Support

For issues or questions:
1. Check documentation files
2. Review error messages
3. Check browser console
4. Verify configuration

## 🎉 Getting Started

Ready to get started? Follow these steps:

1. Install prerequisites (Node.js, MongoDB)
2. Clone the repository
3. Follow the [QUICK_START.md](./QUICK_START.md) guide
4. Start building!

## 🌟 Features Coming Soon

- [ ] Post editing
- [ ] Comments
- [ ] Like/favorite posts
- [ ] User profiles
- [ ] Search functionality
- [ ] Post categories
- [ ] Email notifications
- [ ] Social sharing

## 📊 Project Stats

- **Backend Files**: 10+
- **Frontend Components**: 6+
- **Documentation Pages**: 6
- **Total Lines of Code**: 2000+
- **API Endpoints**: 6
- **Database Collections**: 2

## ✅ Checklist

- ✅ Full-stack application
- ✅ User authentication
- ✅ Blog management
- ✅ Modern UI
- ✅ MongoDB integration
- ✅ API documentation
- ✅ Error handling
- ✅ Responsive design
- ✅ Production ready

---

**Version**: 1.0.0  
**Status**: ✅ Production Ready  
**Last Updated**: November 2025

**Happy Blogging! 🚀**

For detailed setup instructions, see [INSTALLATION_GUIDE.md](./INSTALLATION_GUIDE.md)

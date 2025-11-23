require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

// Ensure JWT_SECRET is set
if (!process.env.JWT_SECRET) {
  process.env.JWT_SECRET = 'techblog_super_secret_key_2024_production_ready';
  console.warn('JWT_SECRET not found in .env, using default value');
}

const authRoutes = require('./routes/auth');
const postsRoutes = require('./routes/posts');
const userEmailRoutes = require('./routes/userEmail');
const userNeedsRoutes = require('./routes/userNeeds');
const creditsRoutes = require('./routes/credits');
const commentsRoutes = require('./routes/comments');

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

console.log("MongoDB URI is: ", process.env.MONGO_URI);

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/auth', authRoutes);
app.use('/api/posts', postsRoutes);
app.use('/api/email', userEmailRoutes);
app.use('/api/needs', userNeedsRoutes);
app.use('/api/credits', creditsRoutes);
app.use('/api/comments', commentsRoutes);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

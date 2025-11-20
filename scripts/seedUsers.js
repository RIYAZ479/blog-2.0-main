require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Post = require('../models/Post');

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/techblog', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Post.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create sample users
    const users = [
      {
        username: 'demo_user',
        email: 'demo@techblog.com',
        password: 'password123'
      },
      {
        username: 'tech_writer',
        email: 'writer@techblog.com',
        password: 'password123'
      },
      {
        username: 'code_ninja',
        email: 'ninja@techblog.com',
        password: 'password123'
      },
      {
        username: 'venu_user',
        email: 'venu1234@gmail.com',
        password: 'password123'
      }
    ];

    const createdUsers = await User.insertMany(users);
    console.log('✅ Created sample users:');
    createdUsers.forEach(user => {
      console.log(`   - ${user.username} (${user.email})`);
    });

    // Create sample posts
    const posts = [
      {
        title: 'Getting Started with React',
        content: 'React is a powerful JavaScript library for building user interfaces. In this guide, we will explore the basics of React and how to get started with your first project.',
        author: createdUsers[0].username,
        authorId: createdUsers[0]._id,
        likes: [],
        comments: [],
        shares: 0
      },
      {
        title: 'MongoDB Best Practices',
        content: 'MongoDB is a popular NoSQL database. Learn the best practices for designing schemas, indexing, and optimizing queries for better performance.',
        author: createdUsers[1].username,
        authorId: createdUsers[1]._id,
        likes: [],
        comments: [],
        shares: 0
      },
      {
        title: 'Full-Stack Development Guide',
        content: 'Building a full-stack application requires knowledge of both frontend and backend technologies. This guide covers everything you need to know.',
        author: createdUsers[0].username,
        authorId: createdUsers[0]._id,
        likes: [],
        comments: [],
        shares: 0
      },
      {
        title: 'JavaScript Tips and Tricks',
        content: 'Discover useful JavaScript tips and tricks that will help you write better code and improve your productivity as a developer.',
        author: createdUsers[2].username,
        authorId: createdUsers[2]._id,
        likes: [],
        comments: [],
        shares: 0
      }
    ];

    const createdPosts = await Post.insertMany(posts);
    console.log('✅ Created sample posts:');
    createdPosts.forEach(post => {
      console.log(`   - "${post.title}" by ${post.author}`);
    });

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📝 You can now login with:');
    console.log('   Email: demo@techblog.com');
    console.log('   Password: password123');
    console.log('\n   OR');
    console.log('   Email: venu1234@gmail.com');
    console.log('   Password: password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

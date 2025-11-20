require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('../models/User');
const Post = require('../models/Post');

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/techblog', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Post.deleteMany({});
    console.log('Cleared existing data');

    // Create sample users
    const users = await User.create([
      {
        username: 'tech_writer',
        email: 'writer@techblog.com',
        password: 'password123'
      },
      {
        username: 'dev_guru',
        email: 'guru@techblog.com',
        password: 'password123'
      },
      {
        username: 'design_master',
        email: 'master@techblog.com',
        password: 'password123'
      },
      {
        username: 'code_ninja',
        email: 'ninja@techblog.com',
        password: 'password123'
      }
    ]);

    console.log(`Created ${users.length} sample users`);

    // Create sample posts
    const posts = await Post.create([
      {
        title: 'Getting Started with React Hooks',
        content: 'React Hooks have revolutionized the way we write React components. In this comprehensive guide, we\'ll explore useState, useEffect, useContext, and custom hooks. Learn how to manage state and side effects in functional components with ease. Hooks make your code more reusable and easier to understand. Discover best practices and common patterns used by professional React developers.',
        author: users[0].username,
        authorId: users[0]._id
      },
      {
        title: 'MongoDB Best Practices for Production',
        content: 'MongoDB is a powerful NoSQL database, but using it correctly is crucial for production applications. This guide covers indexing strategies, query optimization, data modeling, and replication. Learn how to design schemas that scale, implement proper error handling, and monitor your database performance. We\'ll also discuss backup strategies and disaster recovery planning.',
        author: users[1].username,
        authorId: users[1]._id
      },
      {
        title: 'Building Scalable Node.js Applications',
        content: 'Node.js is perfect for building scalable server-side applications. In this article, we explore clustering, load balancing, and horizontal scaling. Learn about async/await patterns, error handling, and memory management. Discover how to use PM2 for process management and implement proper logging strategies. We\'ll also cover security best practices and performance optimization techniques.',
        author: users[0].username,
        authorId: users[0]._id
      },
      {
        title: 'CSS Grid vs Flexbox: When to Use Each',
        content: 'CSS Grid and Flexbox are both powerful layout tools, but they serve different purposes. This guide explains when to use Grid for complex layouts and when Flexbox is more appropriate. Learn about alignment, spacing, and responsive design with both systems. We\'ll explore real-world examples and best practices for combining both techniques in modern web design.',
        author: users[2].username,
        authorId: users[2]._id
      },
      {
        title: 'JavaScript Async/Await Mastery',
        content: 'Async/await is the modern way to handle asynchronous operations in JavaScript. This comprehensive guide covers promises, async functions, error handling with try/catch, and advanced patterns. Learn how to avoid callback hell and write cleaner, more readable code. We\'ll explore real-world examples including API calls, database operations, and parallel execution.',
        author: users[3].username,
        authorId: users[3]._id
      },
      {
        title: 'Web Security Essentials Every Developer Should Know',
        content: 'Security is not optional in web development. This guide covers HTTPS, CORS, CSRF protection, SQL injection prevention, and XSS mitigation. Learn about authentication mechanisms, password hashing, and secure session management. We\'ll discuss OAuth, JWT tokens, and best practices for handling sensitive data. Implement these security measures to protect your users and applications.',
        author: users[1].username,
        authorId: users[1]._id
      },
      {
        title: 'Docker for Developers: A Practical Guide',
        content: 'Docker containers have become essential for modern development workflows. This guide covers containerization, Docker images, and container orchestration. Learn how to write Dockerfiles, manage volumes, and network containers. We\'ll explore Docker Compose for multi-container applications and best practices for production deployments. Streamline your development and deployment processes with Docker.',
        author: users[2].username,
        authorId: users[2]._id
      },
      {
        title: 'RESTful API Design Best Practices',
        content: 'Designing a good REST API is crucial for building scalable applications. This article covers HTTP methods, status codes, versioning, and pagination. Learn about authentication, rate limiting, and error handling. We\'ll explore HATEOAS, caching strategies, and documentation best practices. Build APIs that are intuitive, maintainable, and easy for developers to use.',
        author: users[3].username,
        authorId: users[3]._id
      },
      {
        title: 'Introduction to Machine Learning for Web Developers',
        content: 'Machine learning is becoming increasingly important in web applications. This beginner-friendly guide introduces ML concepts and popular libraries like TensorFlow.js. Learn how to build recommendation systems, sentiment analysis, and image recognition features. We\'ll explore pre-trained models and how to integrate ML into your web applications without deep expertise.',
        author: users[0].username,
        authorId: users[0]._id
      },
      {
        title: 'Performance Optimization: From Slow to Lightning Fast',
        content: 'Website performance directly impacts user experience and SEO rankings. This comprehensive guide covers lazy loading, code splitting, image optimization, and caching strategies. Learn about Core Web Vitals and how to measure performance. We\'ll explore tools like Lighthouse and WebPageTest. Implement these optimizations to make your applications blazingly fast.',
        author: users[1].username,
        authorId: users[1]._id
      }
    ]);

    console.log(`Created ${posts.length} sample posts`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\nSample Users:');
    users.forEach(user => {
      console.log(`  - ${user.username} (${user.email}) - Password: password123`);
    });

    console.log('\nSample Posts:');
    posts.forEach((post, index) => {
      console.log(`  ${index + 1}. "${post.title}" by ${post.author}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();

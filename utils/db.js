const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../data/db.json');

const readDB = () => {
  try {
    const data = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading database:', error);
    return { users: [], posts: [] };
  }
};

const writeDB = (data) => {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing to database:', error);
    return false;
  }
};

const getUsers = () => {
  const db = readDB();
  return db.users || [];
};

const addUser = (user) => {
  const db = readDB();
  db.users.push(user);
  return writeDB(db);
};

const findUserByEmail = (email) => {
  const users = getUsers();
  return users.find(user => user.email === email);
};

const findUserById = (id) => {
  const users = getUsers();
  return users.find(user => user.id === id);
};

const getPosts = () => {
  const db = readDB();
  return db.posts || [];
};

const addPost = (post) => {
  const db = readDB();
  db.posts.push(post);
  return writeDB(db);
};

const getPostById = (id) => {
  const posts = getPosts();
  return posts.find(post => post.id === id);
};

module.exports = {
  readDB,
  writeDB,
  getUsers,
  addUser,
  findUserByEmail,
  findUserById,
  getPosts,
  addPost,
  getPostById
};

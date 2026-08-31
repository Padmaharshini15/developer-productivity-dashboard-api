const { v4: uuidv4 } = require('uuid');
const store = require('../data/store');
const { sendSuccess, sendError } = require('../utils/response');

const createUser = (req, res) => {
  const { name, email, role } = req.body;
  
  const newUser = {
    id: uuidv4(),
    name,
    email,
    role,
    createdAt: new Date().toISOString()
  };
  
  store.users.push(newUser);
  
  return sendSuccess(res, 201, 'User created successfully', newUser);
};

const getUsers = (req, res) => {
  return sendSuccess(res, 200, 'Users retrieved successfully', store.users, store.users.length);
};

const getUserById = (req, res) => {
  const user = store.users.find(u => u.id === req.params.id);
  
  if (!user) {
    return sendError(res, 404, 'User not found');
  }
  
  return sendSuccess(res, 200, 'User retrieved successfully', user);
};

const updateUser = (req, res) => {
  const userIndex = store.users.findIndex(u => u.id === req.params.id);
  
  if (userIndex === -1) {
    return sendError(res, 404, 'User not found');
  }
  
  const { name, email, role } = req.body;
  const user = store.users[userIndex];
  
  const updatedUser = {
    ...user,
    name: name !== undefined ? name : user.name,
    email: email !== undefined ? email : user.email,
    role: role !== undefined ? role : user.role
  };
  
  store.users[userIndex] = updatedUser;
  
  return sendSuccess(res, 200, 'User updated successfully', updatedUser);
};

const deleteUser = (req, res) => {
  const userIndex = store.users.findIndex(u => u.id === req.params.id);
  
  if (userIndex === -1) {
    return sendError(res, 404, 'User not found');
  }
  
  store.users.splice(userIndex, 1);
  
  return res.status(204).send();
};

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser
};

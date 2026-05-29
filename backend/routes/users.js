const users = require('express').Router();
const {
  getUsers,
  getUser,
  getCurrentUser,
  updateUser,
  updateAvatar,
} = require('../controllers/users');
const {
  validateUserId,
  validateProfile,
  validateAvatar,
} = require('../middlewares/validation');

users.get('/', getUsers);
users.get('/me', getCurrentUser);
users.get('/:id', validateUserId, getUser);
users.patch('/me', validateProfile, updateUser);
users.patch('/me/avatar', validateAvatar, updateAvatar);

module.exports = users;

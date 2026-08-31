const express = require('express');
const { 
  createUser, 
  getUsers, 
  getUserById, 
  updateUser, 
  deleteUser 
} = require('../controllers/userController');
const { userCreationRules, userUpdateRules } = require('../validators/userValidator');
const { validateRequest } = require('../middleware/validationMiddleware');

const router = express.Router();

router.post('/', userCreationRules, validateRequest, (req, res, next) => {
  try {
    const store = require('../data/store');
    const userExists = store.users.find(u => u.email === req.body.email);
    if (userExists) {
      return require('../utils/response').sendError(res, 409, 'Email already exists');
    }
    createUser(req, res);
  } catch (err) {
    next(err);
  }
});
router.get('/', getUsers);
router.get('/:id', getUserById);
router.put('/:id', userUpdateRules, validateRequest, (req, res, next) => {
  try {
    const store = require('../data/store');
    const userExists = store.users.find(u => u.email === req.body.email && u.id !== req.params.id);
    if (userExists) {
      return require('../utils/response').sendError(res, 409, 'Email already exists');
    }
    updateUser(req, res);
  } catch (err) {
    next(err);
  }
});
router.delete('/:id', deleteUser);

module.exports = router;

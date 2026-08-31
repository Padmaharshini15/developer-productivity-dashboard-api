const { body } = require('express-validator');
const store = require('../data/store');

const userCreationRules = [
  body('name')
    .notEmpty()
    .withMessage('Name is required')
    .isString()
    .withMessage('Name must be a valid string'),
  body('email')
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Email must be valid'),
  body('role')
    .notEmpty()
    .withMessage('Role is required')
    .isIn(['admin', 'developer', 'manager'])
    .withMessage('Role must be one of admin, developer, manager')
];

const userUpdateRules = [
  body('name')
    .optional()
    .isString()
    .withMessage('Name must be a valid string'),
  body('email')
    .optional()
    .isEmail()
    .withMessage('Email must be valid'),
  body('role')
    .optional()
    .isIn(['admin', 'developer', 'manager'])
    .withMessage('Role must be one of admin, developer, manager')
];

module.exports = {
  userCreationRules,
  userUpdateRules
};

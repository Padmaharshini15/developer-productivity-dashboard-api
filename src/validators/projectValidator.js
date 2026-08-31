const { body } = require('express-validator');

const projectCreationRules = [
  body('name')
    .notEmpty()
    .withMessage('Name is required')
    .isString()
    .withMessage('Name must be a valid string'),
  body('description')
    .notEmpty()
    .withMessage('Description is required')
    .isString()
    .withMessage('Description must be a valid string'),
  body('ownerId')
    .notEmpty()
    .withMessage('Owner ID is required')
    .isString()
    .withMessage('Owner ID must be a valid string'),
  body('status')
    .optional()
    .isIn(['planning', 'active', 'completed'])
    .withMessage('Status must be planning, active, or completed'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high'])
    .withMessage('Priority must be low, medium, or high'),
  body('progress')
    .optional()
    .isInt({ min: 0, max: 100 })
    .withMessage('Progress must be between 0 and 100'),
  body('dueDate')
    .optional()
    .isISO8601()
    .withMessage('Due date must be a valid date')
];

module.exports = {
  projectCreationRules
};

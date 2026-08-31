const { body } = require('express-validator');

const taskCreationRules = [
  body('title')
    .notEmpty()
    .withMessage('Title is required')
    .isString()
    .withMessage('Title must be a valid string'),
  body('description')
    .notEmpty()
    .withMessage('Description is required')
    .isString()
    .withMessage('Description must be a valid string'),
  body('projectId')
    .notEmpty()
    .withMessage('Project ID is required')
    .isString()
    .withMessage('Project ID must be a valid string'),
  body('assigneeId')
    .notEmpty()
    .withMessage('Assignee ID is required')
    .isString()
    .withMessage('Assignee ID must be a valid string'),
  body('status')
    .optional()
    .isIn(['todo', 'in-progress', 'done'])
    .withMessage('Status must be todo, in-progress, or done'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high'])
    .withMessage('Priority must be low, medium, or high'),
  body('dueDate')
    .optional()
    .isISO8601()
    .withMessage('Due date must be a valid date')
];

const taskUpdateRules = [
  body('title')
    .optional()
    .isString()
    .withMessage('Title must be a valid string'),
  body('description')
    .optional()
    .isString()
    .withMessage('Description must be a valid string'),
  body('projectId')
    .optional()
    .isString()
    .withMessage('Project ID must be a valid string'),
  body('assigneeId')
    .optional()
    .isString()
    .withMessage('Assignee ID must be a valid string'),
  body('status')
    .optional()
    .isIn(['todo', 'in-progress', 'done'])
    .withMessage('Status must be todo, in-progress, or done'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high'])
    .withMessage('Priority must be low, medium, or high'),
  body('dueDate')
    .optional()
    .isISO8601()
    .withMessage('Due date must be a valid date')
];

const taskStatusUpdateRules = [
  body('status')
    .notEmpty()
    .withMessage('Status is required')
    .isIn(['todo', 'in-progress', 'done'])
    .withMessage('Status must be todo, in-progress, or done')
];

module.exports = {
  taskCreationRules,
  taskUpdateRules,
  taskStatusUpdateRules
};

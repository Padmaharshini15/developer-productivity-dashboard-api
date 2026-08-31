const express = require('express');
const { 
  createTask, 
  getTasks, 
  getTaskById, 
  updateTask, 
  deleteTask, 
  updateTaskStatus 
} = require('../controllers/taskController');
const { 
  taskCreationRules, 
  taskUpdateRules, 
  taskStatusUpdateRules 
} = require('../validators/taskValidator');
const { validateRequest } = require('../middleware/validationMiddleware');

const router = express.Router();

router.post('/', taskCreationRules, validateRequest, createTask);
router.get('/', getTasks);
router.get('/:id', getTaskById);
router.put('/:id', taskUpdateRules, validateRequest, updateTask);
router.delete('/:id', deleteTask);
router.patch('/:id/status', taskStatusUpdateRules, validateRequest, updateTaskStatus);

module.exports = router;

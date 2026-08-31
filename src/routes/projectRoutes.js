const express = require('express');
const { 
  createProject, 
  getProjects, 
  getProjectById 
} = require('../controllers/projectController');
const { projectCreationRules } = require('../validators/projectValidator');
const { validateRequest } = require('../middleware/validationMiddleware');

const router = express.Router();

router.post('/', projectCreationRules, validateRequest, createProject);
router.get('/', getProjects);
router.get('/:id', getProjectById);

module.exports = router;

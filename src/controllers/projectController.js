const { v4: uuidv4 } = require('uuid');
const store = require('../data/store');
const { sendSuccess, sendError } = require('../utils/response');

const createProject = (req, res) => {
  const { name, description, ownerId, status, priority, progress, dueDate } = req.body;
  
  const ownerExists = store.users.find(u => u.id === ownerId);
  if (!ownerExists) {
    return sendError(res, 404, 'Owner not found');
  }
  
  const newProject = {
    id: uuidv4(),
    name,
    description,
    ownerId,
    status: status || 'planning',
    priority: priority || 'medium',
    progress: progress !== undefined ? progress : 0,
    dueDate: dueDate || null,
    createdAt: new Date().toISOString()
  };
  
  store.projects.push(newProject);
  
  return sendSuccess(res, 201, 'Project created successfully', newProject);
};

const getProjects = (req, res) => {
  return sendSuccess(res, 200, 'Projects retrieved successfully', store.projects, store.projects.length);
};

const getProjectById = (req, res) => {
  const project = store.projects.find(p => p.id === req.params.id);
  
  if (!project) {
    return sendError(res, 404, 'Project not found');
  }
  
  return sendSuccess(res, 200, 'Project retrieved successfully', project);
};

module.exports = {
  createProject,
  getProjects,
  getProjectById
};

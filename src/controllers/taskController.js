const { v4: uuidv4 } = require('uuid');
const store = require('../data/store');
const { sendSuccess, sendError } = require('../utils/response');

const createTask = (req, res) => {
  const { title, description, projectId, assigneeId, status, priority, dueDate } = req.body;
  
  const projectExists = store.projects.find(p => p.id === projectId);
  if (!projectExists) {
    return sendError(res, 404, 'Project not found');
  }
  
  const assigneeExists = store.users.find(u => u.id === assigneeId);
  if (!assigneeExists) {
    return sendError(res, 404, 'Assignee not found');
  }
  
  const newTask = {
    id: uuidv4(),
    title,
    description,
    projectId,
    assigneeId,
    status: status || 'todo',
    priority: priority || 'medium',
    dueDate: dueDate || null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  store.tasks.push(newTask);
  
  return sendSuccess(res, 201, 'Task created successfully', newTask);
};

const getTasks = (req, res) => {
  return sendSuccess(res, 200, 'Tasks retrieved successfully', store.tasks, store.tasks.length);
};

const getTaskById = (req, res) => {
  const task = store.tasks.find(t => t.id === req.params.id);
  
  if (!task) {
    return sendError(res, 404, 'Task not found');
  }
  
  return sendSuccess(res, 200, 'Task retrieved successfully', task);
};

const updateTask = (req, res) => {
  const taskIndex = store.tasks.findIndex(t => t.id === req.params.id);
  
  if (taskIndex === -1) {
    return sendError(res, 404, 'Task not found');
  }
  
  const { title, description, projectId, assigneeId, status, priority, dueDate } = req.body;
  
  if (projectId) {
    const projectExists = store.projects.find(p => p.id === projectId);
    if (!projectExists) {
      return sendError(res, 404, 'Project not found');
    }
  }
  
  if (assigneeId) {
    const assigneeExists = store.users.find(u => u.id === assigneeId);
    if (!assigneeExists) {
      return sendError(res, 404, 'Assignee not found');
    }
  }
  
  const task = store.tasks[taskIndex];
  
  const updatedTask = {
    ...task,
    title: title !== undefined ? title : task.title,
    description: description !== undefined ? description : task.description,
    projectId: projectId !== undefined ? projectId : task.projectId,
    assigneeId: assigneeId !== undefined ? assigneeId : task.assigneeId,
    status: status !== undefined ? status : task.status,
    priority: priority !== undefined ? priority : task.priority,
    dueDate: dueDate !== undefined ? dueDate : task.dueDate,
    updatedAt: new Date().toISOString()
  };
  
  store.tasks[taskIndex] = updatedTask;
  
  return sendSuccess(res, 200, 'Task updated successfully', updatedTask);
};

const deleteTask = (req, res) => {
  const taskIndex = store.tasks.findIndex(t => t.id === req.params.id);
  
  if (taskIndex === -1) {
    return sendError(res, 404, 'Task not found');
  }
  
  store.tasks.splice(taskIndex, 1);
  
  return res.status(204).send();
};

const updateTaskStatus = (req, res) => {
  const taskIndex = store.tasks.findIndex(t => t.id === req.params.id);
  
  if (taskIndex === -1) {
    return sendError(res, 404, 'Task not found');
  }
  
  const { status } = req.body;
  const task = store.tasks[taskIndex];
  
  const updatedTask = {
    ...task,
    status,
    updatedAt: new Date().toISOString()
  };
  
  store.tasks[taskIndex] = updatedTask;
  
  return sendSuccess(res, 200, 'Task status updated successfully', updatedTask);
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  updateTaskStatus
};

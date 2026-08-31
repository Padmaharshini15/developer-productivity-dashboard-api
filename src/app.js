const express = require('express');
const cors = require('cors');
const { errorMiddleware } = require('./middleware/errorMiddleware');
const { notFoundMiddleware } = require('./middleware/notFoundMiddleware');

const userRoutes = require('./routes/userRoutes');
const projectRoutes = require('./routes/projectRoutes');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is running',
    timestamp: new Date().toISOString()
  });
});

app.use('/api/users', userRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

module.exports = app;

const express = require('express');
const cors = require('cors');

const taskRoutes = require('./routes/task.routes');
const { errorHandler, notFoundHandler } = require('./middlewares/errorHandler');

const app = express();


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Simple request logger
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.originalUrl}`);
  next();
});

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'API is up and running' });
});

// Routes
app.use('/api/tasks', taskRoutes);

// 404 handler — must come after all valid routes
app.use(notFoundHandler);

// Centralized error handler — must be registered last
app.use(errorHandler);

module.exports = app;

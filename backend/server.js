require('dotenv').config();
const app = require('./src/app');
const initDb = require('./src/config/initDb');

const PORT = process.env.PORT || 5000;

// Initialize database then start server
initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server due to database initialization error:', err);
    process.exit(1);
  });


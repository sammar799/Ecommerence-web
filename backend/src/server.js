import app from './app.js';
import connectDB from './config/db.js';
import { config } from './config/env.js';

const PORT = config.port;

// Start server first, then try to connect to database
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Environment: ${config.nodeEnv}`);
  console.log(`API available at http://localhost:${PORT}/api`);
  
  // Try to connect to database (non-blocking)
  connectDB()
    .then(() => {
      console.log('Database connection established');
    })
    .catch((error) => {
      console.warn('Database connection failed, but server is running.');
      console.warn('Some features requiring database may not work until connection is established.');
      console.warn('Error:', error.message);
    });
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT signal received: closing HTTP server');
  process.exit(0);
});

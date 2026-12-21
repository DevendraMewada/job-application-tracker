// Import required modules
const path = require('node:path');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config({
  path: path.join(__dirname, '.env'),
});

const express = require('express');
const cors = require('cors');

// Import database connection
const connectDB = require('./config/db');

// Import application routes
const applicationRoutes = require('./routes/applicationRoutes');

// Import error handling middleware
const {
  notFound,
  errorHandler,
} = require('./middleware/errorHandler');

// Initialize Express application
const app = express();

// Server configuration
const PORT = Number(process.env.PORT || 5000);
const HOST = process.env.HOST || '127.0.0.1';

const CLIENT_ORIGIN =
  process.env.CLIENT_ORIGIN || 'http://localhost:5173';

// Enable CORS
app.use(
  cors({
    origin: CLIENT_ORIGIN,
  })
);

// Parse incoming JSON requests
app.use(express.json({ limit: '10kb' }));

// Health check endpoint
app.get('/api/health', (req, res) => {
  return res.status(200).json({
    success: true,
    message: 'Server is running',
  });
});

// Mount application routes
app.use('/api/applications', applicationRoutes);

// Handle unmatched routes
app.use(notFound);

// Register centralized error handler
app.use(errorHandler);

// Start the backend server
const startServer = async () => {
  try {
    // Connect to MongoDB first
    await connectDB();

    // Start listening for HTTP requests
    const server = app.listen(PORT, HOST, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`API URL: http://${HOST}:${PORT}`);
    });

    // Handle server listening errors
    server.on('error', (error) => {
      console.error('Server startup failed:', error.message);
      process.exit(1);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

// Start only when executed directly
if (require.main === module) {
  startServer();
}

// Export Express application for testing
module.exports = app;
// Import Express
const express = require('express');

// Import application controller functions
const {
  createApplication,
  getAllApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
} = require('../controllers/applicationController');

// Import validation middleware
const {
  validateCreateApplication,
  validateUpdateApplication,
} = require('../middleware/validateApplication');

// Create Express router
const router = express.Router();

// Create application with validation
router.post('/', validateCreateApplication, createApplication);

// Get all applications
router.get('/', getAllApplications);

// Get a single application
router.get('/:id', getApplicationById);

// Update application with validation
router.patch('/:id', validateUpdateApplication, updateApplication);

// Delete application
router.delete('/:id', deleteApplication);

// Export router
module.exports = router;
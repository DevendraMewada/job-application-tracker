// Import required modules
const mongoose = require('mongoose');
const JobApplication = require('../models/JobApplication');

// Allowed application fields
const allowedFields = [
  'company',
  'position',
  'status',
  'dateApplied',
  'notes',
];

// Allowed application statuses
const validStatuses = [
  'applied',
  'interview',
  'offer',
  'rejected',
];

// Escape special regular expression characters
const escapeRegExp = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

// Create an error with an HTTP status code
const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// Validate MongoDB ObjectId
const validateId = (id) => {
  if (!mongoose.isObjectIdOrHexString(id)) {
    throw createError('Invalid application ID', 400);
  }
};

// Select only allowed fields from request body
const getAllowedFields = (body) => {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw createError('Invalid request body', 400);
  }

  const data = {};

  for (const field of allowedFields) {
    if (Object.hasOwn(body, field)) {
      data[field] = body[field];
    }
  }

  return data;
};

// 1. Create a job application
const createApplication = async (req, res, next) => {
  try {
    const data = getAllowedFields(req.body);

    const application = await JobApplication.create(data);

    return res.status(201).json({
      success: true,
      message: 'Application created successfully',
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

// 2. Get all applications with search and filter
const getAllApplications = async (req, res, next) => {
  try {
    const { search, status } = req.query;
    const query = {};

    if (search !== undefined) {
      if (typeof search !== 'string' || search.length > 100) {
        throw createError('Invalid search query', 400);
      }

      const searchText = search.trim();

      if (searchText) {
        const searchRegex = new RegExp(
          escapeRegExp(searchText),
          'i'
        );

        query.$or = [
          { company: searchRegex },
          { position: searchRegex },
        ];
      }
    }

    if (status !== undefined) {
      if (!validStatuses.includes(status)) {
        throw createError('Invalid application status', 400);
      }

      query.status = status;
    }

    const applications = await JobApplication
      .find(query)
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    next(error);
  }
};

// 3. Get a single application by ID
const getApplicationById = async (req, res, next) => {
  try {
    const { id } = req.params;

    validateId(id);

    const application = await JobApplication.findById(id);

    if (!application) {
      throw createError('Application not found', 404);
    }

    return res.status(200).json({
      success: true,
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

// 4. Update an existing application
const updateApplication = async (req, res, next) => {
  try {
    const { id } = req.params;

    validateId(id);

    const data = getAllowedFields(req.body);

    if (Object.keys(data).length === 0) {
      throw createError('No valid fields provided for update', 400);
    }

    const application = await JobApplication.findByIdAndUpdate(
      id,
      { $set: data },
      {
        returnDocument: 'after',
        runValidators: true,
      }
    );

    if (!application) {
      throw createError('Application not found', 404);
    }

    return res.status(200).json({
      success: true,
      message: 'Application updated successfully',
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

// 5. Delete an application
const deleteApplication = async (req, res, next) => {
  try {
    const { id } = req.params;

    validateId(id);

    const application = await JobApplication.findByIdAndDelete(id);

    if (!application) {
      throw createError('Application not found', 404);
    }

    return res.status(200).json({
      success: true,
      message: 'Application deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// Export all controller functions
module.exports = {
  createApplication,
  getAllApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
};

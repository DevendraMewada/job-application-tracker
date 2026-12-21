// Import Mongoose
const mongoose = require('mongoose');

// Define Job Application Schema
const jobApplicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
      maxlength: [100, 'Company name cannot exceed 100 characters'],
    },

    position: {
      type: String,
      required: [true, 'Job position is required'],
      trim: true,
      maxlength: [100, 'Job position cannot exceed 100 characters'],
    },

    status: {
      type: String,
      required: true,
      enum: {
        values: ['applied', 'interview', 'offer', 'rejected'],
        message: 'Invalid application status',
      },
      default: 'applied',
    },

    dateApplied: {
      type: Date,
      required: true,
      default: Date.now,
    },

    notes: {
      type: String,
      trim: true,
      maxlength: [1000, 'Notes cannot exceed 1000 characters'],
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

// Create and export the model
module.exports = mongoose.model(
  'JobApplication',
  jobApplicationSchema
);

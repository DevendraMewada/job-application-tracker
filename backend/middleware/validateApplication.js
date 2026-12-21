// Import Joi
const Joi = require('joi');

// Define common validation rules
const applicationFields = {
  company: Joi.string().trim().min(1).max(100),

  position: Joi.string().trim().min(1).max(100),

  status: Joi.string().valid(
    'applied',
    'interview',
    'offer',
    'rejected'
  ),

  dateApplied: Joi.string().isoDate(),

  notes: Joi.string().trim().max(1000).allow(''),
};

// Schema for creating an application
const createSchema = Joi.object({
  ...applicationFields,

  company: applicationFields.company.required(),

  position: applicationFields.position.required(),
})
  .unknown(false)
  .required();

// Schema for updating an application
const updateSchema = Joi.object(applicationFields)
  .min(1)
  .unknown(false)
  .required();

// Reusable validation middleware
const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      convert: true,
    });

    // Forward validation errors
    if (error) {
      const validationError = new Error(
        'Request validation failed'
      );

      validationError.statusCode = 400;

      validationError.details = error.details.map(
        (detail) => detail.message
      );

      return next(validationError);
    }

    // Pass normalized data to the controller
    req.body = value;

    next();
  };
};

// Create validation middleware functions
const validateCreateApplication = validate(createSchema);

const validateUpdateApplication = validate(updateSchema);

// Export middleware functions
module.exports = {
  validateCreateApplication,
  validateUpdateApplication,
};
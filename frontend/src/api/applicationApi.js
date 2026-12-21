const API_URL = import.meta.env.VITE_API_URL;

// Common function for API requests
const request = async (endpoint, options = {}) => {
  if (!API_URL) {
    throw new Error('Backend API URL is not configured');
  }

  let response;

  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
  } catch {
    throw new Error(
      'Unable to connect to the server. Please check the backend.'
    );
  }

  let result;

  try {
    result = await response.json();
  } catch {
    throw new Error('Invalid response received from the server');
  }

  if (!response.ok || result.success === false) {
    const details = Array.isArray(result.details)
      ? result.details.join(', ')
      : '';

    throw new Error(
      details || result.message || 'Something went wrong'
    );
  }

  return result;
};

// GET all applications with optional filters
export const getApplications = async (search = '', status = '') => {
  const params = new URLSearchParams();

  if (search.trim()) {
    params.set('search', search.trim());
  }

  if (status) {
    params.set('status', status);
  }

  const query = params.toString();

  return request(`/applications${query ? `?${query}` : ''}`);
};

// GET a single application
export const getApplicationById = async (id) => {
  return request(`/applications/${id}`);
};

// POST a new application
export const createApplication = async (applicationData) => {
  return request('/applications', {
    method: 'POST',
    body: JSON.stringify(applicationData),
  });
};

// PATCH an existing application
export const updateApplication = async (id, applicationData) => {
  return request(`/applications/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(applicationData),
  });
};

// DELETE an application
export const deleteApplication = async (id) => {
  return request(`/applications/${id}`, {
    method: 'DELETE',
  });
};
import { useState } from 'react';

function ApplicationForm({
  application = null,
  onSubmit,
  onCancel,
  isSaving = false,
}) {
  const [formData, setFormData] = useState(() => ({
    company: application?.company || '',
    position: application?.position || '',
    status: application?.status || 'applied',
    dateApplied: application?.dateApplied
      ? application.dateApplied.slice(0, 10)
      : new Date().toLocaleDateString('en-CA'),
    notes: application?.notes || '',
  }));

  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!formData.company.trim()) {
      setError('Company name is required');
      return;
    }

    if (!formData.position.trim()) {
      setError('Job position is required');
      return;
    }

    if (!formData.dateApplied) {
      setError('Application date is required');
      return;
    }

    try {
      await onSubmit({
        company: formData.company.trim(),
        position: formData.position.trim(),
        status: formData.status,
        dateApplied: formData.dateApplied,
        notes: formData.notes.trim(),
      });
    } catch (error) {
      setError(error.message || 'Unable to save application');
    }
  };

  return (
    <section className="form-section">
      <h2>
        {application ? 'Edit Application' : 'Add Job Application'}
      </h2>

      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="application-form">
        <fieldset disabled={isSaving}>
          <div className="form-group">
            <label htmlFor="company">Company Name *</label>
            <input
              id="company"
              name="company"
              type="text"
              value={formData.company}
              onChange={handleChange}
              placeholder="e.g. Infosys"
              maxLength={100}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="position">Job Position *</label>
            <input
              id="position"
              name="position"
              type="text"
              value={formData.position}
              onChange={handleChange}
              placeholder="e.g. Java Developer"
              maxLength={100}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="status">Application Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="applied">Applied</option>
              <option value="interview">Interview</option>
              <option value="offer">Offer</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="dateApplied">Date Applied *</label>
            <input
              id="dateApplied"
              name="dateApplied"
              type="date"
              value={formData.dateApplied}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="notes">Notes (Optional)</label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Enter additional details..."
              maxLength={1000}
              rows={4}
            />
            <small>{formData.notes.length}/1000 characters</small>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {isSaving
                ? 'Saving...'
                : application
                  ? 'Update Application'
                  : 'Add Application'}
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
            >
              Cancel
            </button>
          </div>
        </fieldset>
      </form>
    </section>
  );
}

export default ApplicationForm;
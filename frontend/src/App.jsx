import { useEffect, useState } from 'react';

import Dashboard from './components/Dashboard';
import ApplicationForm from './components/ApplicationForm';
import ApplicationList from './components/ApplicationList';
import SearchFilter from './components/SearchFilter';

import {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
} from './api/applicationApi';

import './App.css';

function App() {
  const [applications, setApplications] = useState([]);
  const [allApplications, setAllApplications] = useState([]);

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);

  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [refreshKey, setRefreshKey] = useState(0);

  // Load applications and dashboard statistics
  useEffect(() => {
    let active = true;

    const loadApplications = async () => {
      setLoading(true);
      setError('');

      try {
        const allResult = await getApplications();

        const filteredResult =
          search.trim() || status
            ? await getApplications(search, status)
            : allResult;

        if (active) {
          setAllApplications(allResult.data);
          setApplications(filteredResult.data);
        }
      } catch (error) {
        if (active) {
          setError(error.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    const timer = setTimeout(loadApplications, 300);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [search, status, refreshKey]);

  // Open add application form
  const handleAdd = () => {
    setEditingApplication(null);
    setSuccessMessage('');
    setShowForm(true);
  };

  // Open edit application form
  const handleEdit = (application) => {
    setEditingApplication(application);
    setSuccessMessage('');
    setShowForm(true);
  };

  // Close application form
  const handleCancel = () => {
    setShowForm(false);
    setEditingApplication(null);
  };

  // Create or update application
  const handleSave = async (formData) => {
    setIsSaving(true);
    setError('');
    setSuccessMessage('');

    try {
      if (editingApplication) {
        await updateApplication(
          editingApplication._id,
          formData
        );

        setSuccessMessage(
          'Application updated successfully'
        );
      } else {
        await createApplication(formData);

        setSuccessMessage(
          'Application added successfully'
        );
      }

      setShowForm(false);
      setEditingApplication(null);
      setRefreshKey((previous) => previous + 1);
    } finally {
      setIsSaving(false);
    }
  };

  // Delete application after confirmation
  const handleDelete = async (application) => {
    if (deletingId || isSaving) {
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete the application for ${application.company}?`
    );

    if (!confirmed) {
      return;
    }

    setDeletingId(application._id);
    setError('');
    setSuccessMessage('');

    try {
      await deleteApplication(application._id);

      if (editingApplication?._id === application._id) {
        setShowForm(false);
        setEditingApplication(null);
      }

      setSuccessMessage(
        'Application deleted successfully'
      );

      setRefreshKey((previous) => previous + 1);
    } catch (error) {
      setError(error.message);
    } finally {
      setDeletingId(null);
    }
  };

  // Reset search and status filters
  const handleClearFilters = () => {
    setSearch('');
    setStatus('');
  };

  return (
    <main className="app-container">
      <header className="app-header">
        <div>
          <h1>Job Application Tracker</h1>
          <p>Manage and track your career opportunities</p>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={handleAdd}
          disabled={showForm || isSaving || Boolean(deletingId)}
        >
          + Add Application
        </button>
      </header>

      <Dashboard applications={allApplications} />

      {successMessage && (
        <div className="success-message" role="status">
          {successMessage}
        </div>
      )}

      {error && (
        <div className="error-message" role="alert">
          <p>{error}</p>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() =>
              setRefreshKey((previous) => previous + 1)
            }
          >
            Retry
          </button>
        </div>
      )}

      {showForm && (
        <ApplicationForm
          key={editingApplication?._id || 'new'}
          application={editingApplication}
          onSubmit={handleSave}
          onCancel={handleCancel}
          isSaving={isSaving || Boolean(deletingId)}
        />
      )}

      <SearchFilter
        search={search}
        status={status}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        onClear={handleClearFilters}
      />

      <ApplicationList
        applications={applications}
        loading={loading}
        onEdit={(application) => {
          if (!isSaving && !deletingId) {
            handleEdit(application);
          }
        }}
        onDelete={handleDelete}
        deletingId={deletingId}
      />

      <footer className="app-footer">
        <p>Job Application Tracker | MERN Stack Project</p>
      </footer>
    </main>
  );
}

export default App;

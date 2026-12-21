import ApplicationCard from './ApplicationCard';

function ApplicationList({
  applications = [],
  loading = false,
  onEdit,
  onDelete,
  deletingId = null,
}) {
  if (loading) {
    return (
      <div className="loading-state" role="status">
        <div className="spinner" aria-hidden="true"></div>
        <p>Loading applications...</p>
      </div>
    );
  }

  if (applications.length === 0) {
    return (
      <div className="empty-state">
        <h3>No applications found</h3>
        <p>
          Add a new job application or change your search filters.
        </p>
      </div>
    );
  }

  return (
    <section
      className="application-list-section"
      aria-label="Job applications"
    >
      <div className="list-header">
        <h2>Job Applications</h2>
        <p>{applications.length} application(s) found</p>
      </div>

      <div className="application-grid">
        {applications.map((application) => (
          <ApplicationCard
            key={application._id}
            application={application}
            onEdit={onEdit}
            onDelete={onDelete}
            isDeleting={deletingId === application._id}
          />
        ))}
      </div>
    </section>
  );
}

export default ApplicationList;

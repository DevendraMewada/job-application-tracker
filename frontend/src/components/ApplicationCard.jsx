const statusLabels = {
  applied: 'Applied',
  interview: 'Interview',
  offer: 'Offer',
  rejected: 'Rejected',
};

function ApplicationCard({
  application,
  onEdit,
  onDelete,
  isDeleting = false,
}) {
  const formattedDate = application.dateApplied
    ? new Date(application.dateApplied).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
      })
    : 'Not available';

  return (
    <article className="application-card">
      <div className="card-header">
        <div>
          <h3>{application.company}</h3>
          <p className="job-position">
            {application.position}
          </p>
        </div>

        <span className={`status-badge status-${application.status}`}>
          {statusLabels[application.status] || application.status}
        </span>
      </div>

      <div className="card-details">
        <p>
          <strong>Date Applied:</strong> {formattedDate}
        </p>

        <div className="application-notes">
          <strong>Notes:</strong>
          <p>{application.notes || 'No notes added'}</p>
        </div>
      </div>

      <div className="card-actions">
        <button
          type="button"
          className="btn btn-edit"
          onClick={() => onEdit(application)}
          disabled={isDeleting}
        >
          Edit
        </button>

        <button
          type="button"
          className="btn btn-delete"
          onClick={() => onDelete(application)}
          disabled={isDeleting}
        >
          {isDeleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </article>
  );
}

export default ApplicationCard;
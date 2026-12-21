function Dashboard({ applications = [] }) {
  const total = applications.length;

  const applied = applications.filter(
    (application) => application.status === 'applied'
  ).length;

  const interview = applications.filter(
    (application) => application.status === 'interview'
  ).length;

  const offers = applications.filter(
    (application) => application.status === 'offer'
  ).length;

  const rejected = applications.filter(
    (application) => application.status === 'rejected'
  ).length;

  const stats = [
    { label: 'Total Applications', count: total, type: 'total' },
    { label: 'Applied', count: applied, type: 'applied' },
    { label: 'Interview', count: interview, type: 'interview' },
    { label: 'Offers', count: offers, type: 'offer' },
    { label: 'Rejected', count: rejected, type: 'rejected' },
  ];

  return (
    <section className="dashboard" aria-label="Application statistics">
      {stats.map((stat) => (
        <div
          className={`stat-card stat-${stat.type}`}
          key={stat.type}
        >
          <h3>{stat.label}</h3>
          <p>{stat.count}</p>
        </div>
      ))}
    </section>
  );
}

export default Dashboard;
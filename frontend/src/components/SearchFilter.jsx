function SearchFilter({
  search = '',
  status = '',
  onSearchChange,
  onStatusChange,
  onClear,
}) {
  return (
    <section
      className="search-filter"
      aria-label="Search and filter applications"
    >
      <div className="filter-group">
        <label htmlFor="search">Search Applications</label>

        <input
          id="search"
          type="search"
          value={search}
          onChange={(event) =>
            onSearchChange(event.target.value)
          }
          placeholder="Search company or position..."
          maxLength={100}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="statusFilter">Filter by Status</label>

        <select
          id="statusFilter"
          value={status}
          onChange={(event) =>
            onStatusChange(event.target.value)
          }
        >
          <option value="">All Statuses</option>
          <option value="applied">Applied</option>
          <option value="interview">Interview</option>
          <option value="offer">Offer</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <button
        type="button"
        className="btn btn-secondary"
        onClick={onClear}
        disabled={!search && !status}
      >
        Clear Filters
      </button>
    </section>
  );
}

export default SearchFilter;


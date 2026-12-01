function Filter({
    search,
    setSearch,
    status,
    setStatus,
    jobType,
    setJobType,
    location,
    setLocation,
    statuses,
    jobTypes,
    locations,
    clearFilters
}) {
    return (
        <div className="application-filter-container">

            <input
                type="text"
                placeholder="Search company or job title..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="filter-search"
            />

            <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="filter-select"
            >
                <option value="All">All Statuses</option>
                {statuses.map((item) => (
                    <option key={item} value={item}>
                        {item}
                    </option>
                ))}
            </select>

            <select
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
                className="filter-select"
            >
                <option value="All">All Job Types</option>
                {jobTypes.map((item) => (
                    <option key={item} value={item}>
                        {item}
                    </option>
                ))}
            </select>

            <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="filter-select"
            >
                <option value="All">All Locations</option>
                {locations.map((item) => (
                    <option key={item} value={item}>
                        {item}
                    </option>
                ))}
            </select>

            <button
                type="button"
                onClick={clearFilters}
                className="clear-filter-btn"
            >
                Clear Filters
            </button>

        </div>
    );
}

export default Filter;

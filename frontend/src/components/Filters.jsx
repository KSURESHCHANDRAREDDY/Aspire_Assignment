export default function Filters({ filters, setFilters, onApply }) {
  return (
    <div className="grid md:grid-cols-5 gap-3 bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
      <select
        className="px-3 py-2 rounded border bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700"
        value={filters.location}
        onChange={(e) => setFilters(f => ({ ...f, location: e.target.value }))}
      >
        <option value="">All Locations</option>
        <option>Hyderabad</option>
        <option>Bangalore</option>
        <option>Chennai</option>
      </select>

      <select
        className="px-3 py-2 rounded border bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700"
        value={filters.course}
        onChange={(e) => setFilters(f => ({ ...f, course: e.target.value }))}
      >
        <option value="">All Courses</option>
        <option>Computer Science</option>
        <option>Electronics</option>
        <option>MBA</option>
        <option>MBBS</option>
      </select>

      <input
        type="number"
        placeholder="Min Fee"
        className="px-3 py-2 rounded border bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700"
        value={filters.minFee}
        onChange={(e) => setFilters(f => ({ ...f, minFee: e.target.value }))}
      />

      <input
        type="number"
        placeholder="Max Fee"
        className="px-3 py-2 rounded border bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700"
        value={filters.maxFee}
        onChange={(e) => setFilters(f => ({ ...f, maxFee: e.target.value }))}
      />

      <select
        className="px-3 py-2 rounded border bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700"
        value={filters.sort}
        onChange={(e) => setFilters(f => ({ ...f, sort: e.target.value }))}
      >
        <option value="">Sort: Name</option>
        <option value="fee-asc">Fee: Low → High</option>
        <option value="fee-desc">Fee: High → Low</option>
        <option value="rating-desc">Rating: High → Low</option>
      </select>

      <div className="md:col-span-5 flex gap-3">
        <input
          type="text"
          placeholder="Search by college name"
          className="flex-1 px-3 py-2 rounded border bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700"
          value={filters.search}
          onChange={(e) => setFilters(f => ({ ...f, search: e.target.value }))}
        />
        <button onClick={onApply} className="px-4 py-2 bg-indigo-600 text-white rounded">Apply</button>
      </div>
    </div>
  )
}

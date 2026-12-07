const DEFAULT_CATEGORIES = [
  'Food & drink',
  'Grocery & market',
  'Arts & crafts',
  'Health & wellness',
  'Home & living',
  'Fashion & accessories',
  'Services',
  'Other',
];

export function DiscoveryFilters({
  query,
  category,
  categories = [],
  onQueryChange,
  onCategoryChange,
}) {
  const categoryOptions = [...new Set([...DEFAULT_CATEGORIES, ...categories])];

  return (
    <div className="discovery-filters">
      <label className="discovery-search-box">
        <span aria-hidden="true">⌕</span>
        <input
          aria-label="Search nearby businesses"
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search shops, crafts, food, or street…"
          type="search"
          value={query}
        />
      </label>

      <div className="discovery-category-pills" role="group" aria-label="Filter by category">
        <button
          className={`discovery-pill${category === 'all' ? ' is-selected' : ''}`}
          onClick={() => onCategoryChange('all')}
          type="button"
        >
          All categories
        </button>
        {categoryOptions.map((item) => (
          <button
            className={`discovery-pill${category === item ? ' is-selected' : ''}`}
            key={item}
            onClick={() => onCategoryChange(item)}
            type="button"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

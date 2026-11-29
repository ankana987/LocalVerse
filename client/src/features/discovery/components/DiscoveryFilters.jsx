import AreaSelector from './AreaSelector.jsx'
import { DISCOVERY_CATEGORIES, KNOWN_CATEGORY_PATTERNS } from '../discoveryCategories.js'

function DiscoveryFilters({
  query,
  onQueryChange,
  selectedCategory,
  onCategoryChange,
  selectedArea,
  onAreaChange,
  areas,
  categories,
  onUseLocation,
  locationMessage,
  locationStatus,
  hasActiveFilters,
  onClearFilters,
}) {
  const additionalCategories = categories.filter(
    (category) => !KNOWN_CATEGORY_PATTERNS.some((pattern) => pattern.test(category)),
  )

  return (
    <section className="discovery-filter-panel" aria-label="Search and filter businesses">
      <label className="discovery-search-label" htmlFor="discovery-search">
        Search nearby
      </label>
      <div className="discovery-search-box">
        <span aria-hidden="true">⌕</span>
        <input
          autoComplete="off"
          id="discovery-search"
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Business, product, category, or area"
          type="search"
          value={query}
        />
      </div>

      <div className="discovery-filter-layout">
        <div className="discovery-category-control">
          <span className="discovery-control-label" id="discovery-category-label">
            Browse by category
          </span>
          <div className="discovery-category-list" aria-labelledby="discovery-category-label">
            <button
              aria-pressed={!selectedCategory}
              className={`discovery-category-chip${!selectedCategory ? ' is-selected' : ''}`}
              onClick={() => onCategoryChange('')}
              type="button"
            >
              All categories
            </button>
            {DISCOVERY_CATEGORIES.map((category) => (
              <button
                aria-pressed={selectedCategory === category.value}
                className={`discovery-category-chip${selectedCategory === category.value ? ' is-selected' : ''}`}
                key={category.value}
                onClick={() => onCategoryChange(category.value)}
                type="button"
              >
                {category.label}
              </button>
            ))}
            {additionalCategories.map((category) => {
              const value = `custom:${category}`
              return (
                <button
                  aria-pressed={selectedCategory === value}
                  className={`discovery-category-chip${selectedCategory === value ? ' is-selected' : ''}`}
                  key={category}
                  onClick={() => onCategoryChange(value)}
                  type="button"
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        <AreaSelector
          areas={areas}
          locationMessage={locationMessage}
          locationStatus={locationStatus}
          onAreaChange={onAreaChange}
          onUseLocation={onUseLocation}
          selectedArea={selectedArea}
        />
      </div>

      {hasActiveFilters && (
        <button className="discovery-clear-button" onClick={onClearFilters} type="button">
          Clear all filters <span aria-hidden="true">↗</span>
        </button>
      )}
    </section>
  )
}

export default DiscoveryFilters

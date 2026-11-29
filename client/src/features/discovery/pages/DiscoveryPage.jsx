import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import BusinessResultCard from '../components/BusinessResultCard.jsx'
import DiscoveryFilters from '../components/DiscoveryFilters.jsx'
import { getDiscoveryBusinesses } from '../services/discoveryApi.js'
import '../styles/discovery.css'

function DiscoveryPage() {
  const [businesses, setBusinesses] = useState(null)
  const [results, setResults] = useState([])
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedArea, setSelectedArea] = useState('')
  const [initialError, setInitialError] = useState('')
  const [searchError, setSearchError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSearching, setIsSearching] = useState(false)
  const [loadKey, setLoadKey] = useState(0)
  const [searchKey, setSearchKey] = useState(0)
  const [locationStatus, setLocationStatus] = useState('')
  const [locationMessage, setLocationMessage] = useState('')

  useEffect(() => {
    let active = true

    getDiscoveryBusinesses()
      .then((loadedBusinesses) => {
        if (active) {
          setBusinesses(loadedBusinesses)
          setResults(loadedBusinesses)
        }
      })
      .catch((error) => {
        if (active) setInitialError(error.message || 'Businesses could not be loaded.')
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })

    return () => {
      active = false
    }
  }, [loadKey])

  useEffect(() => {
    if (!businesses) return undefined

    const filters = {
      q: query.trim(),
      category: selectedCategory,
      area: selectedArea,
    }
    const hasFilters = Object.values(filters).some(Boolean)

    if (!hasFilters) {
      return undefined
    }

    let active = true
    const timeout = window.setTimeout(() => {
      setIsSearching(true)
      setSearchError('')
      getDiscoveryBusinesses(filters)
        .then((filteredBusinesses) => {
          if (active) setResults(filteredBusinesses)
        })
        .catch((error) => {
          if (active) setSearchError(error.message || 'Your search could not be completed.')
        })
        .finally(() => {
          if (active) setIsSearching(false)
        })
    }, 180)

    return () => {
      active = false
      window.clearTimeout(timeout)
    }
  }, [businesses, query, selectedCategory, selectedArea, searchKey])

  const areas = useMemo(
    () => [...new Set((businesses || []).map((business) => business.area).filter(Boolean))]
      .sort((first, second) => first.localeCompare(second)),
    [businesses],
  )
  const categories = useMemo(
    () => [...new Set((businesses || []).map((business) => business.category).filter(Boolean))]
      .sort((first, second) => first.localeCompare(second)),
    [businesses],
  )
  const hasActiveFilters = Boolean(query.trim() || selectedCategory || selectedArea)
  const displayedResults = hasActiveFilters ? results : businesses || []

  function clearFilters() {
    setQuery('')
    setSelectedCategory('')
    setSelectedArea('')
    setSearchError('')
  }

  function retryInitialLoad() {
    setIsLoading(true)
    setInitialError('')
    setLoadKey((current) => current + 1)
  }

  function retrySearch() {
    setSearchError('')
    setSearchKey((current) => current + 1)
  }

  function updateQuery(value) {
    setSearchError('')
    setQuery(value)
  }

  function updateCategory(value) {
    setSearchError('')
    setSelectedCategory(value)
  }

  function updateArea(value) {
    setSearchError('')
    setSelectedArea(value)
  }

  function requestLocation() {
    if (!navigator.geolocation) {
      setLocationStatus('unavailable')
      setLocationMessage('Location is not available in this browser. You can still choose an area manually.')
      return
    }

    setLocationStatus('requesting')
    setLocationMessage('')
    navigator.geolocation.getCurrentPosition(
      () => {
        setLocationStatus('granted')
        setLocationMessage(
          'Location permission granted. Business coordinates are not available yet, so choose an area manually.',
        )
      },
      (error) => {
        const denied = error.code === error.PERMISSION_DENIED
        setLocationStatus(denied ? 'denied' : 'unavailable')
        setLocationMessage(
          denied
            ? 'Location permission was denied. You can still choose an area manually.'
            : 'Your location could not be determined. You can still choose an area manually.',
        )
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
    )
  }

  return (
    <main className="discovery-page" id="nearby-discovery">
      <div className="discovery-backdrop" aria-hidden="true">
        <span className="discovery-particle discovery-particle-one" />
        <span className="discovery-particle discovery-particle-two" />
        <span className="discovery-particle discovery-particle-three" />
      </div>
      <div className="discovery-content">
        <header className="discovery-hero">
          <span className="discovery-eyebrow">
            <span className="discovery-live-dot" />
            Feature 03 <span aria-hidden="true">/</span> Nearby discovery
          </span>
          <h1>
            Your next favorite
            <span> is closer.</span>
          </h1>
          <p>
            Follow the local signal. Find independent businesses and the people
            behind them, right around your neighborhood.
          </p>
          <div className="discovery-hero-coordinate" aria-hidden="true">
            <span>◉</span> LOCAL SIGNAL ACTIVE <i /> EXPLORE / DISCOVER / SHOP
          </div>
        </header>

        <DiscoveryFilters
          areas={areas}
          categories={categories}
          hasActiveFilters={hasActiveFilters}
          locationMessage={locationMessage}
          locationStatus={locationStatus}
          onAreaChange={updateArea}
          onCategoryChange={updateCategory}
          onClearFilters={clearFilters}
          onQueryChange={updateQuery}
          onUseLocation={requestLocation}
          query={query}
          selectedArea={selectedArea}
          selectedCategory={selectedCategory}
        />

        <section className="discovery-results" aria-labelledby="discovery-results-heading">
          <div className="discovery-results-heading">
            <div>
              <span className="discovery-section-kicker">The neighborhood index</span>
              <h2 id="discovery-results-heading">Find your local orbit.</h2>
            </div>
            {!isLoading && !initialError && !searchError && (
              <span className="discovery-result-count" aria-live="polite">
                {displayedResults.length} {displayedResults.length === 1 ? 'place' : 'places'} found
              </span>
            )}
          </div>

          {isLoading ? (
            <div className="discovery-state-panel" role="status">
              <span className="discovery-loader" />
              <p>Scanning the neighborhood…</p>
            </div>
          ) : initialError ? (
            <div className="discovery-state-panel is-error" role="alert">
              <span className="discovery-state-symbol" aria-hidden="true">!</span>
              <h3>The local signal is quiet.</h3>
              <p>{initialError}</p>
              <button
                className="discovery-action-button"
                onClick={retryInitialLoad}
                type="button"
              >
                Try again
              </button>
            </div>
          ) : searchError && hasActiveFilters ? (
            <div className="discovery-state-panel is-error" role="alert">
              <span className="discovery-state-symbol" aria-hidden="true">!</span>
              <h3>Search is temporarily unavailable.</h3>
              <p>{searchError}</p>
              <button
                className="discovery-action-button"
                onClick={retrySearch}
                type="button"
              >
                Retry search
              </button>
            </div>
          ) : hasActiveFilters && isSearching ? (
            <div className="discovery-state-panel" role="status">
              <span className="discovery-loader" />
              <p>Following your search…</p>
            </div>
          ) : displayedResults.length > 0 ? (
            <div className="discovery-business-grid">
              {displayedResults.map((business, index) => (
                <BusinessResultCard
                  business={business}
                  index={index}
                  key={business._id}
                />
              ))}
            </div>
          ) : (
            <div className="discovery-state-panel">
              <span className="discovery-state-symbol" aria-hidden="true">⌕</span>
              <h3>{hasActiveFilters ? 'No signals found.' : 'Your local orbit is waiting.'}</h3>
              <p>
                {hasActiveFilters
                  ? 'Try another search or clear your filters to explore all businesses.'
                  : 'There are no businesses listed yet. Be the first to add one.'}
              </p>
              {hasActiveFilters ? (
                <button className="discovery-action-button" onClick={clearFilters} type="button">
                  Clear filters
                </button>
              ) : (
                <Link className="discovery-action-button" to="/register">
                  Add a business <span aria-hidden="true">↗</span>
                </Link>
              )}
            </div>
          )}
        </section>

        <footer className="discovery-footer-note">
          <span className="discovery-footer-mark" aria-hidden="true">✦</span>
          <p>Independent places. Real neighbors. A little more local.</p>
          <span className="discovery-footer-index">LV / 03</span>
        </footer>
      </div>
    </main>
  )
}

export default DiscoveryPage

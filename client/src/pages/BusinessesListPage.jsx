import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { getBusinesses } from '../services/api.js'

function BusinessCard({ business, index }) {
  const initials = business.name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

  return (
    <Link
      className="business-card"
      to={`/business/${business._id}`}
      style={{ '--card-accent': ['#dce9dc', '#f4e6d5', '#e3e1f1'][index % 3] }}
    >
      <div className="business-card-top">
        <span className="business-avatar">{initials || 'LV'}</span>
        <span className="card-arrow" aria-hidden="true">
          ↗
        </span>
      </div>
      <span className="category-label">{business.category}</span>
      <h2>{business.name}</h2>
      <p className="business-location">
        <span aria-hidden="true">⌖</span> {business.area}
      </p>
      <p className="business-description">
        {business.description || 'A local business, ready to welcome you.'}
      </p>
      <span className="card-link-text">
        Visit storefront <span aria-hidden="true">→</span>
      </span>
    </Link>
  )
}

function BusinessesListPage() {
  const [businesses, setBusinesses] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    let active = true
    getBusinesses()
      .then((results) => {
        if (active) setBusinesses(results)
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || 'Businesses could not be loaded.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [refreshKey])

  function retryLoading() {
    setError('')
    setLoading(true)
    setRefreshKey((current) => current + 1)
  }

  const filteredBusinesses = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    if (!normalizedQuery) return businesses
    return businesses.filter((business) =>
      [business.name, business.category, business.area]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(normalizedQuery)),
    )
  }, [businesses, query])

  return (
    <main className="page-main">
      <section className="directory-hero">
        <div className="directory-hero-copy">
          <span className="eyebrow">
            <span className="eyebrow-dot" /> Your neighborhood, in one place
          </span>
          <h1>Find your next <em>local</em> favorite.</h1>
          <p>
            Meet the independent shops, makers, and neighborhood gems that make
            your corner of the world feel like yours.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#business-directory">
              Explore the directory <span aria-hidden="true">↓</span>
            </a>
            <Link className="text-link" to="/register">
              I own a business <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-sun" />
          <div className="hero-hill hero-hill-back" />
          <div className="hero-hill hero-hill-front" />
          <div className="hero-note">
            <span className="hero-note-icon">✳</span>
            <span>
              <strong>Small shops.</strong>
              <small>Big neighborhood energy.</small>
            </span>
          </div>
          <span className="hero-spark hero-spark-one">✳</span>
          <span className="hero-spark hero-spark-two">✦</span>
        </div>
        <div className="hero-bottom">
          <span>LOCAL FINDS, REAL PEOPLE</span>
          <span>01 — MADE FOR YOUR NEIGHBORHOOD</span>
        </div>
      </section>

      <section className="directory-section" id="business-directory">
        <div className="section-heading">
          <div>
            <span className="eyebrow">The neighborhood directory</span>
            <h2>Good things are closer than you think.</h2>
          </div>
          <label className="search-field">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Search a name, category, or area"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search businesses"
            />
          </label>
        </div>

        {loading ? (
          <div className="state-panel" role="status">
            <span className="loader" />
            <p>Finding local favorites…</p>
          </div>
        ) : error ? (
          <div className="state-panel state-error" role="alert">
            <h3>We couldn’t load the directory.</h3>
            <p>{error}</p>
            <button className="button button-outline" onClick={retryLoading} type="button">
              Try again
            </button>
          </div>
        ) : filteredBusinesses.length > 0 ? (
          <div className="business-grid">
            {filteredBusinesses.map((business, index) => (
              <BusinessCard key={business._id} business={business} index={index} />
            ))}
          </div>
        ) : (
          <div className="state-panel">
            <span className="empty-icon" aria-hidden="true">
              ✳
            </span>
            <h3>{query ? 'No matches just yet.' : 'Be the first to show up.'}</h3>
            <p>
              {query
                ? 'Try another name, category, or neighborhood.'
                : 'Your favorite local business deserves a place here.'}
            </p>
            {!query && (
              <Link className="button button-primary" to="/register">
                Register a business
              </Link>
            )}
          </div>
        )}
      </section>

      <section className="owner-banner">
        <div className="owner-banner-mark" aria-hidden="true">
          ✳
        </div>
        <div>
          <span className="eyebrow">A little more local goes a long way</span>
          <h2>Your business belongs in the neighborhood.</h2>
          <p>Create a storefront and help your next regular find you.</p>
        </div>
        <Link className="button button-light" to="/register">
          Get your storefront <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  )
}

export default BusinessesListPage

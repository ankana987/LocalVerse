import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { getBusinesses, getProducts } from '../services/api.js'

function BusinessCard({ business, index, isOwner }) {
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
      style={{ '--card-accent': ['#ede3ff', '#e4d8ff', '#f0eaff'][index % 3] }}
    >
      <div className="business-card-top">
        <span className="business-avatar">{initials || 'LV'}</span>
        <span className="card-arrow" aria-hidden="true">
          {isOwner ? 'Your shop ↗' : '↗'}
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
  const { user } = useAuth()
  const [businesses, setBusinesses] = useState([])
  const [products, setProducts] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    let active = true
    Promise.all([getBusinesses(), getProducts().catch(() => [])])
      .then(([businessResults, productResults]) => {
        if (active) {
          setBusinesses(businessResults)
          setProducts(Array.isArray(productResults) ? productResults : [])
        }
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
          <Link className="back-link" to="/island">
            <span aria-hidden="true">←</span> Back to 3D World
          </Link>
          <span className="eyebrow">
            <span className="eyebrow-dot" /> Digital Storefront Portal
          </span>
          <h1>Browse local <em>storefronts</em> &amp; shelves.</h1>
          <p>
            Meet the independent shops, makers, and neighborhood gems—open any
            digital storefront to browse products, manage listings, or launch AI
            marketing copy.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#business-directory">
              Explore storefronts <span aria-hidden="true">↓</span>
            </a>
            <Link className="text-link" to="/register-business">
              Open a new shop <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span className="hero-orb hero-orb-one" />
          <span className="hero-orb hero-orb-two" />
          <span className="hero-orb hero-orb-three" />
          <span className="hero-spark hero-spark-one">✧</span>
          <span className="hero-spark hero-spark-two">✦</span>
          <span className="hero-spark hero-spark-three">✧</span>
          <div className="market-scene">
            <div className="market-sign">
              <span className="market-sign-icon">
                <svg viewBox="0 0 32 32" fill="none">
                  <path d="M7 13h18v13H7zM5 13l2-7h18l2 7" />
                  <path d="M5 13a4 4 0 0 0 8 0 4 4 0 0 0 8 0 4 4 0 0 0 8 0M12 26v-7h8v7" />
                </svg>
              </span>
              <span><strong>Local finds</strong><small>little shops, big magic</small></span>
              <span className="market-open-dot" />
            </div>
            <div className="market-awning"><i /><i /><i /><i /><i /></div>
            <div className="market-window">
              <div className="market-shelf">
                <span className="shelf-item shelf-item-one">✿</span>
                <span className="shelf-item shelf-item-two">◒</span>
                <span className="shelf-item shelf-item-three">✦</span>
              </div>
              <div className="market-shelf market-shelf-lower">
                <span className="shelf-item shelf-item-four">◈</span>
                <span className="shelf-item shelf-item-five">✧</span>
                <span className="shelf-item shelf-item-six">❋</span>
              </div>
            </div>
            <div className="market-base">
              <span>MADE AROUND HERE</span><span>✦</span><span>OPEN TO ALL</span>
            </div>
          </div>
          <div className="hero-note">
            <span className="hero-note-icon">✦</span>
            <span>
              <strong>Find your kind of magic.</strong>
              <small>One neighborhood shop at a time.</small>
            </span>
          </div>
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
              <BusinessCard
                key={business._id}
                business={business}
                index={index}
                isOwner={Boolean(user?.id && business.ownerId === user.id)}
              />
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
              <Link className="button button-primary" to="/register-business">
                Register a business
              </Link>
            )}
          </div>
        )}
      </section>

      {products.length > 0 && (
        <section className="directory-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Fresh on local shelves</span>
              <h2>Featured storefront items</h2>
            </div>
            <Link className="button button-outline" to="/ai-marketing">
              AI Marketing Studio <span aria-hidden="true">✦</span>
            </Link>
          </div>
          <div className="product-grid">
            {products.slice(0, 6).map((product) => (
              <article className="product-card" key={product._id}>
                <div className="product-image">
                  {product.image ? (
                    <img alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none' }} src={product.image} />
                  ) : (
                    <span aria-hidden="true">✳</span>
                  )}
                  <span className={`availability-pill${product.availability !== false ? '' : ' is-unavailable'}`}>
                    <i /> {product.availability !== false ? 'Available' : 'Out of stock'}
                  </span>
                </div>
                <div className="product-card-body">
                  <div className="product-card-topline">
                    <span className="product-category">{product.category || 'Local item'}</span>
                    <strong className="product-price">
                      {new Intl.NumberFormat(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      }).format(product.price)}
                    </strong>
                  </div>
                  <h4>{product.name}</h4>
                  <p>{product.description || 'Handcrafted by a neighborhood seller.'}</p>
                  <div className="product-card-actions">
                    <Link className="text-button" to={`/business/${product.businessId}`}>
                      Visit shop →
                    </Link>
                    <Link
                      className="text-button"
                      to={`/ai-marketing?productId=${product._id}&businessId=${product.businessId}`}
                    >
                      AI Copy ✦
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="owner-banner">
        <div className="owner-banner-mark" aria-hidden="true">
          ✳
        </div>
        <div>
          <span className="eyebrow">A little more local goes a long way</span>
          <h2>Your business belongs in the neighborhood.</h2>
          <p>Create a storefront and help your next regular find you.</p>
        </div>
        <Link className="button button-light" to="/register-business">
          Get your storefront <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  )
}

export default BusinessesListPage

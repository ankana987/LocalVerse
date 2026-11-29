import { Link } from 'react-router-dom'

function BusinessResultCard({ business, index }) {
  const initials = (business.name || 'Local business')
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
  const hasImage = typeof business.image === 'string' && business.image.trim()

  return (
    <article
      className="discovery-business-card"
      style={{ '--card-index': index % 6 }}
    >
      <div className="discovery-card-art">
        {hasImage ? (
          <img alt="" loading="lazy" src={business.image} />
        ) : (
          <div className="discovery-card-orbit" aria-hidden="true">
            <span className="discovery-card-initials">{initials}</span>
            <span className="discovery-card-star discovery-card-star-one">✦</span>
            <span className="discovery-card-star discovery-card-star-two">✧</span>
          </div>
        )}
        <span className="discovery-card-category">{business.category || 'Local business'}</span>
      </div>

      <div className="discovery-card-content">
        <div className="discovery-card-heading">
          <h3>{business.name || 'Local business'}</h3>
        </div>
        <p className="discovery-card-area">
          <span aria-hidden="true">⌖</span>
          {business.area || 'Area not listed'}
        </p>
        <p className="discovery-card-description">
          {business.description || 'A neighborhood business, ready to welcome you.'}
        </p>
        <Link
          className="discovery-card-link"
          to={`/business/${encodeURIComponent(business._id)}`}
        >
          Visit storefront <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  )
}

export default BusinessResultCard

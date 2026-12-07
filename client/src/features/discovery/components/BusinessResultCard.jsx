import { Link } from 'react-router-dom';

export function BusinessResultCard({ business, index }) {
  const id = business.businessId || business._id;
  const initials = (business.name || 'LV')
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

  return (
    <Link
      className="discovery-card"
      style={{ '--card-tint': ['#e0f7ff', '#e7f1ff', '#e3fbf6'][index % 3] }}
      to={`/business/${id}`}
    >
      <div className="discovery-card-top">
        <span className="discovery-avatar">{initials}</span>
        <div className="discovery-card-badges">
          {typeof business.distance === 'number' && (
            <span className="discovery-distance-badge">{business.distance} km away</span>
          )}
          <span className="discovery-arrow" aria-hidden="true">↗</span>
        </div>
      </div>

      <span className="discovery-category">{business.category}</span>
      <h3>{business.name}</h3>

      <p className="discovery-meta-line">
        <span>⌖ {business.area}</span>
        {typeof business.productCount === 'number' && (
          <span>• {business.productCount} {business.productCount === 1 ? 'item' : 'items'}</span>
        )}
      </p>

      <p className="discovery-description">
        {business.description || 'A neighborhood favorite ready for you to explore.'}
      </p>

      {business.address && (
        <p className="discovery-address">⌂ {business.address}</p>
      )}

      <span className="discovery-card-cta">
        Open storefront <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}

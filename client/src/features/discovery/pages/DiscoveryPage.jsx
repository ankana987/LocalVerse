import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AreaSelector } from '../components/AreaSelector';
import { BusinessResultCard } from '../components/BusinessResultCard';
import { DiscoveryFilters } from '../components/DiscoveryFilters';
import { discoverBusinesses } from '../services/discoveryApi';
import './DiscoveryPage.css';

export default function DiscoveryPage() {
  const [area, setArea] = useState('all');
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [coords, setCoords] = useState(null);
  const [geoStatus, setGeoStatus] = useState('idle');
  const [geoMessage, setGeoMessage] = useState('');

  const [results, setResults] = useState([]);
  const [areas, setAreas] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDiscovery = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await discoverBusinesses({
        area,
        category,
        q: query,
        lat: coords?.lat,
        lng: coords?.lng,
      });
      setResults(data.results || []);
      setAreas(data.areas || []);
      setCategories(data.categories || []);
    } catch (requestError) {
      setError(requestError.message || 'Unable to discover nearby businesses.');
    } finally {
      setLoading(false);
    }
  }, [area, category, query, coords]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadDiscovery();
    }, 180);

    return () => clearTimeout(timer);
  }, [loadDiscovery]);

  function handleRequestLocation() {
    if (!navigator.geolocation) {
      setGeoStatus('error');
      setGeoMessage('Browser geolocation is unavailable — choose a neighborhood manually.');
      return;
    }

    setGeoStatus('locating');
    setGeoMessage('Requesting location permission…');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setGeoStatus('granted');
        setGeoMessage('Sorted by nearest neighborhood.');
      },
      (geoError) => {
        if (geoError.code === geoError.PERMISSION_DENIED) {
          setGeoStatus('denied');
          setGeoMessage('Location permission denied — pick a neighborhood manually.');
        } else {
          setGeoStatus('error');
          setGeoMessage('Could not determine location — pick a neighborhood manually.');
        }
      },
      { timeout: 8000, maximumAge: 60000 }
    );
  }

  function handleClearLocation() {
    setCoords(null);
    setGeoStatus('idle');
    setGeoMessage('');
  }

  function resetAllFilters() {
    setArea('all');
    setCategory('all');
    setQuery('');
  }

  const hasFilters = area !== 'all' || category !== 'all' || query.trim() !== '';

  return (
    <main className="page-main discovery-page">
      <section className="discovery-hero">
        <div className="discovery-hero-copy">
          <Link className="back-link discovery-back-link" to="/island">
            <span aria-hidden="true">←</span> Back to 3D World
          </Link>
          <span className="discovery-eyebrow">
            <span className="discovery-eyebrow-dot" />
            Nearby Discovery Portal
          </span>
          <h1>
            Discover what’s <em>right around</em> the corner.
          </h1>
          <p>
            Browse independent shops by neighborhood, filter by category, or
            optionally use your browser location to find the closest local gems.
          </p>
        </div>

        <div className="discovery-hero-panel">
          <div className="discovery-stat">
            <strong>{results.length}</strong>
            <span>{results.length === 1 ? 'Matching shop' : 'Matching shops'}</span>
          </div>
          <div className="discovery-stat">
            <strong>{areas.length || 4}</strong>
            <span>Neighborhoods</span>
          </div>
          <div className="discovery-stat">
            <strong>{categories.length || 4}</strong>
            <span>Categories</span>
          </div>
        </div>
      </section>

      <section className="discovery-controls-card">
        <AreaSelector
          area={area}
          areas={areas}
          geoMessage={geoMessage}
          geoStatus={geoStatus}
          onAreaChange={setArea}
          onClearLocation={handleClearLocation}
          onRequestLocation={handleRequestLocation}
        />
        <DiscoveryFilters
          categories={categories}
          category={category}
          onCategoryChange={setCategory}
          onQueryChange={setQuery}
          query={query}
        />
      </section>

      <section className="discovery-results-section" aria-live="polite">
        <div className="discovery-results-header">
          <div>
            <h2>Local businesses near you</h2>
            <p>
              {area === 'all' ? 'Showing all neighborhoods' : `Filtered to ${area}`}
              {category !== 'all' ? ` · ${category}` : ''}
            </p>
          </div>
          {hasFilters && (
            <button
              className="button button-outline discovery-reset-btn"
              onClick={resetAllFilters}
              type="button"
            >
              Clear filters
            </button>
          )}
        </div>

        {loading ? (
          <div className="state-panel" role="status">
            <span className="loader" />
            <p>Scanning nearby neighborhoods…</p>
          </div>
        ) : error ? (
          <div className="state-panel state-error" role="alert">
            <h3>Nearby discovery hit a snag.</h3>
            <p>{error}</p>
            <button className="button button-outline" onClick={loadDiscovery} type="button">
              Try again
            </button>
          </div>
        ) : results.length > 0 ? (
          <div className="discovery-grid">
            {results.map((business, index) => (
              <BusinessResultCard
                business={business}
                index={index}
                key={business.businessId || business._id}
              />
            ))}
          </div>
        ) : (
          <div className="state-panel">
            <span className="empty-icon" aria-hidden="true">⌖</span>
            <h3>No businesses match these filters yet.</h3>
            <p>Try widening your neighborhood or clearing the search term.</p>
            {hasFilters ? (
              <button className="button button-primary" onClick={resetAllFilters} type="button">
                Show all nearby shops
              </button>
            ) : (
              <Link className="button button-primary" to="/register-business">
                Register the first local shop
              </Link>
            )}
          </div>
        )}
      </section>
    </main>
  );
}

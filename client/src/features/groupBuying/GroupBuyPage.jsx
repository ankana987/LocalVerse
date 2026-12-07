import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../../services/api.js';
import CreateGroupBuyForm from './CreateGroupBuyForm';
import GroupBuyCard from './GroupBuyCard';
import { listGroupBuys } from './groupBuyApi';
import './GroupBuyPage.css';

function CommunitySymbol({ className }) {
  return (
    <svg className={className} viewBox="0 0 96 76" fill="none" aria-hidden="true">
      <circle cx="48" cy="21" r="11" fill="currentColor" />
      <circle cx="20" cy="30" r="8" fill="currentColor" opacity=".8" />
      <circle cx="76" cy="30" r="8" fill="currentColor" opacity=".8" />
      <path d="M25 67c0-14 10-25 23-25s23 11 23 25v3H25v-3Z" fill="currentColor" />
      <path d="M2 66c0-11 7-20 17-20 5 0 9 2 12 6-5 5-8 12-8 20H2v-6Zm92 0c0-11-7-20-17-20-5 0-9 2-12 6 5 5 8 12 8 20h21v-6Z" fill="currentColor" opacity=".8" />
    </svg>
  );
}

function MarketStall({ className }) {
  return (
    <svg className={className} viewBox="0 0 160 148" fill="none" aria-hidden="true">
      <path d="M20 53 31 22h98l11 31H20Z" fill="var(--stall-roof)" />
      <path d="M20 52h120c0 12-14 16-23 6-8 11-22 11-30 0-8 11-22 11-30 0-9 10-23 6-23-6h-14Z" fill="var(--stall-awning)" />
      <path d="M32 57h96v73H32V57Z" fill="var(--stall-body)" />
      <path d="M42 67h76v63H42V67Z" fill="#FFF8EC" />
      <path d="M48 75h64v8H48v-8Zm0 14h64v3H48v-3Z" fill="var(--stall-roof)" opacity=".8" />
      <path d="M53 125V98a13 13 0 0 1 26 0v27H53Z" fill="var(--stall-body)" />
      <path d="M87 125V98a13 13 0 0 1 26 0v27H87Z" fill="var(--stall-body)" />
      <path d="M27 130h106" stroke="#8E5749" strokeWidth="4" strokeLinecap="round" />
      <circle cx="66" cy="108" r="3" fill="#FFE9A7" />
      <circle cx="100" cy="108" r="3" fill="#FFE9A7" />
    </svg>
  );
}

function MarketHero({ activeCount, offerCount }) {
  return (
    <section className="group-buy-hero">
      <div className="group-buy-hero-copy">
        <Link className="back-link" to="/island" style={{ marginBottom: '12px' }}>
          <span aria-hidden="true">←</span> Back to 3D World
        </Link>
        <span className="market-eyebrow">
          <span className="market-eyebrow-icon"><CommunitySymbol /></span>
          Neighbors make good things happen
        </span>
        <h1>Little shops.<br /><em>Big together</em> energy.</h1>
        <p>
          Rally your neighborhood around local finds. When we gather, everyone
          gets a little more of what they love.
        </p>
        <a className="market-hero-link" href="#community-offers">
          Explore the market <span aria-hidden="true">↓</span>
        </a>
        <div className="market-hero-numbers">
          <span><strong>{String(activeCount).padStart(2, '0')}</strong> open circles</span>
          <i aria-hidden="true" />
          <span><strong>{String(offerCount).padStart(2, '0')}</strong> local offers</span>
        </div>
      </div>

      <div className="market-illustration" aria-hidden="true">
        <div className="market-sun-glow" />
        <span className="market-particle particle-one">✦</span>
        <span className="market-particle particle-two">✧</span>
        <span className="market-particle particle-three">✦</span>
        <span className="market-particle particle-four">•</span>
        <span className="market-particle particle-five">•</span>
        <div className="market-community-orb">
          <CommunitySymbol />
          <span>Better<br />together</span>
        </div>
        <div className="market-stalls">
          <MarketStall className="market-stall stall-left" />
          <MarketStall className="market-stall stall-right" />
          <MarketStall className="market-stall stall-center" />
        </div>
        <div className="market-ground" />
      </div>

      <div className="market-hero-footer">
        <span>Local makers, shared joy</span>
        <span>Gather · Share · Grow</span>
      </div>
    </section>
  );
}

export default function GroupBuyPage({ products: providedProducts }) {
  const [offers, setOffers] = useState([]);
  const [fetchedProducts, setFetchedProducts] = useState([]);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [productsLoading, setProductsLoading] = useState(!providedProducts);
  const [productsError, setProductsError] = useState('');
  const products = providedProducts ?? fetchedProducts;
  const activeCount = offers.filter((offer) => offer.status === 'ACTIVE').length;

  useEffect(() => {
    if (providedProducts !== undefined) return undefined;

    let active = true;
    getProducts()
      .then((result) => {
        if (active) {
          setFetchedProducts(result);
          setProductsError('');
        }
      })
      .catch((requestError) => {
        if (active) setProductsError(requestError.message);
      })
      .finally(() => {
        if (active) setProductsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [providedProducts]);

  const fetchOffers = useCallback(async () => {
    try {
      return { offers: await listGroupBuys(status ? { status } : {}), error: '' };
    } catch (requestError) {
      return { offers: [], error: requestError.message };
    }
  }, [status]);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    const result = await fetchOffers();
    setOffers(result.offers);
    setError(result.error);
    setLoading(false);
  }, [fetchOffers]);

  useEffect(() => {
    let active = true;
    fetchOffers().then((result) => {
      if (active) {
        setOffers(result.offers);
        setError(result.error);
        setLoading(false);
      }
    });

    return () => {
      active = false;
    };
  }, [fetchOffers]);

  return (
    <main className="page-main group-buy-page">
      <MarketHero activeCount={activeCount} offerCount={offers.length} />

      <div className="market-layout">
        <section className="market-offers" id="community-offers">
          <div className="market-section-heading">
            <div>
              <span className="market-section-kicker">Good deals travel farther together</span>
              <h2>Gather your neighbors.</h2>
            </div>
            <label className="market-filter">
              <span>Show</span>
              <select
                aria-label="Filter group offers by status"
                value={status}
                onChange={(event) => {
                  setLoading(true);
                  setError('');
                  setStatus(event.target.value);
                }}
              >
                <option value="">All offers</option>
                {['ACTIVE', 'COMPLETED', 'EXPIRED', 'CANCELLED'].map((offerStatus) => (
                  <option key={offerStatus} value={offerStatus}>
                    {offerStatus.charAt(0) + offerStatus.slice(1).toLowerCase()}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {loading && (
            <div className="market-state" role="status">
              <span className="market-loader" />
              <p>Opening the neighborhood market…</p>
            </div>
          )}
          {error && (
            <div className="market-state market-state-error" role="alert">
              <span className="market-state-icon" aria-hidden="true">✦</span>
              <h3>The market is taking a little breather.</h3>
              <p>{error}</p>
              <button className="market-button market-button-soft" onClick={load} type="button">
                Try again
              </button>
            </div>
          )}
          {!loading && !error && offers.length === 0 && (
            <div className="market-state market-empty-state">
              <span className="market-state-icon" aria-hidden="true"><CommunitySymbol /></span>
              <h3>The first circle starts with you.</h3>
              <p>Start a group offer and invite your neighbors to shop local together.</p>
            </div>
          )}
          {!loading && !error && offers.length > 0 && (
            <div className="market-offer-grid">
              {offers.map((offer) => (
                <GroupBuyCard
                  key={offer._id}
                  offer={offer}
                  product={products.find((item) => String(item._id) === String(offer.productId))}
                  onChange={load}
                />
              ))}
            </div>
          )}
        </section>

        <aside className="market-sidebar">
          <CreateGroupBuyForm
            products={products}
            productsLoading={providedProducts === undefined && productsLoading}
            onCreated={load}
          />
          {productsError && <p className="market-products-error" role="alert">{productsError}</p>}

          <div className="market-how-card">
            <span className="market-how-spark" aria-hidden="true">✧</span>
            <span className="market-section-kicker">A little local magic</span>
            <h3>Good things grow in good company.</h3>
            <ol>
              <li><span>01</span> Pick a local product.</li>
              <li><span>02</span> Set a goal and a deadline.</li>
              <li><span>03</span> Gather your people.</li>
            </ol>
            <p>More neighbors. More shared joy. More love for local.</p>
          </div>
        </aside>
      </div>
    </main>
  );
}

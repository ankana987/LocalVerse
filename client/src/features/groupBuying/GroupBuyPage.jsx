import { useCallback, useEffect, useState } from 'react';
import { listGroupBuys } from './groupBuyApi';
import GroupBuyCard from './GroupBuyCard';
import CreateGroupBuyForm from './CreateGroupBuyForm';
import { getProducts } from '../../services/api.js';

export default function GroupBuyPage({ products: providedProducts }) {
  const [offers, setOffers] = useState([]);
  const [fetchedProducts, setFetchedProducts] = useState([]);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [productsLoading, setProductsLoading] = useState(!providedProducts);
  const [productsError, setProductsError] = useState('');
  const products = providedProducts ?? fetchedProducts;

  useEffect(() => {
    if (providedProducts !== undefined) return;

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
    <div>
      <h1>Group Buying</h1>
      <CreateGroupBuyForm products={products} onCreated={load} />
      {providedProducts === undefined && productsLoading && <p>Loading products...</p>}
      {productsError && <p role="alert">{productsError}</p>}
      <select value={status} onChange={(e) => {
        setLoading(true);
        setError('');
        setStatus(e.target.value);
      }}>
        <option value="">All</option>
        {['ACTIVE', 'COMPLETED', 'EXPIRED', 'CANCELLED'].map((s) => <option key={s}>{s}</option>)}
      </select>
      {loading && <p>Loading...</p>}
      {error && <p role="alert">{error} <button onClick={load}>Retry</button></p>}
      {!loading && !error && offers.length === 0 && <p>No offers found.</p>}
      {offers.map((o) => <GroupBuyCard key={o._id} offer={o} onChange={load} />)}
    </div>
  );
}

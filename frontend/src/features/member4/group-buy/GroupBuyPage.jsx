import { useCallback, useEffect, useState } from 'react';
import { listGroupBuys } from './groupBuyApi';
import GroupBuyCard from './GroupBuyCard';
import CreateGroupBuyForm from './CreateGroupBuyForm';

// products: shared product list from Member 2's API, passed by the parent.
export default function GroupBuyPage({ products = [] }) {
  const [offers, setOffers] = useState([]);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try { setOffers(await listGroupBuys(status ? { status } : {})); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }, [status]);

  useEffect(() => { load(); }, [load]);

  return (
    <div>
      <h1>Group Buying</h1>
      <CreateGroupBuyForm products={products} onCreated={load} />
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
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

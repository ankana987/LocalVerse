import { useState } from 'react';
import { joinGroupBuy } from './groupBuyApi';

// Status/progress come from the server; onChange re-fetches after joining.
export default function GroupBuyCard({ offer, onChange }) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  async function join() {
    if (busy) return;
    setBusy(true); setMsg('');
    try { await joinGroupBuy(offer._id); setMsg('Joined!'); onChange?.(); }
    catch (e) { setMsg(e.message); }
    finally { setBusy(false); }
  }

  return (
    <article>
      {/* TODO: show product/business names from Member 2's shared data (IDs only for now) */}
      <h3>Product: {offer.productId}</h3>
      <p>Seller: {offer.businessId}</p>
      <progress value={offer.currentQuantity} max={offer.targetQuantity} />
      <p>{offer.currentQuantity} / {offer.targetQuantity} joined</p>
      <p>Deadline: {new Date(offer.deadline).toLocaleString()}</p>
      <p>Status: {offer.status}</p>
      {offer.offerDetails && <p>{offer.offerDetails}</p>}
      <button onClick={join} disabled={offer.status !== 'ACTIVE' || busy}>{busy ? 'Joining...' : 'Join'}</button>
      {msg && <p role="alert">{msg}</p>}
      <small>Prototype group-buy. No payment is taken.</small>
    </article>
  );
}

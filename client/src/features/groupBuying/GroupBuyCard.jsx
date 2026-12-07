import { useState } from 'react';
import { joinGroupBuy } from './groupBuyApi';

export default function GroupBuyCard({ offer, product, onChange }) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const status = (offer.status || 'ACTIVE').toLowerCase();
  const currentQuantity = Number(offer.currentQuantity) || 0;
  const targetQuantity = Number(offer.targetQuantity) || 1;
  const progress = Math.min(100, Math.round((currentQuantity / targetQuantity) * 100));

  async function join() {
    if (busy) return;
    setBusy(true);
    setMsg('');
    try {
      await joinGroupBuy(offer._id);
      setMsg('You’re in! Thanks for showing up for local.');
      onChange?.();
    } catch (error) {
      setMsg(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="market-offer-card">
      <div className="market-product-art">
        {product?.image ? (
          <img src={product.image} alt="" />
        ) : (
          <span className="market-product-symbol" aria-hidden="true">✳</span>
        )}
        {product?.category && <span className="market-category-tag">{product.category}</span>}
        <span className={`market-status market-status-${status}`}>{status}</span>
      </div>

      <div className="market-offer-content">
        <span className="market-offer-kicker">A neighborhood group offer</span>
        <h3>{product?.name || 'A local favorite'}</h3>
        <p className="market-seller-line">From a LocalVerse neighborhood seller</p>
        {offer.offerDetails && <p className="market-offer-details">{offer.offerDetails}</p>}

        <div className="market-progress-copy">
          <span><strong>{currentQuantity}</strong> of {targetQuantity} neighbors</span>
          <span>{progress}%</span>
        </div>
        <progress
          className="market-progress"
          value={currentQuantity}
          max={targetQuantity}
          aria-label={`${currentQuantity} of ${targetQuantity} neighbors joined`}
        />

        <div className="market-offer-footer">
          <span className="market-deadline">
            <span aria-hidden="true">◷</span>
            {new Date(offer.deadline).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
          </span>
          <button
            className="market-button market-button-join"
            onClick={join}
            disabled={status !== 'active' || busy}
            type="button"
          >
            {busy ? 'Joining…' : status === 'active' ? 'Join this circle' : 'Offer closed'}
            {status === 'active' && !busy && <span aria-hidden="true">→</span>}
          </button>
        </div>
        {msg && <p className="market-card-message" role={msg.startsWith('You’re in') ? 'status' : 'alert'}>{msg}</p>}
      </div>
    </article>
  );
}

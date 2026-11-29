import { useState } from 'react';
import { createGroupBuy } from './groupBuyApi';

// products: [{_id, name, businessId}] from the shared product API (Member 2)
export default function CreateGroupBuyForm({ products = [], onCreated }) {
  const init = { productId: '', targetQuantity: '', deadline: '', offerDetails: '' };
  const [f, setF] = useState(init);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    const product = products.find((p) => p._id === f.productId);
    if (!product) return setErr('Select a product');
    if (!(Number(f.targetQuantity) > 0)) return setErr('Threshold must be greater than 0');
    if (!f.deadline || new Date(f.deadline) <= new Date()) return setErr('Deadline must be in the future');
    setBusy(true); setErr('');
    try {
      await createGroupBuy({
        productId: product._id, businessId: product.businessId,
        targetQuantity: Number(f.targetQuantity),
        deadline: new Date(f.deadline).toISOString(),
        offerDetails: f.offerDetails,
      });
      setF(init);
      onCreated?.();
    } catch (e2) { setErr(e2.message); }
    finally { setBusy(false); }
  }

  return (
    <form onSubmit={submit}>
      <h2>Create group offer</h2>
      <label>Product
        <select value={f.productId} onChange={set('productId')}>
          <option value="">Select...</option>
          {products.map((p) => <option key={p._id} value={p._id}>{p.name}</option>)}
        </select>
      </label>
      <label>People needed
        <input type="number" min="1" value={f.targetQuantity} onChange={set('targetQuantity')} />
      </label>
      <label>Deadline
        <input type="datetime-local" value={f.deadline} onChange={set('deadline')} />
      </label>
      <label>Offer terms
        <textarea value={f.offerDetails} onChange={set('offerDetails')} maxLength={500} />
      </label>
      {err && <p role="alert">{err}</p>}
      <button type="submit" disabled={busy}>{busy ? 'Creating...' : 'Create offer'}</button>
    </form>
  );
}

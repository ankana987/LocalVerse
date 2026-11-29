import { useState } from 'react';
import { createGroupBuy } from './groupBuyApi';

export default function CreateGroupBuyForm({ products = [], productsLoading = false, onCreated }) {
  const init = { productId: '', targetQuantity: '', deadline: '', offerDetails: '' };
  const [f, setF] = useState(init);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (key) => (event) => setF({ ...f, [key]: event.target.value });

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const product = products.find((item) => item._id === f.productId);
    if (!product) return setErr('Select a product');
    if (!(Number(f.targetQuantity) > 0)) return setErr('Threshold must be greater than 0');
    if (!f.deadline || new Date(f.deadline) <= new Date()) return setErr('Deadline must be in the future');
    setBusy(true);
    setErr('');
    try {
      await createGroupBuy({
        productId: product._id,
        businessId: product.businessId,
        targetQuantity: Number(f.targetQuantity),
        deadline: new Date(f.deadline).toISOString(),
        offerDetails: f.offerDetails,
      });
      setF(init);
      onCreated?.();
    } catch (requestError) {
      setErr(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="market-create-form" onSubmit={submit}>
      <div className="market-form-heading">
        <span className="market-form-icon" aria-hidden="true">✦</span>
        <div>
          <span className="market-section-kicker">Start a neighborhood moment</span>
          <h2>Make a group offer</h2>
        </div>
      </div>
      <p className="market-form-intro">Choose a local favorite and invite your community to reach a shared goal.</p>

      <label className="market-field">
        Product
        <select required value={f.productId} onChange={set('productId')} disabled={productsLoading || !products.length}>
          <option value="">{productsLoading ? 'Finding local products…' : 'Choose a product'}</option>
          {products.map((product) => (
            <option key={product._id} value={product._id}>{product.name}</option>
          ))}
        </select>
      </label>
      {!productsLoading && !products.length && (
        <p className="market-form-note">Add a product to your business storefront before starting an offer.</p>
      )}

      <div className="market-field-row">
        <label className="market-field">
          People to gather
          <input
            type="number"
            min="1"
            max="100000"
            required
            placeholder="e.g. 10"
            value={f.targetQuantity}
            onChange={set('targetQuantity')}
          />
        </label>
        <label className="market-field">
          Gather by
          <input type="datetime-local" required value={f.deadline} onChange={set('deadline')} />
        </label>
      </div>

      <label className="market-field">
        Offer details <span className="market-optional">(optional)</span>
        <textarea
          placeholder="Share the details neighbors should know"
          value={f.offerDetails}
          onChange={set('offerDetails')}
          maxLength={500}
          rows="3"
        />
      </label>
      {err && <p className="market-form-error" role="alert">{err}</p>}
      <button
        className="market-button market-button-primary"
        type="submit"
        disabled={busy || productsLoading || !products.length}
      >
        {busy ? 'Gathering your offer…' : 'Start a group offer'}
        <span aria-hidden="true">↗</span>
      </button>
      <p className="market-form-footnote">No payment is taken here. Offers are drafts for your community.</p>
    </form>
  );
}

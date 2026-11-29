import { useState } from 'react';
import { generateMarketingCopy } from './aiMarketingApi';

const EMPTY = { productName: '', productDetails: '', targetAudience: '', tone: '', offerDetails: '' };

// Optional props: productId, businessId from the shared product record
export default function AIMarketingPage({ productId, businessId }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [draft, setDraft] = useState(null);
  const [notice, setNotice] = useState('');

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function generate(e) {
    e?.preventDefault();
    if (loading) return;
    const errs = {};
    if (!form.productName.trim()) errs.productName = 'Product name is required';
    if (!form.productDetails.trim()) errs.productDetails = 'Product details are required';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true); setError(''); setNotice('');
    try {
      const d = await generateMarketingCopy({ ...form, ...(productId && { productId }), ...(businessId && { businessId }) });
      setDraft({ description: d.description, caption: d.caption, hashtags: d.hashtags || [] });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function copy(text) {
    try { await navigator.clipboard.writeText(text); setNotice('Copied'); }
    catch { setNotice('Copy failed'); }
  }

  const reset = () => { setDraft(null); setForm(EMPTY); setErrors({}); setError(''); setNotice(''); };

  return (
    <div>
      <h1>AI Marketing Assistant</h1>
      <form onSubmit={generate}>
        <label>Product name*
          <input value={form.productName} onChange={set('productName')} maxLength={120} />
        </label>
        {errors.productName && <p role="alert">{errors.productName}</p>}
        <label>Product details*
          <textarea value={form.productDetails} onChange={set('productDetails')} maxLength={1500} />
        </label>
        {errors.productDetails && <p role="alert">{errors.productDetails}</p>}
        <label>Target audience
          <input value={form.targetAudience} onChange={set('targetAudience')} maxLength={200} />
        </label>
        <label>Tone
          <select value={form.tone} onChange={set('tone')}>
            <option value="">Default</option>
            <option>friendly</option><option>premium</option><option>playful</option><option>concise</option>
          </select>
        </label>
        <label>Offer details (optional, never invented)
          <input value={form.offerDetails} onChange={set('offerDetails')} maxLength={500} />
        </label>
        <button type="submit" disabled={loading}>{loading ? 'Generating...' : draft ? 'Regenerate' : 'Generate'}</button>
        <button type="button" onClick={reset} disabled={loading}>Reset</button>
      </form>

      {error && <p role="alert">{error} <button onClick={generate}>Retry</button></p>}
      {!draft && !loading && !error && <p>No draft yet. Fill the form and generate.</p>}

      {draft && (
        <section>
          <p>AI draft — review before use. Nothing is published automatically.</p>
          <label>Description
            <textarea value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} />
          </label>
          <button onClick={() => copy(draft.description)}>Copy description</button>
          <label>Caption
            <textarea value={draft.caption} onChange={(e) => setDraft({ ...draft, caption: e.target.value })} />
          </label>
          <button onClick={() => copy(draft.caption)}>Copy caption</button>
          <label>Hashtags (space separated)
            <input value={draft.hashtags.join(' ')} onChange={(e) => setDraft({ ...draft, hashtags: e.target.value.split(/\s+/).filter(Boolean) })} />
          </label>
          <button onClick={() => copy(draft.hashtags.join(' '))}>Copy hashtags</button>
          {notice && <p>{notice}</p>}
        </section>
      )}
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getProducts } from '../../services/api.js';
import { generateMarketingCopy } from './aiMarketingApi';
import './AIMarketingPage.css';

const EMPTY = {
  productName: '',
  productDetails: '',
  targetAudience: '',
  tone: '',
  offerDetails: '',
};

function SparkleMark() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M32 4c3.7 14.5 8.5 19.3 28 28-19.5 8.7-24.3 13.5-28 28C28.3 45.5 23.5 40.7 4 32 23.5 23.3 28.3 18.5 32 4Z" fill="currentColor" />
      <circle cx="52" cy="12" r="4" fill="currentColor" opacity=".7" />
      <circle cx="12" cy="52" r="3" fill="currentColor" opacity=".65" />
    </svg>
  );
}

function BrainMark() {
  return (
    <svg className="ai-brain-mark" viewBox="0 0 120 112" fill="none" aria-hidden="true">
      <path d="M60 23c-7-10-22-9-26 2-12-2-19 12-12 21-10 8-6 24 6 27-1 12 13 18 23 10 3 8 9 10 15 7V23Z" fill="currentColor" />
      <path d="M60 23c7-10 22-9 26 2 12-2 19 12 12 21 10 8 6 24-6 27 1 12-13 18-23 10-3 8-9 10-15 7V23Z" fill="currentColor" />
      <path d="M60 23v67M38 31c9 1 13 9 9 17M28 50c10-3 17 3 15 12m6 5c-7 4-8 11-3 17m36-53c-9 1-13 9-9 17m19 1c-10-3-17 3-15 12m-6 5c7 4 8 11 3 17" stroke="#FFF8BE" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export default function AIMarketingPage({ productId, businessId }) {
  const [searchParams] = useSearchParams();
  const initialProductId = productId || searchParams.get('productId') || '';
  const initialBusinessId = businessId || searchParams.get('businessId') || '';

  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState('');
  const [selectedProductId, setSelectedProductId] = useState(initialProductId);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [draft, setDraft] = useState(null);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;
    getProducts()
      .then((result) => {
        if (!active) return;
        setProducts(result);
        if (initialProductId) {
          const matched = result.find((item) => item._id === initialProductId);
          if (matched) {
            setSelectedProductId(matched._id);
            setForm((current) => ({
              ...current,
              productName: current.productName || matched.name || '',
              productDetails: current.productDetails || matched.description || '',
            }));
          }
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
  }, [initialProductId]);

  const set = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
  };

  function chooseProduct(event) {
    const nextId = event.target.value;
    setSelectedProductId(nextId);
    const product = products.find((item) => item._id === nextId);
    if (product) {
      setForm((current) => ({
        ...current,
        productName: product.name || '',
        productDetails: product.description || '',
      }));
    }
  }

  async function generate(event) {
    event?.preventDefault();
    if (loading) return;

    const nextErrors = {};
    if (!form.productName.trim()) nextErrors.productName = 'Product name is required';
    if (!form.productDetails.trim()) nextErrors.productDetails = 'Product details are required';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const selectedProduct = products.find((item) => item._id === selectedProductId);
    setLoading(true);
    setError('');
    setNotice('');
    try {
      const result = await generateMarketingCopy({
        ...form,
        ...((productId || selectedProduct?._id) && { productId: productId || selectedProduct._id }),
        ...((initialBusinessId || selectedProduct?.businessId) && {
          businessId: initialBusinessId || selectedProduct.businessId,
        }),
      });
      setDraft({
        description: result.description,
        caption: result.caption,
        hashtags: result.hashtags || [],
        disclaimer: result.disclaimer,
      });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      setNotice('Copied to clipboard');
    } catch {
      setNotice('Clipboard access is unavailable in this browser.');
    }
  }

  function reset() {
    setDraft(null);
    setForm(EMPTY);
    setSelectedProductId('');
    setErrors({});
    setError('');
    setNotice('');
  }

  function editDraft(key, value) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  return (
    <main className="page-main ai-marketing-page">
      <section className="ai-marketing-hero">
        <div className="ai-marketing-hero-copy">
          <Link className="back-link" to="/island" style={{ marginBottom: '10px' }}>
            <span aria-hidden="true">←</span> Back to 3D World
          </Link>
          <span className="ai-marketing-eyebrow">
            <span className="ai-marketing-eyebrow-icon"><SparkleMark /></span>
            A little spark for your next big idea
          </span>
          <h1>Tell your story.<br /><em>Let it shine.</em></h1>
          <p>
            Turn the details you share into thoughtful product copy, social
            captions, and hashtags made for your local community.
          </p>
          <div className="ai-marketing-promise">
            <span aria-hidden="true">✦</span>
            Your words stay yours. Every result is an editable draft.
          </div>
        </div>
        <div className="ai-marketing-art" aria-hidden="true">
          <div className="ai-art-halo" />
          <span className="ai-energy-trail ai-energy-trail-one" />
          <span className="ai-energy-trail ai-energy-trail-two" />
          <span className="ai-crystal ai-crystal-one" />
          <span className="ai-crystal ai-crystal-two" />
          <span className="ai-art-spark ai-art-spark-one">✦</span>
          <span className="ai-art-spark ai-art-spark-two">✧</span>
          <span className="ai-art-spark ai-art-spark-three">•</span>
          <div className="ai-brain-orb">
            <BrainMark />
            <span className="ai-brain-label">CREATIVE AI</span>
          </div>
          <div className="ai-holo-panel ai-holo-panel-main">
            <span className="ai-holo-panel-kicker">STORY SPARK</span>
            <strong>Made for local.</strong>
            <span className="ai-holo-panel-line" />
            <span className="ai-holo-panel-line ai-holo-panel-line-short" />
            <span className="ai-holo-panel-tag">✦ Ready to bloom</span>
          </div>
          <div className="ai-holo-panel ai-holo-panel-caption">
            <span className="ai-holo-panel-kicker">CAPTION IDEA</span>
            <strong>Your next favorite<br />starts right here.</strong>
            <span className="ai-holo-panel-shimmer" />
          </div>
        </div>
      </section>

      <div className="ai-marketing-workspace">
        <section className="ai-marketing-form-card">
          <div className="ai-marketing-card-heading">
            <span className="ai-marketing-card-icon" aria-hidden="true"><SparkleMark /></span>
            <div>
              <span className="ai-marketing-section-kicker">Your product, your voice</span>
              <h2>Make something lovely.</h2>
            </div>
          </div>
          <p className="ai-marketing-intro">
            Choose a saved product or add a few details. We’ll shape them into
            copy without adding claims you didn’t provide.
          </p>

          <form onSubmit={generate}>
            <label className="ai-marketing-field">
              Start with a saved product <span>(optional)</span>
              <select value={selectedProductId} onChange={chooseProduct}>
                <option value="">
                  {productsLoading ? 'Loading your products…' : 'Enter details manually'}
                </option>
                {products.map((product) => (
                  <option key={product._id} value={product._id}>{product.name}</option>
                ))}
              </select>
            </label>
            {productsError && (
              <p className="ai-marketing-products-note" role="status">
                Saved products aren’t available right now; you can still enter the details below.
              </p>
            )}

            <label className="ai-marketing-field">
              Product name <span className="required-mark">*</span>
              <input
                value={form.productName}
                onChange={set('productName')}
                maxLength={120}
                required
                aria-invalid={Boolean(errors.productName)}
                placeholder="What are you sharing with the world?"
              />
            </label>
            {errors.productName && <p className="ai-marketing-field-error" role="alert">{errors.productName}</p>}

            <label className="ai-marketing-field">
              Product details <span className="required-mark">*</span>
              <textarea
                value={form.productDetails}
                onChange={set('productDetails')}
                maxLength={1500}
                rows="4"
                required
                aria-invalid={Boolean(errors.productDetails)}
                placeholder="Materials, flavor, process, or details you want customers to know"
              />
            </label>
            {errors.productDetails && <p className="ai-marketing-field-error" role="alert">{errors.productDetails}</p>}

            <div className="ai-marketing-field-row">
              <label className="ai-marketing-field">
                Who is it for?
                <input
                  value={form.targetAudience}
                  onChange={set('targetAudience')}
                  maxLength={200}
                  placeholder="e.g. weekend bakers"
                />
              </label>
              <label className="ai-marketing-field">
                Mood
                <select value={form.tone} onChange={set('tone')}>
                  <option value="">Warm and friendly</option>
                  <option value="friendly">Friendly</option>
                  <option value="premium">Premium</option>
                  <option value="playful">Playful</option>
                  <option value="concise">Concise</option>
                </select>
              </label>
            </div>

            <label className="ai-marketing-field">
              Offer details <span>(optional, only if confirmed)</span>
              <input
                value={form.offerDetails}
                onChange={set('offerDetails')}
                maxLength={500}
                placeholder="Share an offer you can verify"
              />
            </label>

            <div className="ai-marketing-actions">
              <button className="ai-marketing-button ai-marketing-button-primary" type="submit" disabled={loading}>
                {loading ? 'Gathering a little magic…' : draft ? 'Create another draft' : 'Generate my draft'}
                <span aria-hidden="true">✦</span>
              </button>
              <button className="ai-marketing-button ai-marketing-button-quiet" type="button" onClick={reset} disabled={loading}>
                Reset
              </button>
            </div>
            <p className="ai-marketing-footnote">AI-generated copy is a draft. Review every detail before publishing.</p>
          </form>
        </section>

        <aside className="ai-marketing-preview">
          <div className="ai-marketing-preview-heading">
            <span className="ai-marketing-preview-icon" aria-hidden="true"><SparkleMark /></span>
            <div>
              <span className="ai-marketing-section-kicker">Your little launchpad</span>
              <h2>Marketing drafts</h2>
            </div>
          </div>

          {loading && (
            <div className="ai-marketing-preview-state" role="status">
              <span className="ai-marketing-loader" />
              <p>Gathering your product details into a story…</p>
            </div>
          )}
          {error && (
            <div className="ai-marketing-error" role="alert">
              <strong>We couldn’t make that draft yet.</strong>
              <p>{error}</p>
              <button className="ai-marketing-button ai-marketing-button-quiet" type="button" onClick={() => generate()}>
                Try again
              </button>
            </div>
          )}
          {!draft && !loading && !error && (
            <div className="ai-marketing-preview-state">
              <span className="ai-marketing-empty-mark"><SparkleMark /></span>
              <h3>Your next bright idea starts here.</h3>
              <p>Fill in your product details and your editable marketing drafts will appear here.</p>
            </div>
          )}

          {draft && (
            <div className="ai-marketing-drafts">
              <p className="ai-marketing-draft-note">
                <span aria-hidden="true">✦</span>
                {draft.disclaimer || 'AI-generated draft — review before publishing.'}
              </p>
              <label className="ai-marketing-field">
                Product description
                <textarea
                  value={draft.description}
                  onChange={(event) => editDraft('description', event.target.value)}
                  rows="5"
                />
              </label>
              <button className="ai-marketing-copy-button" type="button" onClick={() => copy(draft.description)}>
                Copy description <span aria-hidden="true">↗</span>
              </button>

              <label className="ai-marketing-field">
                Social caption
                <textarea
                  value={draft.caption}
                  onChange={(event) => editDraft('caption', event.target.value)}
                  rows="4"
                />
              </label>
              <button className="ai-marketing-copy-button" type="button" onClick={() => copy(draft.caption)}>
                Copy caption <span aria-hidden="true">↗</span>
              </button>

              <label className="ai-marketing-field">
                Hashtags <span>(space separated)</span>
                <input
                  value={draft.hashtags.join(' ')}
                  onChange={(event) => editDraft('hashtags', event.target.value.split(/\s+/).filter(Boolean))}
                />
              </label>
              <button className="ai-marketing-copy-button" type="button" onClick={() => copy(draft.hashtags.join(' '))}>
                Copy hashtags <span aria-hidden="true">↗</span>
              </button>
              {notice && <p className="ai-marketing-copy-notice" role="status">{notice}</p>}
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}

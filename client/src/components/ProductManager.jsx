import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  addProduct,
  deleteProduct,
  getBusinessProducts,
  updateProduct,
} from '../services/api.js'

const emptyForm = {
  name: '',
  price: '',
  category: '',
  description: '',
  image: '',
  availability: true,
}

function ProductManager({ businessId }) {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingProduct, setEditingProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [busyProductId, setBusyProductId] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadProducts() {
      try {
        const results = await getBusinessProducts(businessId)
        if (active) setProducts(results)
      } catch (requestError) {
        if (active) setError(requestError.message || 'Products could not be loaded.')
      } finally {
        if (active) setLoading(false)
      }
    }

    loadProducts()
    return () => {
      active = false
    }
  }, [businessId])

  function updateField(event) {
    const { name, value, type, checked } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  function resetForm() {
    setForm(emptyForm)
    setEditingProduct(null)
    setError('')
  }

  function beginEdit(product) {
    setEditingProduct(product)
    setForm({
      name: product.name || '',
      price: String(product.price ?? ''),
      category: product.category || '',
      description: product.description || '',
      image: product.image || '',
      availability: product.availability !== false,
    })
    setError('')
    document.getElementById('product-form-heading')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setError('')

    const productData = {
      name: form.name.trim(),
      price: Number(form.price),
      category: form.category.trim(),
      description: form.description.trim(),
      image: form.image.trim(),
      availability: form.availability,
    }

    try {
      if (editingProduct) {
        const updatedProduct = await updateProduct(editingProduct._id, productData)
        setProducts((current) =>
          current.map((product) => (product._id === updatedProduct._id ? updatedProduct : product)),
        )
      } else {
        const newProduct = await addProduct(businessId, productData)
        setProducts((current) => [newProduct, ...current])
      }
      resetForm()
    } catch (requestError) {
      setError(requestError.message || 'The product could not be saved.')
    } finally {
      setSaving(false)
    }
  }

  async function toggleAvailability(product) {
    setBusyProductId(product._id)
    setError('')
    try {
      const updatedProduct = await updateProduct(product._id, {
        availability: !product.availability,
      })
      setProducts((current) =>
        current.map((item) => (item._id === updatedProduct._id ? updatedProduct : item)),
      )
    } catch (requestError) {
      setError(requestError.message || 'Availability could not be updated.')
    } finally {
      setBusyProductId('')
    }
  }

  async function removeProduct(product) {
    if (!window.confirm(`Remove "${product.name}" from this storefront?`)) return

    setBusyProductId(product._id)
    setError('')
    try {
      await deleteProduct(product._id)
      setProducts((current) => current.filter((item) => item._id !== product._id))
      if (editingProduct?._id === product._id) resetForm()
    } catch (requestError) {
      setError(requestError.message || 'The product could not be deleted.')
    } finally {
      setBusyProductId('')
    }
  }

  return (
    <div className="product-manager">
      <section className="product-form-panel">
        <div className="product-form-heading">
          <span className="eyebrow">{editingProduct ? 'Update your listing' : 'Add something new'}</span>
          <h3 id="product-form-heading">{editingProduct ? 'Edit product' : 'Add a product'}</h3>
          <p>Give neighbors a peek at what you have in store.</p>
        </div>
        <form className="form-stack compact-form" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Product name <b>*</b></span>
            <input
              name="name"
              onChange={updateField}
              placeholder="e.g. Sourdough loaf"
              required
              value={form.name}
            />
          </label>
          <div className="form-row">
            <label className="form-field">
              <span>Price <b>*</b></span>
              <div className="price-input">
                <input
                  min="0"
                  name="price"
                  onChange={updateField}
                  placeholder="0.00"
                  required
                  step="0.01"
                  type="number"
                  value={form.price}
                />
              </div>
            </label>
            <label className="form-field">
              <span>Category</span>
              <input
                name="category"
                onChange={updateField}
                placeholder="e.g. Bakery"
                value={form.category}
              />
            </label>
          </div>
          <label className="form-field">
            <span>Description</span>
            <textarea
              name="description"
              onChange={updateField}
              placeholder="What makes it special?"
              rows="3"
              value={form.description}
            />
          </label>
          <label className="form-field">
            <span>Image URL</span>
            <input
              name="image"
              onChange={updateField}
              placeholder="https://…"
              type="url"
              value={form.image}
            />
          </label>
          <label className="availability-check">
            <input
              checked={form.availability}
              name="availability"
              onChange={updateField}
              type="checkbox"
            />
            <span className="custom-check" aria-hidden="true" />
            <span>
              <strong>Available now</strong>
              <small>Let customers know it’s in stock.</small>
            </span>
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="product-form-actions">
            <button className="button button-primary submit-button" disabled={saving} type="submit">
              {saving ? 'Saving…' : editingProduct ? 'Save product' : 'Add to storefront'}
              {!saving && <span aria-hidden="true">{editingProduct ? '✓' : '↗'}</span>}
            </button>
            {editingProduct && (
              <button className="text-button" onClick={resetForm} type="button">Cancel edit</button>
            )}
          </div>
        </form>
      </section>

      <section className="catalog-panel" aria-label="Product catalog">
        <div className="catalog-heading">
          <div>
            <h3>Your catalog</h3>
            <p>{products.length} {products.length === 1 ? 'item' : 'items'}</p>
          </div>
          <span className="catalog-spark" aria-hidden="true">✳</span>
        </div>

        {loading ? (
          <div className="state-panel compact-state" role="status">
            <span className="loader" />
            <p>Gathering the good stuff…</p>
          </div>
        ) : products.length > 0 ? (
          <div className="product-grid">
            {products.map((product) => (
              <article className={`product-card${product.availability ? '' : ' product-unavailable'}`} key={product._id}>
                <div className="product-image">
                  {product.image ? (
                    <img alt="" loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none' }} src={product.image} />
                  ) : (
                    <span aria-hidden="true">✳</span>
                  )}
                  <span className={`availability-pill${product.availability ? '' : ' is-unavailable'}`}>
                    <i /> {product.availability ? 'Available' : 'Out of stock'}
                  </span>
                </div>
                <div className="product-card-body">
                  <div className="product-card-topline">
                    <span className="product-category">{product.category || 'From the shop'}</span>
                    <strong className="product-price">
                      {new Intl.NumberFormat(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      }).format(product.price)}
                    </strong>
                  </div>
                  <h4>{product.name}</h4>
                  <p>{product.description || 'A little something from this local business.'}</p>
                  <div className="product-card-actions">
                    <button
                      className="text-button"
                      disabled={busyProductId === product._id}
                      onClick={() => toggleAvailability(product)}
                      type="button"
                    >
                      {product.availability ? 'Mark unavailable' : 'Mark available'}
                    </button>
                    <Link
                      className="text-button"
                      to={`/ai-marketing?productId=${product._id}&businessId=${businessId}`}
                    >
                      AI Copy ✦
                    </Link>
                    <div className="product-icon-actions">
                      <button
                        aria-label={`Edit ${product.name}`}
                        className="icon-button"
                        disabled={busyProductId === product._id}
                        onClick={() => beginEdit(product)}
                        type="button"
                      >
                        ✎
                      </button>
                      <button
                        aria-label={`Delete ${product.name}`}
                        className="icon-button icon-button-danger"
                        disabled={busyProductId === product._id}
                        onClick={() => removeProduct(product)}
                        type="button"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="state-panel compact-state">
            <span className="empty-icon" aria-hidden="true">✳</span>
            <h3>Your catalog starts here.</h3>
            <p>Add your first product and give neighbors something to discover.</p>
          </div>
        )}
      </section>
    </div>
  )
}

export default ProductManager

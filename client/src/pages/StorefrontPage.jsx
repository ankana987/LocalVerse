import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductManager from '../components/ProductManager.jsx'
import { getBusinessById, updateBusiness } from '../services/api.js'

const editableFields = ['name', 'category', 'area', 'address', 'contact', 'description']

function StorefrontPage() {
  const { id } = useParams()
  const [business, setBusiness] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({})
  const [saving, setSaving] = useState(false)
  const [editError, setEditError] = useState('')

  useEffect(() => {
    let active = true

    async function loadBusiness() {
      setLoading(true)
      setError('')
      try {
        const result = await getBusinessById(id)
        if (active) setBusiness(result)
      } catch (requestError) {
        if (active) setError(requestError.message || 'This storefront could not be loaded.')
      } finally {
        if (active) setLoading(false)
      }
    }

    loadBusiness()
    return () => {
      active = false
    }
  }, [id])

  function openEditor() {
    setEditForm(
      Object.fromEntries(editableFields.map((field) => [field, business[field] || ''])),
    )
    setEditError('')
    setIsEditing(true)
  }

  function updateField(event) {
    setEditForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function handleSave(event) {
    event.preventDefault()
    setSaving(true)
    setEditError('')
    try {
      const updatedBusiness = await updateBusiness(id, editForm)
      setBusiness(updatedBusiness)
      setIsEditing(false)
    } catch (requestError) {
      setEditError(requestError.message || 'Your changes could not be saved.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <main className="page-main">
        <div className="state-panel" role="status"><span className="loader" /><p>Opening storefront…</p></div>
      </main>
    )
  }

  if (error || !business) {
    return (
      <main className="page-main narrow-page">
        <div className="state-panel state-error" role="alert">
          <span className="eyebrow">Storefront unavailable</span>
          <h1>We couldn’t find this business.</h1>
          <p>{error || 'It may have moved or been removed.'}</p>
          <Link className="button button-primary" to="/storefront">Back to storefronts</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="page-main storefront-page">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', marginBottom: '8px' }}>
        <Link className="back-link storefront-back" to="/island">
          <span aria-hidden="true">←</span> Back to 3D World
        </Link>
        <Link className="back-link storefront-back" to="/storefront">
          <span aria-hidden="true">←</span> All storefronts
        </Link>
      </div>

      <section className="storefront-hero">
        <div className="storefront-art" aria-hidden="true">
          <div className="storefront-art-orbit" />
          <span className="storefront-art-star">✳</span>
          <span className="storefront-art-dot" />
          <span className="storefront-art-caption">LOCAL / INDEPENDENT / YOURS</span>
        </div>
        <div className="storefront-copy">
          <span className="category-label">{business.category}</span>
          <h1>{business.name}</h1>
          <p className="storefront-lede">
            {business.description || 'A neighborhood business, right here in your LocalVerse.'}
          </p>
          <div className="storefront-meta">
            <span><b aria-hidden="true">⌖</b> {business.area}</span>
            {business.address && <span><b aria-hidden="true">⌂</b> {business.address}</span>}
            {business.contact && <span><b aria-hidden="true">↗</b> {business.contact}</span>}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <button className="button button-outline edit-business-button" onClick={openEditor} type="button">
              <span aria-hidden="true">✎</span> Edit business
            </button>
            <Link className="button button-primary" to={`/ai-marketing?businessId=${business._id}`}>
              <span aria-hidden="true">✦</span> AI Marketing Copy
            </Link>
          </div>
        </div>
      </section>

      <section className="storefront-products">
        <div className="section-heading product-heading">
          <div>
            <span className="eyebrow">Made, found, or gathered nearby</span>
            <h2>From the storefront</h2>
          </div>
          <span className="product-heading-note">A little look at what’s on offer.</span>
        </div>
        <ProductManager businessId={business._id} key={business._id} />
      </section>

      {isEditing && (
        <div className="modal-backdrop">
          <section aria-labelledby="edit-business-title" aria-modal="true" className="modal-card" role="dialog">
            <div className="modal-heading">
              <div>
                <span className="eyebrow">Your storefront</span>
                <h2 id="edit-business-title">Edit business details</h2>
              </div>
              <button
                aria-label="Close edit business form"
                className="icon-button"
                onClick={() => setIsEditing(false)}
                type="button"
              >
                ×
              </button>
            </div>
            <form className="form-stack" onSubmit={handleSave}>
              <label className="form-field">
                <span>Business name <b>*</b></span>
                <input name="name" onChange={updateField} required value={editForm.name || ''} />
              </label>
              <div className="form-row">
                <label className="form-field">
                  <span>Category <b>*</b></span>
                  <input name="category" onChange={updateField} required value={editForm.category || ''} />
                </label>
                <label className="form-field">
                  <span>Area <b>*</b></span>
                  <input name="area" onChange={updateField} required value={editForm.area || ''} />
                </label>
              </div>
              <label className="form-field">
                <span>Street address</span>
                <input name="address" onChange={updateField} value={editForm.address || ''} />
              </label>
              <label className="form-field">
                <span>Contact phone or email</span>
                <input name="contact" onChange={updateField} value={editForm.contact || ''} />
              </label>
              <label className="form-field">
                <span>Description</span>
                <textarea
                  name="description"
                  onChange={updateField}
                  rows="3"
                  value={editForm.description || ''}
                />
              </label>
              {editError && <p className="form-error" role="alert">{editError}</p>}
              <div className="form-actions">
                <button className="button button-outline" onClick={() => setIsEditing(false)} type="button">
                  Cancel
                </button>
                <button className="button button-primary" disabled={saving} type="submit">
                  {saving ? 'Saving…' : 'Save changes'}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  )
}

export default StorefrontPage

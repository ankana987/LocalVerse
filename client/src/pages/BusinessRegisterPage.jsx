import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createBusiness } from '../services/api.js'

const initialForm = {
  name: '',
  category: '',
  area: '',
  address: '',
  contact: '',
  description: '',
}

const categories = [
  'Food & drink',
  'Grocery & market',
  'Fashion & accessories',
  'Home & living',
  'Health & wellness',
  'Arts & crafts',
  'Services',
  'Other',
]

function BusinessRegisterPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const business = await createBusiness(form)
      navigate(`/business/${business._id}`)
    } catch (requestError) {
      const fieldErrors = requestError.details
        ? Object.values(requestError.details).join(' ')
        : ''
      setError(fieldErrors || requestError.message || 'Your business could not be registered.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="page-main register-page">
      <div className="register-intro">
        <Link className="back-link" to="/">
          <span aria-hidden="true">←</span> Back to the directory
        </Link>
        <span className="eyebrow">For the people behind the places</span>
        <h1>Let your neighbors <em>find you.</em></h1>
        <p>
          Set up your free storefront and give your community a closer look at
          what makes your business special.
        </p>
        <div className="register-aside">
          <span className="register-aside-icon" aria-hidden="true">✳</span>
          <p>
            <strong>Made for local.</strong>
            <br />
            No big setup. Just the details that help people find your door.
          </p>
        </div>
      </div>

      <section className="form-card">
        <div className="form-card-heading">
          <span className="form-step">YOUR STOREFRONT <span>01 / 01</span></span>
          <h2>Tell us about your business</h2>
          <p>Start with the details your neighbors need to know.</p>
        </div>

        <form className="form-stack" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Business name <b>*</b></span>
            <input
              autoComplete="organization"
              name="name"
              onChange={updateField}
              placeholder="e.g. Sunday Market"
              required
              value={form.name}
            />
          </label>

          <div className="form-row">
            <label className="form-field">
              <span>Category <b>*</b></span>
              <select name="category" onChange={updateField} required value={form.category}>
                <option disabled value="">Choose a category</option>
                {categories.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </label>
            <label className="form-field">
              <span>Neighborhood or area <b>*</b></span>
              <input
                autoComplete="address-level2"
                name="area"
                onChange={updateField}
                placeholder="e.g. Riverside"
                required
                value={form.area}
              />
            </label>
          </div>

          <label className="form-field">
            <span>Street address</span>
            <input
              autoComplete="street-address"
              name="address"
              onChange={updateField}
              placeholder="Street, city, and postcode"
              value={form.address}
            />
          </label>

          <label className="form-field">
            <span>Contact phone or email</span>
            <input
              autoComplete="email"
              name="contact"
              onChange={updateField}
              placeholder="How can customers reach you?"
              value={form.contact}
            />
          </label>

          <label className="form-field">
            <span>A few words about your business</span>
            <textarea
              name="description"
              onChange={updateField}
              placeholder="What do you make, sell, or do?"
              rows="4"
              value={form.description}
            />
          </label>

          {error && <p className="form-error" role="alert">{error}</p>}

          <button className="button button-primary submit-button" disabled={submitting} type="submit">
            {submitting ? 'Creating your storefront…' : 'Create my storefront'}
            {!submitting && <span aria-hidden="true">↗</span>}
          </button>
          <p className="form-footnote">By continuing, you confirm these business details are accurate.</p>
        </form>
      </section>
    </main>
  )
}

export default BusinessRegisterPage

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { ISLAND_LOCATIONS } from '../features/island3d/index.js'
import './LoginPage.css'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login, register } = useAuth()
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'customer',
    area: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function switchMode(nextMode) {
    setMode(nextMode)
    setError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting) return
    setSubmitting(true)
    setError('')

    try {
      if (mode === 'login') {
        await login({
          email: form.email.trim(),
          password: form.password,
        })
      } else {
        await register({
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
          role: form.role,
          area: form.area.trim(),
        })
      }
      navigate('/island', { replace: true })
    } catch (requestError) {
      setError(requestError.message || 'Authentication failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  async function loginWithDemo(email) {
    if (submitting) return
    setMode('login')
    setForm((current) => ({ ...current, email, password: 'localverse123' }))
    setSubmitting(true)
    setError('')

    try {
      await login({ email, password: 'localverse123' })
      navigate('/island', { replace: true })
    } catch (requestError) {
      setError(
        requestError.message ||
          'Demo sign-in requires the LocalVerse backend and MongoDB connection.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="login-gate">
      <div className="login-gate-backdrop" aria-hidden="true">
        <span className="login-orb login-orb-emerald" />
        <span className="login-orb login-orb-purple" />
        <span className="login-orb login-orb-amber" />
      </div>

      <div className="login-gate-inner">
        <section className="login-showcase">
          <div className="login-brand-pill">
            <span className="login-brand-dot" />
            LocalVerse Virtual Marketplace
          </div>

          <h1>
            Step inside your <em>neighborhood</em> 3D world.
          </h1>
          <p className="login-lede">
            Sign in to explore the interactive 3D LocalVerse Island. Walk or sail
            between four dedicated marketplace shops—each opening its own live
            portal.
          </p>

          <div className="login-portals-grid" aria-label="Four shops inside the 3D world">
            {ISLAND_LOCATIONS.map((loc, index) => (
              <div className="login-portal-chip" key={loc.id}>
                <span
                  className="login-portal-dot"
                  style={{ background: loc.theme.primary, boxShadow: `0 0 12px ${loc.theme.glow}` }}
                />
                <div>
                  <small>Shop 0{index + 1}</small>
                  <strong>{loc.label}</strong>
                  <span>{loc.description}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="login-card" aria-label="Account sign in">
          <div className="login-tabs" role="tablist">
            <button
              aria-selected={mode === 'login'}
              className={`login-tab${mode === 'login' ? ' is-active' : ''}`}
              onClick={() => switchMode('login')}
              role="tab"
              type="button"
            >
              Sign in
            </button>
            <button
              aria-selected={mode === 'register'}
              className={`login-tab${mode === 'register' ? ' is-active' : ''}`}
              onClick={() => switchMode('register')}
              role="tab"
              type="button"
            >
              Create account
            </button>
          </div>

          <div className="login-card-header">
            <h2>{mode === 'login' ? 'Welcome back' : 'Join LocalVerse'}</h2>
            <p>
              {mode === 'login'
                ? 'Sign in to launch straight into the 3D Island world.'
                : 'Create your explorer or seller account to enter the 3D Island.'}
            </p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            {mode === 'register' && (
              <>
                <label className="login-field">
                  <span>Full name <b>*</b></span>
                  <input
                    autoComplete="name"
                    name="name"
                    onChange={updateField}
                    placeholder="e.g. Maya Lin"
                    required
                    value={form.name}
                  />
                </label>

                <div className="login-field-row">
                  <label className="login-field">
                    <span>I am joining as</span>
                    <select name="role" onChange={updateField} value={form.role}>
                      <option value="customer">Local Explorer / Shopper</option>
                      <option value="seller">Business Owner / Seller</option>
                    </select>
                  </label>
                  <label className="login-field">
                    <span>Neighborhood</span>
                    <input
                      name="area"
                      onChange={updateField}
                      placeholder="e.g. Riverside"
                      value={form.area}
                    />
                  </label>
                </div>
              </>
            )}

            <label className="login-field">
              <span>Email address <b>*</b></span>
              <input
                autoComplete="email"
                name="email"
                onChange={updateField}
                placeholder="you@example.com"
                required
                type="email"
                value={form.email}
              />
            </label>

            <label className="login-field">
              <span>Password <b>*</b></span>
              <input
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                minLength={6}
                name="password"
                onChange={updateField}
                placeholder={mode === 'login' ? 'Enter your password' : 'At least 6 characters'}
                required
                type="password"
                value={form.password}
              />
            </label>

            {error && (
              <p className="login-error" role="alert">
                {error}
              </p>
            )}

            <button className="login-submit" disabled={submitting} type="submit">
              {submitting
                ? 'Opening 3D World…'
                : mode === 'login'
                  ? 'Sign in & Enter 3D World'
                  : 'Create Account & Enter 3D World'}
              {!submitting && <span aria-hidden="true">→</span>}
            </button>
          </form>

          <div className="login-demo-box">
            <span>Quick demo access</span>
            <div className="login-demo-actions">
              <button
                disabled={submitting}
                onClick={() => loginWithDemo('demo@localverse.app')}
                type="button"
              >
                Explorer demo
              </button>
              <button
                disabled={submitting}
                onClick={() => loginWithDemo('seller@localverse.app')}
                type="button"
              >
                Seller demo
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

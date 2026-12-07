import { Navigate, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext.jsx'
import LoginPage from './pages/LoginPage.jsx'
import BusinessesListPage from './pages/BusinessesListPage.jsx'
import BusinessRegisterPage from './pages/BusinessRegisterPage.jsx'
import StorefrontPage from './pages/StorefrontPage.jsx'
import DiscoveryPage from './features/discovery/pages/DiscoveryPage.jsx'
import AIMarketingPage from './features/marketing/AIMarketingPage.jsx'
import GroupBuyPage from './features/groupBuying/GroupBuyPage.jsx'
import { IslandLandingPage } from './app/router.jsx'
import './App.css'

const copyrightYear = new Date().getFullYear()

function NotFoundPage() {
  return (
    <main className="page-main narrow-page">
      <div className="empty-state">
        <span className="eyebrow">Page not found</span>
        <h1>We couldn’t find that place.</h1>
        <p>Head back to the 3D Island and explore one of the four LocalVerse shops.</p>
        <NavLink className="button button-primary" to="/island">
          Back to 3D World
        </NavLink>
      </div>
    </main>
  )
}

function App() {
  const { user, loading, isAuthenticated, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const isRegisterRoute =
    location.pathname === '/register-business' || location.pathname === '/register'

  if (loading) {
    return (
      <div className="app-shell" style={{ display: 'grid', placeItems: 'center', minHeight: '100vh' }}>
        <div className="state-panel" role="status">
          <span className="loader" />
          <p>Opening LocalVerse…</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    )
  }

  const isIslandRoute = location.pathname === '/island'

  function handleLogout() {
    logout()
    navigate('/', { replace: true })
  }

  return (
    <div className={`app-shell${isRegisterRoute ? ' register-theme' : ''}`}>
      <header className="site-header">
        <div className="header-inner">
          <NavLink className="brand" to="/island" aria-label="LocalVerse 3D World">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none">
                <path d="M6 13h20v14H6zM4 13l2-7h20l2 7" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <path d="M4 13a4 4 0 0 0 8 0 4 4 0 0 0 8 0 4 4 0 0 0 8 0M12 27v-8h8v8" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="brand-copy">
              <strong>LocalVerse</strong>
              <small>Good things, close to home</small>
            </span>
          </NavLink>

          <nav className="main-nav" aria-label="Main navigation">
            <NavLink to="/island">3D World</NavLink>
            <NavLink className="nav-business-owner" to="/register-business">
              Register Shop
            </NavLink>
            <NavLink className="nav-storefront" to="/storefront">Storefront</NavLink>
            <NavLink className="nav-discovery" to="/discovery">Nearby Discovery</NavLink>
            <NavLink className="nav-group-buying" to="/group-buying">
              Group Buying
            </NavLink>
            <NavLink className="nav-ai-marketing" to="/ai-marketing">AI Marketing</NavLink>
          </nav>

          <div className="header-user-controls">
            <span className="user-pill" title={user?.email}>
              <span className="user-pill-dot" aria-hidden="true" />
              <span>{user?.name || 'Explorer'}</span>
            </span>
            <button className="button button-small button-outline logout-button" onClick={handleLogout} type="button">
              Log out
            </button>
          </div>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<Navigate to="/island" replace />} />
        <Route path="/login" element={<Navigate to="/island" replace />} />
        <Route path="/island" element={<IslandLandingPage />} />
        <Route path="/register-business" element={<BusinessRegisterPage />} />
        <Route path="/register" element={<BusinessRegisterPage />} />
        <Route path="/storefront" element={<BusinessesListPage />} />
        <Route path="/business/:id" element={<StorefrontPage />} />
        <Route path="/discovery" element={<DiscoveryPage />} />
        <Route path="/group-buying" element={<GroupBuyPage />} />
        <Route path="/ai-marketing" element={<AIMarketingPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      {!isIslandRoute && (
        <footer className="site-footer">
          <NavLink className="footer-brand" to="/island">
            LocalVerse
          </NavLink>
          <span>Rooted nearby. Made for everyone.</span>
          <span>© {copyrightYear} LocalVerse</span>
        </footer>
      )}
    </div>
  )
}

export default App

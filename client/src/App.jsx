import { NavLink, Route, Routes } from 'react-router-dom'
import BusinessesListPage from './pages/BusinessesListPage.jsx'
import BusinessRegisterPage from './pages/BusinessRegisterPage.jsx'
import StorefrontPage from './pages/StorefrontPage.jsx'
import { FeaturePlaceholder } from './components/common/FeaturePlaceholder.jsx'
import { IslandLandingPage } from './app/router.jsx'
import { DESTINATION_IDS } from './features/island3d/index.js'
import './App.css'

const copyrightYear = new Date().getFullYear()

function NotFoundPage() {
  return (
    <main className="page-main narrow-page">
      <div className="empty-state">
        <span className="eyebrow">Page not found</span>
        <h1>We couldn’t find that place.</h1>
        <p>Head back to the directory and discover a local favorite.</p>
        <NavLink className="button button-primary" to="/">
          Explore businesses
        </NavLink>
      </div>
    </main>
  )
}

function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <NavLink className="brand" to="/" aria-label="LocalVerse home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none">
                <path d="M5 22.5 15.8 5l11.3 17.5H5Z" fill="currentColor" />
                <path d="m11 22.5 5.2-8.3 5.4 8.3H11Z" fill="#F6F7F1" />
                <circle cx="23.8" cy="8" r="2.2" fill="#E5A45C" />
              </svg>
            </span>
            <span className="brand-copy">
              <strong>LocalVerse</strong>
              <small>Good things, close to home</small>
            </span>
          </NavLink>

          <nav className="main-nav" aria-label="Main navigation">
            <NavLink end to="/">
              Businesses
            </NavLink>
            <NavLink to="/island">3D Island</NavLink>
            <NavLink to="/register">For business owners</NavLink>
          </nav>
          <NavLink className="button button-small button-dark header-cta" to="/register">
            Add your business
            <span aria-hidden="true">↗</span>
          </NavLink>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<BusinessesListPage />} />
        <Route path="/register" element={<BusinessRegisterPage />} />
        <Route path="/business/:id" element={<StorefrontPage />} />
        <Route path="/island" element={<IslandLandingPage />} />
        <Route
          path="/group-buying"
          element={
            <FeaturePlaceholder
              title="Group Buying"
              owner="Owned by Member 4"
              locationId={DESTINATION_IDS.GROUP_BUYING}
              description="Collaborative bulk-discount group orders will be integrated here."
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <footer className="site-footer">
        <NavLink className="footer-brand" to="/">
          LocalVerse
        </NavLink>
        <span>Rooted nearby. Made for everyone.</span>
        <span>© {copyrightYear} LocalVerse</span>
      </footer>
    </div>
  )
}

export default App

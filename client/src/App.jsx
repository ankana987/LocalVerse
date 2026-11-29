import { NavLink, Route, Routes } from 'react-router-dom'
import BusinessesListPage from './pages/BusinessesListPage.jsx'
import BusinessRegisterPage from './pages/BusinessRegisterPage.jsx'
import StorefrontPage from './pages/StorefrontPage.jsx'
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
            <NavLink end to="/">
              Businesses
            </NavLink>
            <NavLink className="nav-business-owner" to="/register">
              For business owners
            </NavLink>
            <NavLink to="/ai-marketing">AI Marketing</NavLink>
            <NavLink className="nav-group-buying" to="/group-buying">Group Buying</NavLink>
            <NavLink to="/island">3D Island</NavLink>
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
        <Route path="/ai-marketing" element={<AIMarketingPage />} />
        <Route path="/group-buying" element={<GroupBuyPage />} />
        <Route path="/island" element={<IslandLandingPage />} />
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

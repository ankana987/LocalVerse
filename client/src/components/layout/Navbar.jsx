import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: '3D Island' },
  { to: '/register-business', label: 'Register Business' },
  { to: '/storefront', label: 'Storefront' },
  { to: '/discovery', label: 'Nearby Discovery' },
  { to: '/group-buying', label: 'Group Buying' },
];

export function Navbar() {
  return (
    <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <NavLink to="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight text-white">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-400" />
          LocalVerse
        </NavLink>

        <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-2 text-sm">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3 py-1.5 transition ${
                  isActive
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

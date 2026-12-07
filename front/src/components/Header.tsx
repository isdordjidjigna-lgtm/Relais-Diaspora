
import { Bell, ShieldCheck } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

const navigationItems = [
  { label: 'Accueil', path: '/accueil' },
  { label: 'Demander', path: '/demander' },
  { label: 'Suivi', path: '/suivi' },
  { label: 'Messages', path: '/messages' },
]

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-bordure/80 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/accueil"
          className="flex min-w-0 items-center gap-3 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primaire"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-principal text-white shadow-sm">
            <ShieldCheck size={23} />
          </div>
          <div className="min-w-0">
            <span className="block truncate text-base font-bold text-texte sm:text-lg">
              Relais Diaspora
            </span>
            <span className="hidden text-xs text-discret sm:block">
              Togo · Connecté en sécurité
            </span>
          </div>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-1 md:flex"
        >
          {navigationItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `rounded-xl px-3 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-primaire1 text-primaire'
                    : 'text-texte2 hover:bg-fond hover:text-texte'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          className="relative flex h-10 w-10 items-center justify-center rounded-full bg-fond text-texte2 transition hover:bg-primaire1 hover:text-primaire focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaire"
          aria-label="Notifications"
        >
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-danger ring-2 ring-white" />
        </button>
        <div
          className="flex h-10 w-10 items-center justify-center rounded-full bg-primaire1 text-sm font-bold text-primaire ring-1 ring-primaire2"
          aria-label="Profil"
          title="Profil"
        >
          RD
        </div>
      </div>
      </div>
    </header>
  )
}

export default Header

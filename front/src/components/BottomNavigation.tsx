
import {
  Home,
  PlusCircle,
  Activity,
  MessageCircle,
  UserRoundCheck,
  Scale,
  TriangleAlert,
} from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'

function BottomNavigation() {
  const { pathname } = useLocation()
  const isProvider =
    pathname.startsWith('/intervenant') ||
    pathname.startsWith('/demandes/') ||
    localStorage.getItem('role') === 'intervenant'
  const isBackoffice =
    pathname.startsWith('/backoffice') ||
    ['responsable', 'administrateur'].includes(localStorage.getItem('role') ?? '')
  const isFullScreen =
    pathname === '/demander' ||
    pathname.startsWith('/demander/') ||
    /^\/messages\/\d+/.test(pathname) ||
    pathname.endsWith('/appel')

  if (isFullScreen) return null

  const navigationItems = isBackoffice
    ? [
        { label: 'Validations', path: '/backoffice/intervenants/valider', icon: UserRoundCheck },
        { label: 'Litiges', path: '/backoffice/litiges', icon: Scale },
        { label: 'Alertes', path: '/backoffice/alertes', icon: TriangleAlert },
      ]
    : isProvider
      ? [
          { label: 'Demandes', path: '/intervenant/demandes', icon: PlusCircle },
          { label: 'Missions', path: '/intervenant/missions', icon: Activity },
          { label: 'Messages', path: '/messages', icon: MessageCircle },
        ]
      : [
          { label: 'Accueil', path: '/accueil', icon: Home },
          { label: 'Demander', path: '/demander', icon: PlusCircle },
          { label: 'Suivi', path: '/suivi', icon: Activity },
          { label: 'Messages', path: '/messages', icon: MessageCircle },
        ]

  return (
    <nav
      aria-label="Navigation principale"
      className="fixed bottom-0 left-1/2 z-50 w-full max-w-6xl -translate-x-1/2 border-t border-bordure bg-white/95 px-2 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-8px_24px_rgba(14,34,51,0.08)] backdrop-blur"
    >
      <div className="mx-auto flex max-w-2xl items-center justify-around">

        {navigationItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex min-w-[4rem] flex-col items-center gap-1 rounded-xl py-1 text-[10px] transition sm:text-xs ${
                  isActive
                    ? 'font-bold uppercase tracking-wide text-primaire'
                    : 'text-discret'
                }`
              }
            >
              <Icon size={22} strokeWidth={2} />
              <span>{item.label}</span>
            </NavLink>
          )
        })}

      </div>
    </nav>
  )
}

export default BottomNavigation

import { Link, useNavigate } from 'react-router-dom'
import {
  Bell,
  ArrowRight,
  Building2,
  ClipboardList,
  House,
  LogOut,
  Plus,
  ShoppingCart,
} from 'lucide-react'

const services = [
  { title: 'Construction', icon: Building2, choice: 'construction' },
  { title: 'Service', icon: ClipboardList, choice: 'service' },
  { title: 'Course', icon: ShoppingCart, choice: 'course' },
  { title: 'Maison', icon: House, choice: 'maison' },
]

const requests = [
  {
    title: 'Réfection d’une toiture à Kpalimé',
    detail: 'Budget : 350 000 FCFA · 3 offres reçues',
    status: 'Offres reçues',
    tone: 'bg-primaire1 text-primaire',
    path: '/suivi/1/offres',
  },
  {
    title: 'Suivi de chantier à Lomé',
    detail: 'Budget : 120 000 FCFA · mission en cours',
    status: 'Fonds sécurisés',
    tone: 'bg-succes1 text-succes',
    path: '/missions/1',
  },
]

function Dashboard() {
  const navigate = useNavigate()

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    navigate('/', { replace: true })
  }

  return (
    <div>
      <header className="relative overflow-hidden rounded-b-[2rem] bg-principal px-5 pb-14 pt-8 text-white sm:px-8 sm:pb-16 sm:pt-10 lg:rounded-b-[2.5rem] lg:px-12">
        <div className="pointer-events-none absolute -right-14 -top-20 h-64 w-64 rounded-full border-[34px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-36 right-12 h-64 w-64 rounded-full bg-white/10" />
        <div className="relative mx-auto flex w-full items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-white/90">Bonjour, Ama</p>
            <h1 className="mt-1 text-2xl font-bold leading-tight sm:text-3xl">
              Que souhaitez-vous faire aujourd&apos;hui ?
            </h1>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-label="Notifications"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white transition hover:bg-white/30"
            >
              <Bell size={20} />
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-white/20 px-3 text-xs font-semibold text-white transition hover:bg-white/30 sm:px-4 sm:text-sm"
            >
              <LogOut size={17} aria-hidden="true" />
              <span>Déconnexion</span>
            </button>
          </div>
        </div>
      </header>

      <div className="relative z-10 mx-auto -mt-9 grid w-full min-w-0 gap-6 px-4 sm:px-6 lg:-mt-10 lg:grid-cols-12 lg:px-8">
        <section className="rounded-2xl border border-white bg-white p-4 shadow-lg shadow-fonce/10 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-5 lg:col-span-12">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primaire1 text-primaire">
              <Plus size={23} />
            </span>
            <div>
              <h2 className="font-bold text-texte">Déposer une demande</h2>
              <p className="mt-0.5 text-xs text-texte2">
                Choisissez un service, fixez votre budget.
              </p>
            </div>
          </div>
          <Link
            to="/demander"
            className="mt-3 flex h-10 items-center justify-center rounded-xl bg-bouton px-4 text-sm font-bold text-white shadow-sm transition hover:brightness-95 sm:mt-0 sm:min-w-48"
          >
            Nouvelle demande
          </Link>
        </section>

        <section className="min-w-0 lg:col-span-5">
          <h2 className="mb-3 text-sm font-bold text-texte">Services</h2>
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            {services.map(({ title, icon: Icon, choice }) => (
              <Link
                key={title}
                to={`/demander?type=${choice}`}
                className="flex min-h-24 flex-col items-center justify-center gap-2 rounded-2xl border border-bordure bg-white px-2 py-3 text-center shadow-sm transition hover:border-primaire2 hover:shadow-md"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primaire1 text-primaire">
                  <Icon size={20} />
                </span>
                <span className="text-[11px] font-semibold leading-tight text-texte sm:text-xs">
                  {title}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="min-w-0 space-y-3 lg:col-span-7">
          <h2 className="text-sm font-bold text-texte">Demandes en cours</h2>
          {requests.map(request => (
            <Link
              key={request.title}
              to={request.path}
              className="block rounded-2xl border border-bordure bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="max-w-[65%] text-sm font-bold leading-5 text-texte sm:text-base">
                  {request.title}
                </h3>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-bold sm:text-xs ${request.tone}`}
                >
                  {request.status}
                </span>
              </div>
              <p className="mt-2 text-xs text-texte2 sm:text-sm">
                {request.detail}
              </p>
            </Link>
          ))}
          <Link
            to="/suivi"
            className="inline-flex items-center gap-2 pt-1 text-sm font-bold text-primaire"
          >
            Toutes mes demandes
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  )
}

export default Dashboard

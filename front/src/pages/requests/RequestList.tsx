import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, PlusCircle } from 'lucide-react'
import { apiRequest } from '../../api/client'
import type { components } from '../../api/types'

type RequestItem = components['schemas']['Request']

const statusLabels: Record<NonNullable<RequestItem['statut']>, string> = {
  publiee: 'Publiée',
  attribuee: 'Attribuée',
  en_cours: 'En cours',
  preuve_deposee: 'Preuve déposée',
  en_route: 'En route',
  livree: 'Livrée',
  confirmee: 'Confirmée',
  annulee: 'Annulée',
}

const typeLabels: Record<NonNullable<RequestItem['type']>, string> = {
  course: 'Courses',
  service: 'Service',
  maison: 'Maison',
  construction: 'Construction',
}

function RequestList() {
  const [requests, setRequests] = useState<RequestItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    apiRequest<RequestItem[]>('/requests')
      .then(data => {
        if (active) setRequests(data)
      })
      .catch(err => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Impossible de charger vos demandes.',
          )
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <div className="space-y-5 px-4 py-6">
      <header className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-texte">Mes demandes</h1>
          <p className="mt-1 text-sm text-texte2">
            Consultez leur état et leurs informations.
          </p>
        </div>
        <Link
          to="/demander"
          aria-label="Créer une demande"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-bouton text-white"
        >
          <PlusCircle size={22} />
        </Link>
      </header>

      {loading && (
        <p role="status" className="text-sm text-discret">
          Chargement des demandes…
        </p>
      )}

      {error && (
        <p role="alert" className="rounded-xl bg-danger1 p-4 text-sm text-danger">
          {error}
        </p>
      )}

      {!loading && !error && requests.length === 0 && (
        <section className="rounded-2xl border border-bordure bg-white p-5 text-center">
          <p className="font-semibold text-texte">Aucune demande pour le moment</p>
          <p className="mt-1 text-sm text-texte2">
            Créez une demande pour commencer.
          </p>
          <Link
            to="/demander"
            className="mt-4 inline-flex items-center gap-2 font-semibold text-primaire"
          >
            Nouvelle demande <ArrowRight size={17} />
          </Link>
        </section>
      )}

      <ul className="space-y-3">
        {requests.map((request, index) => {
          const detailPath =
            request.id === undefined ? undefined : `/suivi/${request.id}`

          return (
            <li
              key={request.id ?? `request-${index}`}
              className="rounded-2xl border border-bordure bg-white p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-texte">
                    {request.type ? typeLabels[request.type] : 'Demande'}
                  </p>
                  <p className="mt-1 text-sm text-texte2">
                    {request.created_at
                      ? new Date(request.created_at).toLocaleDateString('fr-FR')
                      : 'Date indisponible'}
                  </p>
                </div>
                {request.statut && (
                  <span className="rounded-full bg-primaire1 px-3 py-1 text-xs font-semibold text-primaire">
                    {statusLabels[request.statut]}
                  </span>
                )}
              </div>
              {detailPath && (
                <Link
                  to={detailPath}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primaire"
                >
                  Voir le détail <ArrowRight size={16} />
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default RequestList
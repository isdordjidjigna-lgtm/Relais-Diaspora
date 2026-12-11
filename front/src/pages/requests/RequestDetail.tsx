import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { apiRequest } from '../../api/client'
import type { components } from '../../api/types'
import { statusLabels, typeLabels } from './labels'

type RequestItem = components['schemas']['Request']

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function formatValue(value: unknown): string {
  if (Array.isArray(value)) return value.join(', ')
  if (typeof value === 'string') return value
  if (typeof value === 'number' || typeof value === 'boolean') {
    return String(value)
  }
  return JSON.stringify(value)
}

function RequestDetail() {
  const { requestId } = useParams()
  const [request, setRequest] = useState<RequestItem | undefined>()
  const validRequestId = requestId && /^\d+$/.test(requestId)
  const [loading, setLoading] = useState(Boolean(validRequestId))
  const [error, setError] = useState('')

  useEffect(() => {
    if (!requestId || !validRequestId) return

    let active = true
    apiRequest<RequestItem[]>('/requests')
      .then(items => {
        if (!active) return
        const found = items.find(item => item.id === Number(requestId))
        if (found) setRequest(found)
        else setError('Cette demande est introuvable.')
      })
      .catch(err => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Impossible de charger cette demande.',
          )
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [requestId, validRequestId])

  const payload = request?.payload
  const details = isRecord(payload) ? Object.entries(payload) : []

  return (
    <div className="space-y-5 px-4 py-6">
      <Link
        to="/suivi"
        className="inline-flex items-center gap-2 text-sm font-medium text-texte2"
      >
        <ArrowLeft size={18} /> Retour aux demandes
      </Link>

      <h1 className="text-2xl font-bold text-texte">Détail de la demande</h1>

      {loading && (
        <p role="status" className="text-sm text-discret">
          Chargement…
        </p>
      )}
      {(error || (!validRequestId && 'Identifiant de demande invalide.')) && (
        <p role="alert" className="rounded-xl bg-danger1 p-4 text-sm text-danger">
          {error || 'Identifiant de demande invalide.'}
        </p>
      )}

      {request && (
        <section className="space-y-4 rounded-2xl border border-bordure bg-white p-4">
          <dl className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <div>
              <dt className="text-xs font-medium uppercase text-discret">ID</dt>
              <dd className="mt-1 font-semibold text-texte">{request.id}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase text-discret">Type</dt>
              <dd className="mt-1 font-semibold capitalize text-texte">
                {request.type ? typeLabels[request.type] : 'Indisponible'}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase text-discret">
                Statut
              </dt>
              <dd className="mt-1 font-semibold text-texte">
                {request.statut ? statusLabels[request.statut] : 'Indisponible'}
              </dd>
            </div>
            {request.created_at && (
              <div>
                <dt className="text-xs font-medium uppercase text-discret">
                  Créée le
                </dt>
                <dd className="mt-1 text-texte">
                  {new Date(request.created_at).toLocaleString('fr-FR')}
                </dd>
              </div>
            )}
          </dl>

          {details.length > 0 && (
            <div className="border-t border-bordure pt-4">
              <h2 className="mb-3 font-semibold text-texte">Détails</h2>
              <dl className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {details.map(([key, value]) => (
                  <div key={key}>
                    <dt className="text-xs font-medium text-discret">
                      {key.replaceAll('_', ' ')}
                    </dt>
                    <dd className="mt-1 break-words text-sm text-texte">
                      {formatValue(value)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </section>
      )}

      {request?.id !== undefined && (
        <Link
          to={`/suivi/${request.id}/offres`}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-bouton font-semibold text-white"
        >
          Voir les offres reçues
          <ArrowRight size={18} />
        </Link>
      )}
    </div>
  )
}

export default RequestDetail
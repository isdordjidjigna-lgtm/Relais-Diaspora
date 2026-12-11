import { useEffect, useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CreditCard, MessageCircle, Send, ShieldCheck } from 'lucide-react'
import { apiRequest } from '../../api/client'

type MissionStep = {
  id?: number
  libelle?: string
  preuve_url?: string
  created_at?: string
}

function MissionTracking() {
  const { missionId } = useParams()
  const [steps, setSteps] = useState<MissionStep[]>([])
  const [label, setLabel] = useState('')
  const [proof, setProof] = useState<File | null>(null)
  const validMissionId = missionId && /^\d+$/.test(missionId)
  const [loading, setLoading] = useState(Boolean(validMissionId))
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (!missionId || !validMissionId) return

    let active = true
    apiRequest<MissionStep[]>(`/missions/${missionId}/steps`)
      .then(data => {
        if (active) setSteps(data)
      })
      .catch(err => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Impossible de charger le suivi.',
          )
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [missionId, validMissionId])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!missionId || !validMissionId) return

    setError('')
    setNotice('')
    setSubmitting(true)

    try {
      const body = new FormData()
      body.set('libelle', label.trim())
      if (proof) body.set('preuve', proof)

      await apiRequest(`/missions/${missionId}/steps`, {
        method: 'POST',
        body,
      })

      const updatedSteps = await apiRequest<MissionStep[]>(
        `/missions/${missionId}/steps`,
      )
      setSteps(updatedSteps)
      setLabel('')
      setProof(null)
      setNotice('Étape ajoutée au suivi.')
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Impossible d’ajouter cette étape.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-5 px-4 py-6">
      <header>
        <p className="text-sm font-medium text-primaire">Mission {missionId}</p>
        <h1 className="mt-1 text-2xl font-bold text-texte">Suivi de mission</h1>
      </header>

      <div className="flex flex-wrap gap-3">
        <Link
          to={`/messages/${missionId ?? ''}`}
          className="inline-flex items-center gap-2 rounded-xl bg-primaire1 px-4 py-3 text-sm font-semibold text-primaire"
        >
          <MessageCircle size={18} /> Messagerie
        </Link>
        <Link
          to={`/missions/${missionId}/code-remise`}
          className="inline-flex items-center gap-2 rounded-xl bg-primaire1 px-4 py-3 text-sm font-semibold text-primaire"
        >
          <ShieldCheck size={18} /> Code de remise
        </Link>
        <Link
          to={`/paiements/nouveau?missionId=${missionId ?? ''}`}
          className="inline-flex items-center gap-2 rounded-xl bg-primaire1 px-4 py-3 text-sm font-semibold text-primaire"
        >
          <CreditCard size={18} /> Paiement simulé
        </Link>
      </div>
      <Link
        to={`/litiges/nouveau/${missionId ?? ''}`}
        className="inline-flex items-center gap-2 rounded-xl bg-danger1 px-4 py-3 text-sm font-semibold text-danger"
      >
        Signaler un problème
      </Link>
      <Link
        to={`/missions/${missionId ?? ''}/recu-cloture`}
        className="inline-flex items-center gap-2 rounded-xl bg-primaire1 px-4 py-3 text-sm font-semibold text-primaire"
      >
        Reçu de clôture
      </Link>

      {loading && (
        <p role="status" className="text-sm text-discret">
          Chargement du suivi…
        </p>
      )}
      {(error || (!validMissionId && 'Identifiant de mission invalide.')) && (
        <p role="alert" className="rounded-xl bg-danger1 p-4 text-sm text-danger">
          {error || 'Identifiant de mission invalide.'}
        </p>
      )}
      {notice && (
        <p role="status" className="rounded-xl bg-succes1 p-4 text-sm text-succes">
          {notice}
        </p>
      )}

      {!loading && !error && (
        <ol className="grid grid-cols-1 gap-3 xl:grid-cols-2">
          {steps.length === 0 && (
            <li className="rounded-xl border border-bordure bg-white p-4 text-sm text-texte2 xl:col-span-2">
              Aucune étape n’a encore été déclarée.
            </li>
          )}
          {steps.map((step, index) => (
            <li
              key={step.id ?? `${step.created_at ?? 'step'}-${index}`}
              className="flex gap-3 rounded-xl border border-bordure bg-white p-4"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primaire text-sm font-bold text-white">
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-texte">
                  {step.libelle ?? 'Étape de mission'}
                </p>
                {step.created_at && (
                  <p className="mt-1 text-xs text-discret">
                    {new Date(step.created_at).toLocaleString('fr-FR')}
                  </p>
                )}
                {step.preuve_url && (
                  <a
                    href={step.preuve_url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-block text-sm font-semibold text-primaire underline"
                  >
                    Voir la preuve
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}

      <form
        onSubmit={handleSubmit}
        className="mx-auto w-full max-w-5xl space-y-4 rounded-2xl border border-bordure bg-white p-4"
      >
        <h2 className="font-semibold text-texte">Déclarer une étape</h2>
        <label className="block text-sm font-medium text-texte2">
          Description
          <textarea
            required
            maxLength={500}
            rows={3}
            value={label}
            onChange={event => setLabel(event.target.value)}
            className="mt-1 w-full rounded-xl border border-bordure px-3 py-3 text-texte outline-none focus:border-primaire focus:ring-4 focus:ring-primaire1"
          />
        </label>
        <label className="block text-sm font-medium text-texte2">
          Photo de preuve (facultative)
          <input
            type="file"
            accept="image/*"
            onChange={event => setProof(event.target.files?.[0] ?? null)}
            className="mt-1 block w-full text-sm text-texte2 file:mr-3 file:rounded-lg file:border-0 file:bg-primaire1 file:px-3 file:py-2 file:font-semibold file:text-primaire"
          />
        </label>
        <button
          type="submit"
          disabled={submitting || !validMissionId}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-bouton font-semibold text-white disabled:cursor-not-allowed disabled:bg-none disabled:bg-doux disabled:text-discret"
        >
          <Send size={17} />
          {submitting ? 'Envoi…' : 'Ajouter au suivi'}
        </button>
      </form>
    </div>
  )
}

export default MissionTracking
import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { MessageCircle, Phone, RefreshCw, Send, ShieldCheck } from 'lucide-react'
import { apiRequest } from '../../api/client'

type MissionMessage = {
  id?: number
  contenu_filtre?: string
  flagged?: boolean
  created_at?: string
}

function MissionChat() {
  const { missionId } = useParams()
  const navigate = useNavigate()
  const validMissionId = missionId && /^\d+$/.test(missionId)
  const [missionInput, setMissionInput] = useState('')
  const [messages, setMessages] = useState<MissionMessage[]>([])
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(Boolean(validMissionId))
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const loadMessages = useCallback(async () => {
    if (!missionId || !validMissionId) return
    setError('')
    setLoading(true)
    try {
      const data = await apiRequest<MissionMessage[]>(
        `/missions/${missionId}/messages`,
      )
      setMessages(data)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Impossible de charger les messages.',
      )
    } finally {
      setLoading(false)
    }
  }, [missionId, validMissionId])

  useEffect(() => {
    if (!missionId || !validMissionId) return

    let active = true
    apiRequest<MissionMessage[]>(`/missions/${missionId}/messages`)
      .then(data => {
        if (active) setMessages(data)
      })
      .catch(err => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Impossible de charger les messages.',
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
    if (!missionId || !validMissionId || !content.trim()) return

    setError('')
    setSending(true)
    try {
      await apiRequest(`/missions/${missionId}/messages`, {
        method: 'POST',
        body: JSON.stringify({ contenu: content.trim() }),
      })
      setContent('')
      await loadMessages()
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Impossible d’envoyer ce message.',
      )
    } finally {
      setSending(false)
    }
  }

  if (!missionId) {
    return (
      <div className="space-y-5 px-4 py-6">
        <h1 className="text-2xl font-bold text-texte">Messagerie de mission</h1>
        <form
          onSubmit={event => {
            event.preventDefault()
            if (/^\d+$/.test(missionInput)) {
              navigate(`/messages/${missionInput}`)
            } else {
              setError('Saisissez un identifiant de mission valide.')
            }
          }}
          className="mx-auto w-full max-w-3xl space-y-4 rounded-2xl border border-bordure bg-white p-4"
        >
          <label className="block text-sm font-semibold text-texte2">
            Identifiant de mission
            <input
              required
              inputMode="numeric"
              value={missionInput}
              onChange={event => setMissionInput(event.target.value)}
              className="mt-1 h-12 w-full rounded-xl border border-bordure px-3 text-texte outline-none focus:border-primaire focus:ring-4 focus:ring-primaire1"
            />
          </label>
          {error && (
            <p role="alert" className="text-sm text-danger">
              {error}
            </p>
          )}
          <button className="h-12 w-full rounded-xl bg-bouton font-semibold text-white">
            Ouvrir la messagerie
          </button>
        </form>
      </div>
    )
  }

  return (
    <div className="space-y-4 px-4 py-6">
      <header className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-texte">Messagerie</h1>
          <p className="text-sm text-texte2">Mission {missionId}</p>
        </div>
        <div className="flex gap-2">
          <Link
            to={`/messages/${missionId}/appel`}
            aria-label="Appel audio sécurisé"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primaire1 text-primaire"
          >
            <Phone size={18} />
          </Link>
          <button
            type="button"
            onClick={() => void loadMessages()}
            disabled={loading}
            aria-label="Actualiser les messages"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primaire1 text-primaire disabled:opacity-50"
          >
            <RefreshCw size={18} />
          </button>
        </div>
      </header>

      <div
        role="note"
        className="flex gap-3 rounded-xl bg-primaire1 p-4 text-sm text-fonce"
      >
        <ShieldCheck className="shrink-0" size={19} />
        <p>
          Les coordonnées sont interdites. Les messages sont vérifiés par la
          plateforme avant leur diffusion.
        </p>
      </div>

      {(error || (!validMissionId && 'Identifiant de mission invalide.')) && (
        <p role="alert" className="rounded-xl bg-danger1 p-3 text-sm text-danger">
          {error || 'Identifiant de mission invalide.'}
        </p>
      )}

      <section
        aria-live="polite"
        className="min-h-48 space-y-3 rounded-2xl border border-bordure bg-white p-4"
      >
        {loading && messages.length === 0 && (
          <p role="status" className="text-sm text-discret">
            Chargement des messages…
          </p>
        )}
        {!loading && messages.length === 0 && (
          <div className="flex min-h-40 flex-col items-center justify-center text-center text-sm text-discret">
            <MessageCircle size={25} className="mb-2" />
            Aucun message pour cette mission.
          </div>
        )}
        {messages.map((message, index) => (
          <article
            key={message.id ?? `${message.created_at ?? 'message'}-${index}`}
            className="rounded-xl bg-fond p-3"
          >
            <p className="break-words text-sm text-texte">
              {message.contenu_filtre}
            </p>
            <div className="mt-2 flex items-center justify-between gap-3">
              {message.created_at && (
                <time className="text-xs text-discret">
                  {new Date(message.created_at).toLocaleString('fr-FR')}
                </time>
              )}
              {message.flagged && (
                <span className="text-xs font-medium text-alerte">
                  Message modéré
                </span>
              )}
            </div>
          </article>
        ))}
      </section>

      <form onSubmit={handleSubmit} className="space-y-3">
        <label className="sr-only" htmlFor="mission-message">
          Votre message
        </label>
        <textarea
          id="mission-message"
          required
          maxLength={2000}
          rows={3}
          value={content}
          onChange={event => setContent(event.target.value)}
          placeholder="Écrivez un message…"
          className="w-full rounded-xl border border-bordure bg-white px-3 py-3 text-sm text-texte outline-none focus:border-primaire focus:ring-4 focus:ring-primaire1"
        />
        <button
          type="submit"
          disabled={sending || !content.trim() || !validMissionId}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-bouton font-semibold text-white disabled:cursor-not-allowed disabled:bg-none disabled:bg-doux disabled:text-discret"
        >
          <Send size={17} />
          {sending ? 'Envoi…' : 'Envoyer'}
        </button>
      </form>
    </div>
  )
}

export default MissionChat
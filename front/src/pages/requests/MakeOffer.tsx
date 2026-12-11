import { useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Send } from 'lucide-react'
import { apiRequest } from '../../api/client'

function MakeOffer() {
  const { requestId } = useParams()
  const [price, setPrice] = useState('')
  const [deadline, setDeadline] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const validRequestId = requestId && /^\d+$/.test(requestId)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!requestId || !validRequestId) {
      setError('Identifiant de demande invalide.')
      return
    }

    const priceValue = Number(price)
    const deadlineDays = Number(deadline)

    if (!Number.isSafeInteger(priceValue) || priceValue <= 0) {
      setError('Le prix doit être un montant entier positif en FCFA.')
      return
    }
    if (!Number.isSafeInteger(deadlineDays) || deadlineDays <= 0) {
      setError('Le délai doit être un nombre entier positif de jours.')
      return
    }

    const deadlineValue = new Date(Date.now() + deadlineDays * 24 * 60 * 60 * 1000)
    setError('')
    setLoading(true)
    try {
      await apiRequest(`/requests/${requestId}/offers`, {
        method: 'POST',
        body: JSON.stringify({
          prix: priceValue,
          delai: deadlineValue.toISOString(),
        }),
      })
      setSubmitted(true)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Impossible d’envoyer cette proposition.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-5 px-4 py-6">
      <Link
        to={`/suivi/${requestId ?? ''}`}
        className="inline-flex items-center gap-2 text-sm font-medium text-texte2"
      >
        <ArrowLeft size={18} /> Retour à la demande
      </Link>

      <header>
        <h1 className="text-2xl font-bold text-texte">Proposer une offre</h1>
        <p className="mt-2 text-sm font-semibold text-texte">
          Réfection d&apos;une toiture · Kpalimé
        </p>
        <p className="mt-1 text-sm text-texte2">
          Budget maximum du client : 350 000 FCFA
        </p>
      </header>

      {submitted ? (
        <section className="mx-auto w-full max-w-4xl space-y-3 rounded-2xl border border-succes/20 bg-white p-5">
          <p role="status" className="font-semibold text-succes">
            Votre proposition a été envoyée.
          </p>
          <p className="text-sm text-texte2">
            Le client pourra comparer votre prix et votre délai.
          </p>
          <Link
            to={`/suivi/${requestId}`}
            className="inline-block font-semibold text-primaire"
          >
            Revenir à la demande
          </Link>
        </section>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-4 rounded-3xl border border-bordure bg-white p-5 shadow-sm sm:p-6 md:grid-cols-2 md:gap-x-5 md:gap-y-4"
        >
          <label className="block text-sm font-semibold text-texte2">
            Votre prix (FCFA)
            <input
              required
              type="number"
              min="1"
              step="1"
              inputMode="numeric"
              value={price}
              onChange={event => setPrice(event.target.value)}
              className="mt-2 h-12 w-full rounded-xl border border-bordure px-3 text-texte outline-none focus:border-primaire focus:ring-4 focus:ring-primaire1"
            />
          </label>
          {Number(price) > 350000 && (
            <p className="rounded-xl bg-alerte1 px-4 py-3 text-sm text-alerte md:col-span-2">
              Le prix dépasse le plafond de 350 000 FCFA.
            </p>
          )}
          <label className="block text-sm font-semibold text-texte2">
            Délai (jours)
            <input
              required
              type="number"
              min="1"
              step="1"
              inputMode="numeric"
              value={deadline}
              onChange={event => setDeadline(event.target.value)}
              className="mt-2 h-12 w-full rounded-xl border border-bordure px-3 text-texte outline-none focus:border-primaire focus:ring-4 focus:ring-primaire1"
            />
          </label>
          <p className="rounded-2xl bg-primaire1 p-4 text-xs leading-5 text-fonce md:col-span-2">
            Ne communiquez aucune coordonnée dans le message : les échanges
            passent uniquement par la messagerie sécurisée.
          </p>
          {error && (
            <p role="alert" className="rounded-xl bg-danger1 p-3 text-sm text-danger md:col-span-2">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading || !validRequestId}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-bouton font-semibold text-white disabled:opacity-50 md:col-span-2"
          >
            <Send size={17} />
            {loading ? 'Envoi…' : 'Envoyer ma proposition'}
          </button>
        </form>
      )}
    </div>
  )
}

export default MakeOffer

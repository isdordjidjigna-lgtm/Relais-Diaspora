import { useRef, useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { CreditCard, ShieldCheck } from 'lucide-react'
import { apiRequest } from '../../api/client'

function PaymentInit() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const idempotencyKey = useRef(crypto.randomUUID())
  const [missionId, setMissionId] = useState(
    searchParams.get('missionId') ?? '',
  )
  const [amount, setAmount] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const mission = Number(missionId)
    const paymentAmount = Number(amount)

    if (!Number.isSafeInteger(mission) || mission <= 0) {
      setError('Saisissez un identifiant de mission valide.')
      return
    }

    if (!Number.isSafeInteger(paymentAmount) || paymentAmount <= 0) {
      setError('Le montant doit être un nombre entier positif en FCFA.')
      return
    }

    setError('')
    setLoading(true)
    try {
      await apiRequest('/payments', {
        method: 'POST',
        headers: { 'Idempotency-Key': idempotencyKey.current },
        body: JSON.stringify({
          mission_id: mission,
          montant: paymentAmount,
        }),
      })
      setSuccess(true)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Impossible d’initialiser le paiement.',
      )
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'mt-1 h-12 w-full rounded-xl border border-bordure px-3 text-texte outline-none focus:border-primaire focus:ring-4 focus:ring-primaire1'

  return (
    <div className="space-y-5 px-4 py-6">
      <header className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primaire1 text-primaire">
          <CreditCard size={22} />
        </div>
        <div>
          <h1 className="text-xl font-bold text-texte">Paiement simulé</h1>
          <p className="text-sm text-texte2">Aucun argent réel n’est débité.</p>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-4xl gap-3 rounded-xl bg-primaire1 p-4 text-sm leading-5 text-fonce">
        <ShieldCheck className="shrink-0" size={19} />
        <p>
          Le paiement est idempotent : une nouvelle tentative avec la même clé
          ne crée pas une seconde opération.
        </p>
      </div>

      {success ? (
        <section className="mx-auto w-full max-w-4xl space-y-3 rounded-2xl border border-succes/20 bg-white p-5">
          <p role="status" className="font-semibold text-succes">
            Paiement initialisé pour la mission {missionId}.
          </p>
          <p className="text-sm leading-6 text-texte2">
            La confirmation finale dépend du simulateur de paiement et de la
            double confirmation prévue par la plateforme.
          </p>
          <button
            type="button"
            onClick={() => navigate('/suivi')}
            className="font-semibold text-primaire"
          >
            Revenir à mes demandes
          </button>
        </section>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-4 rounded-2xl border border-bordure bg-white p-4 md:grid-cols-2 md:gap-5"
        >
          <label className="block text-sm font-semibold text-texte2">
            Identifiant de mission
            <input
              required
              inputMode="numeric"
              value={missionId}
              onChange={event => setMissionId(event.target.value)}
              className={inputClass}
            />
          </label>
          <label className="block text-sm font-semibold text-texte2">
            Montant (FCFA)
            <input
              required
              type="number"
              min="1"
              step="1"
              inputMode="numeric"
              value={amount}
              onChange={event => setAmount(event.target.value)}
              className={inputClass}
            />
          </label>
          {error && (
            <p role="alert" className="rounded-xl bg-danger1 p-3 text-sm text-danger md:col-span-2">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="h-12 w-full rounded-xl bg-bouton font-semibold text-white disabled:opacity-50 md:col-span-2"
          >
            {loading ? 'Initialisation…' : 'Initier le paiement'}
          </button>
        </form>
      )}
    </div>
  )
}

export default PaymentInit
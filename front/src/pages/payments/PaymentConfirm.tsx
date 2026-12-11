import { useRef, useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { apiRequest } from '../../api/client'

function PaymentConfirm() {
  const { paymentId } = useParams()
  const idempotencyKey = useRef(crypto.randomUUID())
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [confirmed, setConfirmed] = useState(false)
  const validPaymentId = paymentId && /^\d+$/.test(paymentId)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!paymentId || !validPaymentId) {
      setError('Identifiant de paiement invalide.')
      return
    }

    setError('')
    setLoading(true)
    try {
      await apiRequest(`/payments/${paymentId}/confirm`, {
        method: 'POST',
        headers: { 'Idempotency-Key': idempotencyKey.current },
      })
      setConfirmed(true)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Impossible de confirmer le paiement.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-5 px-4 py-6">
      <div>
        <h1 className="text-2xl font-bold text-texte">Confirmer le paiement</h1>
        <p className="mt-1 text-sm text-texte2">
          Paiement {paymentId ?? 'inconnu'}
        </p>
      </div>

      {confirmed ? (
        <section className="space-y-3 rounded-2xl border border-succes/20 bg-white p-5">
          <div className="flex items-center gap-2 font-semibold text-succes">
            <CheckCircle2 size={21} />
            Confirmation enregistrée
          </div>
          <p className="text-sm leading-6 text-texte2">
            Le paiement attend encore la confirmation de réception par
            l’intervenant pour être clôturé.
          </p>
          <Link to="/suivi" className="font-semibold text-primaire">
            Retour au suivi
          </Link>
        </section>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mx-auto w-full max-w-3xl space-y-4 rounded-2xl border border-bordure bg-white p-4"
        >
          <p className="text-sm leading-6 text-texte2">
            Confirmez uniquement après avoir validé la remise. Cette action est
            enregistrée une seule fois.
          </p>
          {error && (
            <p role="alert" className="rounded-xl bg-danger1 p-3 text-sm text-danger">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading || !validPaymentId}
            className="h-12 w-full rounded-xl bg-bouton font-semibold text-white disabled:opacity-50"
          >
            {loading ? 'Confirmation…' : 'Confirmer la remise'}
          </button>
        </form>
      )}
    </div>
  )
}

export default PaymentConfirm
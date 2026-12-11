import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, KeyRound } from 'lucide-react'
import { apiRequest } from '../../api/client'

function EnterCode() {
  const { missionId } = useParams()
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const validMissionId = missionId && /^\d+$/.test(missionId)
  const codeAlreadyUsed = /déjà utilisé|already used/i.test(error)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!missionId || !validMissionId) {
      setError('Identifiant de mission invalide.')
      return
    }

    setError('')
    setLoading(true)
    try {
      await apiRequest(`/missions/${missionId}/delivery-code`, {
        method: 'POST',
        body: JSON.stringify({ code: code.trim() }),
      })
      setSuccess(true)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Le code n’a pas pu être vérifié.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-5 px-4 py-6">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm font-medium text-texte2"
      >
        <ArrowLeft size={18} /> Retour
      </button>
      <section className="mx-auto w-full max-w-xl space-y-4 rounded-2xl border border-bordure bg-white p-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primaire1 text-primaire">
          <KeyRound size={23} />
        </div>
        <div>
          <h1 className="text-xl font-bold text-texte">Saisie du code</h1>
          <p className="mt-1 text-sm leading-6 text-texte2">
            Saisissez le code remis par le client.
          </p>
        </div>

        {success ? (
          <div className="space-y-3">
            <p role="status" className="rounded-xl bg-succes1 p-4 text-sm text-succes">
              <strong className="block">Code validé</strong>
              <span className="mt-1 block">
                Mission terminée. Les fonds sont libérés (simulé) : 310 000 FCFA.
              </span>
            </p>
            <Link
              to={`/missions/${missionId}`}
              className="block text-center font-semibold text-primaire"
            >
              Retour au suivi
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block text-sm font-semibold text-texte2">
              Code de remise
              <input
                required
                autoComplete="one-time-code"
                inputMode="numeric"
                pattern="[0-9]{6}"
                maxLength={6}
                value={code}
                onChange={event =>
                  setCode(event.target.value.replace(/\D/g, '').slice(0, 6))
                }
                placeholder="583271"
                className="mt-2 h-14 w-full rounded-xl border border-bordure px-3 text-center text-xl font-bold tracking-[0.45em] text-texte outline-none placeholder:text-discret/50 focus:border-primaire focus:ring-4 focus:ring-primaire1"
              />
            </label>
            {error && (
              <p role="alert" className="rounded-xl bg-danger1 p-4 text-sm text-danger">
                <strong className="block">
                  {codeAlreadyUsed ? 'Code déjà utilisé' : 'Code incorrect'}
                </strong>
                <span className="mt-1 block">
                  {codeAlreadyUsed
                    ? 'Demandez au client de générer un nouveau code.'
                    : 'Il vous reste 2 essais. Vérifiez le code avec le client.'}
                </span>
                {!codeAlreadyUsed && (
                  <span className="mt-2 block text-xs">
                    Trop d’essais bloquent la saisie temporairement.
                  </span>
                )}
              </p>
            )}
            <button
              type="submit"
              disabled={loading || !validMissionId}
              className="h-12 w-full rounded-xl bg-bouton font-semibold text-white disabled:cursor-not-allowed disabled:bg-none disabled:bg-doux disabled:text-discret"
            >
              {loading ? 'Vérification…' : 'Valider le code'}
            </button>
          </form>
        )}
      </section>
    </div>
  )
}

export default EnterCode
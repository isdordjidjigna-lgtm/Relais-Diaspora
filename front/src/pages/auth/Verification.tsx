import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'

const DEMO_CODE = '482915'

function Verification() {
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [resent, setResent] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (code !== DEMO_CODE) {
      setError('Le code saisi est incorrect. Vérifiez le code de démonstration.')
      return
    }
    navigate('/connexion', { replace: true })
  }

  return (
    <main className="min-h-dvh bg-fond sm:flex sm:items-center sm:justify-center sm:px-5 sm:py-8">
      <div className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-white px-6 pb-8 pt-10 shadow-xl sm:min-h-[min(900px,calc(100dvh-4rem))] sm:rounded-[2rem]">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primaire1 text-primaire">
          <ShieldCheck size={25} />
        </div>
        <h1 className="mt-7 text-2xl font-bold text-texte">Vérification</h1>
        <p className="mt-2 text-sm leading-6 text-texte2">
          Entrez le code à 6 chiffres.
        </p>
        <p className="mt-5 rounded-2xl bg-primaire1 p-4 text-sm leading-5 text-fonce">
          Un code simulé a été généré pour la démonstration. Aucun SMS n&apos;est
          envoyé.
        </p>

        <form onSubmit={handleSubmit} className="mt-6">
          <label
            htmlFor="verification-code"
            className="sr-only"
          >
            Code de vérification
          </label>
          <div className="relative rounded-2xl focus-within:ring-4 focus-within:ring-primaire1">
            <div aria-hidden="true" className="grid h-14 grid-cols-6 gap-2">
              {Array.from({ length: 6 }, (_, index) => (
                <span
                  key={index}
                  className="flex items-center justify-center rounded-xl border border-bordure bg-white text-xl font-bold text-texte shadow-sm"
                >
                  {code[index] ?? ''}
                </span>
              ))}
            </div>
            <input
              id="verification-code"
              required
              autoComplete="one-time-code"
              inputMode="numeric"
              pattern="[0-9]{6}"
              maxLength={6}
              value={code}
              onChange={event => {
                setCode(event.target.value.replace(/\D/g, '').slice(0, 6))
                setError('')
              }}
              className="absolute inset-0 h-full w-full cursor-text opacity-0"
            />
          </div>
          <p className="mt-3 rounded-xl bg-alerte1 px-4 py-3 text-xs leading-5 text-alerte">
            Code de démonstration : <strong>{DEMO_CODE}</strong>. Il expire dans
            05:00.
          </p>
          {error && (
            <p role="alert" className="mt-3 text-sm text-danger">
              {error}
            </p>
          )}
          {resent && (
            <p role="status" className="mt-3 text-sm text-succes">
              Code de démonstration renvoyé : {DEMO_CODE}.
            </p>
          )}
          <button
            type="submit"
            className="mt-5 h-12 w-full rounded-xl bg-bouton font-bold text-white shadow-lg shadow-fonce/15 transition hover:brightness-95"
          >
            Valider
          </button>
        </form>

        <button
          type="button"
          onClick={() => {
            setCode('')
            setError('')
            setResent(true)
          }}
          className="mt-5 self-center text-sm font-semibold text-primaire"
        >
          Renvoyer le code
        </button>
      </div>
    </main>
  )
}

export default Verification

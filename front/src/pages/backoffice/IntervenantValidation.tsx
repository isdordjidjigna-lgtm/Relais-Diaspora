import { useState, type FormEvent } from 'react'
import { Check, X } from 'lucide-react'
import { apiRequest } from '../../api/client'

type Decision = 'À examiner' | 'Validé' | 'Refusé'

const initialProviders = [
  { name: 'Kofi M.', letter: 'K', specialty: 'Construction · Kpalimé', status: 'À examiner' as Decision },
  { name: 'Yao A.', letter: 'Y', specialty: 'Service · Lomé', status: 'À examiner' as Decision },
  { name: 'Edem T.', letter: 'E', specialty: 'Course · Atakpamé', status: 'À examiner' as Decision },
]

function IntervenantValidation() {
  const [providers, setProviders] = useState(initialProviders)
  const [filter, setFilter] = useState<Decision>('À examiner')
  const [notice, setNotice] = useState('')
  const [manualOpen, setManualOpen] = useState(false)
  const [intervenantId, setIntervenantId] = useState('')
  const [apiDecision, setApiDecision] = useState<'valide' | 'refuse'>('valide')
  const [apiError, setApiError] = useState('')
  const [apiNotice, setApiNotice] = useState('')
  const [loading, setLoading] = useState(false)

  function decide(name: string, decision: Exclude<Decision, 'À examiner'>) {
    setProviders(current =>
      current.map(provider =>
        provider.name === name ? { ...provider, status: decision } : provider,
      ),
    )
    setNotice(`${name} : décision « ${decision.toLowerCase()} » enregistrée en démonstration.`)
  }

  async function handleManualValidation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!/^\d+$/.test(intervenantId)) {
      setApiError('Saisissez un identifiant d’intervenant valide.')
      return
    }

    setApiError('')
    setApiNotice('')
    setLoading(true)
    try {
      await apiRequest(`/backoffice/intervenants/${intervenantId}/validate`, {
        method: 'POST',
        body: JSON.stringify({ decision: apiDecision }),
      })
      setApiNotice(
        apiDecision === 'valide'
          ? 'Intervenant validé.'
          : 'Inscription de l’intervenant refusée.',
      )
      setIntervenantId('')
    } catch (err) {
      setApiError(
        err instanceof Error
          ? err.message
          : 'Impossible d’enregistrer la décision.',
      )
    } finally {
      setLoading(false)
    }
  }

  const visibleProviders = providers.filter(provider => provider.status === filter)
  const pendingCount = providers.filter(
    provider => provider.status === 'À examiner',
  ).length

  return (
    <div className="px-4 pb-8 sm:px-6">
      <header className="-mx-4 mb-5 rounded-b-[2rem] bg-nuit px-5 pb-6 pt-8 text-white sm:-mx-6 sm:px-8">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Validations</h1>
            <p className="mt-1 text-sm text-white/80">
              {providers.filter(provider => provider.status === 'À examiner').length}{' '}
              dossiers à examiner
            </p>
          </div>
          <span className="rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-turquoise">
            Responsable
          </span>
        </div>
      </header>

      <p className="mb-4 text-xs text-discret">Données de démonstration</p>
      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
        {([
          ['À examiner', `À examiner · ${pendingCount}`],
          ['Validé', 'Validés'],
          ['Refusé', 'Refusés'],
        ] as const).map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
            className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold ${
              filter === value
                ? 'bg-bouton text-white'
                : 'bg-white text-texte2'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {notice && (
        <p role="status" className="mb-4 rounded-xl bg-succes1 p-3 text-sm text-succes">
          {notice}
        </p>
      )}

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {visibleProviders.map(provider => (
          <article
            key={provider.name}
            className="min-w-0 rounded-3xl border border-bordure bg-white p-4 shadow-sm sm:p-5"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-bouton text-lg font-bold text-white">
                {provider.letter}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-bold text-texte">{provider.name}</h2>
                  <span className="rounded-full bg-accent1 px-3 py-1 text-[10px] font-bold text-alerte">
                    {provider.status}
                  </span>
                </div>
                <p className="mt-1 text-sm text-texte2">{provider.specialty}</p>
              </div>
            </div>
            {provider.status === 'À examiner' && (
              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => decide(provider.name, 'Refusé')}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border-2 border-danger text-sm font-bold text-danger"
                >
                  <X size={18} /> Refuser
                </button>
                <button
                  type="button"
                  onClick={() => decide(provider.name, 'Validé')}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-bouton text-sm font-bold text-white shadow-sm"
                >
                  <Check size={18} /> Valider
                </button>
              </div>
            )}
          </article>
        ))}
        {visibleProviders.length === 0 && (
          <p className="rounded-2xl bg-white p-5 text-sm text-texte2">
            Aucun dossier dans cette catégorie.
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={() => setManualOpen(open => !open)}
        className="mt-6 text-sm font-semibold text-primaire underline-offset-4 hover:underline"
      >
        {manualOpen ? 'Masquer la validation par identifiant' : 'Validation manuelle par identifiant'}
      </button>
      {manualOpen && (
        <form
          onSubmit={handleManualValidation}
          className="mx-auto mt-4 w-full max-w-3xl space-y-4 rounded-2xl border border-bordure bg-white p-4"
        >
          <label className="block text-sm font-semibold text-texte2">
            Identifiant de l’intervenant
            <input
              required
              inputMode="numeric"
              value={intervenantId}
              onChange={event => setIntervenantId(event.target.value)}
              className="mt-2 h-12 w-full rounded-xl border border-bordure px-3 text-texte outline-none focus:border-primaire focus:ring-4 focus:ring-primaire1"
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              aria-pressed={apiDecision === 'refuse'}
              onClick={() => setApiDecision('refuse')}
              className={`h-11 rounded-xl font-semibold ${
                apiDecision === 'refuse'
                  ? 'bg-danger text-white'
                  : 'border border-bordure text-texte2'
              }`}
            >
              Refuser
            </button>
            <button
              type="button"
              aria-pressed={apiDecision === 'valide'}
              onClick={() => setApiDecision('valide')}
              className={`h-11 rounded-xl font-semibold ${
                apiDecision === 'valide'
                  ? 'bg-succes text-white'
                  : 'border border-bordure text-texte2'
              }`}
            >
              Valider
            </button>
          </div>
          {apiError && (
            <p role="alert" className="rounded-xl bg-danger1 p-3 text-sm text-danger">
              {apiError}
            </p>
          )}
          {apiNotice && (
            <p role="status" className="rounded-xl bg-succes1 p-3 text-sm text-succes">
              {apiNotice}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="h-12 w-full rounded-xl bg-bouton font-bold text-white disabled:opacity-50"
          >
            {loading ? 'Enregistrement…' : 'Confirmer la décision'}
          </button>
        </form>
      )}
    </div>
  )
}

export default IntervenantValidation

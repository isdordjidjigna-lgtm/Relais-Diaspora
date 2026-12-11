import { useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  Building2,
  Check,
  ClipboardList,
  House,
  ShoppingCart,
} from 'lucide-react'
import { apiRequest } from '../../api/client'
import type { components } from '../../api/types'

type RequestType = components['schemas']['RequestType']
type ServiceChoice = RequestType

const serviceOptions: {
  id: ServiceChoice
  type: RequestType
  title: string
  detail: string
  icon: typeof Building2
}[] = [
  {
    id: 'construction',
    type: 'construction',
    title: 'Construction',
    detail: 'Chantier, toiture, rénovation',
    icon: Building2,
  },
  {
    id: 'service',
    type: 'service',
    title: 'Service',
    detail: 'Formalités et assistance',
    icon: ClipboardList,
  },
  {
    id: 'course',
    type: 'course',
    title: 'Course',
    detail: 'Acheter et livrer des articles',
    icon: ShoppingCart,
  },
  {
    id: 'maison',
    type: 'maison',
    title: 'Maison',
    detail: '',
    icon: House,
  },
]

function getLocalDateTimeNow() {
  const date = new Date()
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset())
  return date.toISOString().slice(0, 16)
}

function NewRequest() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const requestedType = searchParams.get('type')
  const legacyChoice =
    requestedType === 'demarches'
      ? 'service'
      : requestedType === 'achats'
        ? 'course'
        : requestedType
  const initialChoice =
    serviceOptions.find(option => option.id === legacyChoice)?.id ??
    'construction'

  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [choice, setChoice] = useState<ServiceChoice>(initialChoice)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [articles, setArticles] = useState('')
  const [budget, setBudget] = useState('')
  const [lieu, setLieu] = useState('')
  const [delai, setDelai] = useState('')
  const [rendezVous, setRendezVous] = useState('')
  const [periodeDebut, setPeriodeDebut] = useState('')
  const [periodeFin, setPeriodeFin] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const selectedService =
    serviceOptions.find(option => option.id === choice) ?? serviceOptions[0]
  const minDateTime = getLocalDateTimeNow()

  function chooseService(option: (typeof serviceOptions)[number]) {
    setChoice(option.id)
    setError('')
  }

  function continueToReview() {
    if (choice === 'construction') {
      if (!title.trim() || !lieu.trim() || !description.trim()) {
        setError('Renseignez le titre, la ville et la description.')
        return
      }
      if (!Number.isSafeInteger(Number(budget)) || Number(budget) <= 0) {
        setError('Le budget doit être un montant entier positif en FCFA.')
        return
      }
    } else if (choice === 'course') {
      if (!articles.trim() || !lieu.trim() || !delai) {
        setError('Renseignez les articles, la ville et la date souhaitée.')
        return
      }
      if (!Number.isSafeInteger(Number(budget)) || Number(budget) <= 0) {
        setError('Le budget doit être un montant entier positif en FCFA.')
        return
      }
    } else if (choice === 'maison') {
      if (!title.trim() || !periodeDebut || !periodeFin) {
        setError('Renseignez l’annonce et les dates de la période.')
        return
      }
      if (periodeFin < periodeDebut) {
        setError('La date de fin doit être après la date de début.')
        return
      }
    } else {
      if (!title.trim() || !lieu.trim() || !description.trim() || !rendezVous) {
        setError('Complétez les informations et la date du rendez-vous.')
        return
      }
    }
    setError('')
    setStep(3)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (step !== 3) return
    setError('')

    let payload: components['schemas']['RequestCreate']['payload']
    let requestTitle: string
    let requestDescription: string

    if (choice === 'course') {
      const budgetValue = Number(budget)
      const requestDeadline = new Date(delai)
      const articleList = articles
        .split('\n')
        .map(item => item.trim())
        .filter(Boolean)

      if (!Number.isSafeInteger(budgetValue) || budgetValue <= 0) {
        setError('Le budget doit être un montant entier positif en FCFA.')
        setStep(2)
        return
      }
      if (articleList.length === 0) {
        setError('Ajoutez au moins un article à la liste.')
        setStep(2)
        return
      }
      if (Number.isNaN(requestDeadline.getTime())) {
        setError('Choisissez une date et une heure valides.')
        setStep(2)
        return
      }

      payload = {
        articles: articleList,
        budget_plafond: budgetValue,
        lieu_livraison: lieu,
        delai: requestDeadline.toISOString(),
      }
      requestTitle = `Course : ${articleList[0] ?? 'à livrer'}`.slice(0, 150)
      requestDescription = [
        `Articles : ${articleList.join(', ')}`,
        `Lieu de livraison : ${lieu}`,
        `Budget maximum : ${budgetValue.toLocaleString('fr-FR')} FCFA`,
        `Date souhaitée : ${requestDeadline.toLocaleString('fr-FR')}`,
      ].join('\n')
    } else if (choice === 'construction') {
      const budgetValue = Number(budget)
      if (!Number.isSafeInteger(budgetValue) || budgetValue <= 0) {
        setError('Le budget doit être un montant entier positif en FCFA.')
        setStep(2)
        return
      }

      payload = {
        description: `${title} · ${lieu}\n\n${description}`.trim(),
        devis_attendu: budgetValue,
      }
      requestTitle = title.trim()
      requestDescription = description.trim()
    } else if (choice === 'maison') {
      if (
        !title.trim() ||
        !periodeDebut ||
        !periodeFin ||
        periodeFin < periodeDebut
      ) {
        setError('Vérifiez l’annonce et les dates de la période.')
        setStep(2)
        return
      }

      payload = {
        annonce: title.trim(),
        periode_debut: periodeDebut,
        periode_fin: periodeFin,
      }
      requestTitle = title.trim().slice(0, 150)
      requestDescription = `${title.trim()}\n\nPériode : ${periodeDebut} au ${periodeFin}`
    } else {
      const appointment = new Date(rendezVous)
      if (Number.isNaN(appointment.getTime())) {
        setError('Choisissez une date de rendez-vous valide.')
        setStep(2)
        return
      }

      payload = {
        categorie: title.trim() || selectedService.title,
        description: `${lieu ? `${lieu}\n\n` : ''}${description}`.trim(),
        rendez_vous: appointment.toISOString(),
      }
      requestTitle = title.trim()
      requestDescription = `${lieu}\n\n${description}`.trim()
    }

    const requestBody: components['schemas']['RequestCreate'] = {
      type: selectedService.type,
      titre: requestTitle,
      description: requestDescription,
      payload,
    }

    setLoading(true)
    try {
      await apiRequest('/requests', {
        method: 'POST',
        body: JSON.stringify(requestBody),
      })
      navigate('/suivi')
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Une erreur est survenue lors de la publication.',
      )
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'mt-1 h-12 w-full rounded-xl border border-bordure bg-white px-4 text-sm text-texte outline-none transition placeholder:text-discret focus:border-primaire focus:ring-4 focus:ring-primaire1'

  return (
    <div className="mx-auto min-h-dvh w-full max-w-3xl bg-fond px-4 pb-8 sm:px-6 lg:max-w-5xl lg:pb-12 xl:max-w-6xl">
      <header className="-mx-4 flex items-center gap-4 bg-white px-4 py-5 sm:-mx-6 sm:px-6">
        <button
          type="button"
          onClick={() => (step > 1 ? setStep(step === 3 ? 2 : 1) : navigate(-1))}
          aria-label="Retour"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primaire1 text-primaire transition hover:bg-primaire2"
        >
          <ArrowLeft size={22} />
        </button>
        <h1 className="text-xl font-bold text-texte sm:text-2xl">
          Nouvelle demande
        </h1>
      </header>

      <form onSubmit={handleSubmit} className="pt-6">
        <div className="flex gap-2" aria-label={`Étape ${step} sur 3`}>
          {[1, 2, 3].map(item => (
            <span
              key={item}
              className={`h-2 flex-1 rounded-full ${
                item <= step ? 'bg-bouton' : 'bg-primaire2/60'
              }`}
            />
          ))}
        </div>
        <p className="mt-3 text-sm font-bold uppercase tracking-wide text-turquoise">
          Étape {step} sur 3 ·{' '}
          {step === 1
            ? 'Type de demande'
            : step === 2
              ? 'Détails'
              : 'Récapitulatif'}
        </p>

        {step === 1 && (
          <section className="mt-5 space-y-4">
            <h2 className="text-2xl font-bold text-texte sm:text-3xl">
              Quel type de demande ?
            </h2>
            <div className="space-y-3">
              {serviceOptions.map(option => {
                const Icon = option.icon
                const selected = choice === option.id
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => chooseService(option)}
                    className={`flex w-full items-center gap-4 rounded-3xl border-2 p-4 text-left shadow-sm transition sm:p-5 ${
                      selected
                        ? 'border-primaire bg-primaire1'
                        : 'border-transparent bg-white hover:border-primaire2'
                    }`}
                  >
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-primaire">
                      <Icon size={24} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold text-texte sm:text-lg">
                        {option.title}
                      </span>
                      {option.detail && (
                        <span className="mt-1 block text-sm leading-5 text-texte2">
                          {option.detail}
                        </span>
                      )}
                    </span>
                    {selected && (
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-bouton text-white">
                        <Check size={18} />
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
            <button
              type="button"
              onClick={() => setStep(2)}
              className="mt-3 h-12 w-full rounded-xl bg-bouton font-bold text-white shadow-lg shadow-fonce/15 transition hover:brightness-95"
            >
              Continuer
            </button>
          </section>
        )}

        {step === 2 && (
          <section className="mt-5 rounded-3xl border border-bordure bg-white p-5 shadow-sm sm:p-7">
            <h2 className="text-2xl font-bold text-texte">Détails</h2>
            <p className="mt-1 text-sm text-texte2">{selectedService.title}</p>
            <div className="mt-5 space-y-4">
              {choice === 'course' ? (
                <>
                  <label className="block text-sm font-semibold text-texte2">
                    Liste des articles
                    <textarea
                      required
                      rows={3}
                      value={articles}
                      onChange={event => setArticles(event.target.value)}
                      placeholder="Un article par ligne"
                      className={`${inputClass} h-auto py-3`}
                    />
                  </label>
                  <label className="block text-sm font-semibold text-texte2">
                    Ville au Togo
                    <input
                      required
                      value={lieu}
                      onChange={event => setLieu(event.target.value)}
                      placeholder="Lomé"
                      className={inputClass}
                    />
                  </label>
                  <label className="block text-sm font-semibold text-texte2">
                    Budget maximum (FCFA)
                    <input
                      required
                      type="number"
                      min="1"
                      step="1"
                      value={budget}
                      onChange={event => setBudget(event.target.value)}
                      className={inputClass}
                    />
                  </label>
                  <label className="block text-sm font-semibold text-texte2">
                    Date souhaitée
                    <input
                      required
                      type="datetime-local"
                      min={minDateTime}
                      value={delai}
                      onChange={event => setDelai(event.target.value)}
                      className={inputClass}
                    />
                  </label>
                </>
              ) : choice === 'maison' ? (
                <>
                  <label className="block text-sm font-semibold text-texte2">
                    Annonce
                    <textarea
                      required
                      rows={3}
                      value={title}
                      onChange={event => setTitle(event.target.value)}
                      placeholder="Décrivez le service attendu pour votre maison"
                      className={`${inputClass} h-auto py-3`}
                    />
                  </label>
                  <label className="block text-sm font-semibold text-texte2">
                    Début de la période
                    <input
                      required
                      type="date"
                      value={periodeDebut}
                      onChange={event => setPeriodeDebut(event.target.value)}
                      className={inputClass}
                    />
                  </label>
                  <label className="block text-sm font-semibold text-texte2">
                    Fin de la période
                    <input
                      required
                      type="date"
                      min={periodeDebut || undefined}
                      value={periodeFin}
                      onChange={event => setPeriodeFin(event.target.value)}
                      className={inputClass}
                    />
                  </label>
                </>
              ) : (
                <>
                  <label className="block text-sm font-semibold text-texte2">
                    Titre de la demande
                    <input
                      required
                      maxLength={150}
                      value={title}
                      onChange={event => setTitle(event.target.value)}
                      placeholder="Réfection d’une toiture"
                      className={inputClass}
                    />
                  </label>
                  <label className="block text-sm font-semibold text-texte2">
                    Ville au Togo
                    <input
                      required
                      value={lieu}
                      onChange={event => setLieu(event.target.value)}
                      placeholder="Kpalimé"
                      className={inputClass}
                    />
                  </label>
                  {choice === 'construction' && (
                    <label className="block text-sm font-semibold text-texte2">
                      Budget maximum (FCFA)
                      <input
                        required
                        type="number"
                        min="1"
                        step="1"
                        value={budget}
                        onChange={event => setBudget(event.target.value)}
                        placeholder="350000"
                        className={inputClass}
                      />
                    </label>
                  )}
                  <label className="block text-sm font-semibold text-texte2">
                    Description
                    <textarea
                      required
                      rows={3}
                      value={description}
                      onChange={event => setDescription(event.target.value)}
                      placeholder="Remplacement de la tôle sur 40 m²"
                      className={`${inputClass} h-auto py-3`}
                    />
                  </label>
                  {choice === 'service' && (
                    <label className="block text-sm font-semibold text-texte2">
                      Date du rendez-vous
                      <input
                        required
                        type="datetime-local"
                        min={minDateTime}
                        value={rendezVous}
                        onChange={event => setRendezVous(event.target.value)}
                        className={inputClass}
                      />
                    </label>
                  )}
                </>
              )}
              <p className="rounded-2xl bg-primaire1 p-4 text-xs leading-5 text-fonce">
                Ne partagez aucun numéro, e-mail ni lien : les échanges passent
                uniquement par la messagerie.
              </p>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="h-12 rounded-xl border border-bordure bg-white font-semibold text-texte2"
              >
                Retour
              </button>
              <button
                type="button"
                onClick={continueToReview}
                className="h-12 rounded-xl bg-bouton font-bold text-white shadow-md"
              >
                Continuer
              </button>
            </div>
            {error && (
              <p role="alert" className="mt-4 rounded-xl bg-danger1 p-3 text-sm text-danger">
                {error}
              </p>
            )}
          </section>
        )}

        {step === 3 && (
          <section className="mt-5 rounded-3xl border border-bordure bg-white p-5 shadow-sm sm:p-7">
            <h2 className="text-2xl font-bold text-texte">
              Vérifiez votre demande
            </h2>
            <dl className="mt-5 divide-y divide-bordure">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-sm text-texte2">Type de demande</dt>
                <dd className="text-right text-sm font-semibold text-texte">
                  {selectedService.title}
                </dd>
              </div>
              {title && (
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-sm text-texte2">Titre</dt>
                  <dd className="text-right text-sm font-semibold text-texte">
                    {title}
                  </dd>
                </div>
              )}
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-sm text-texte2">Ville</dt>
                <dd className="text-right text-sm font-semibold text-texte">
                  {lieu || '—'}
                </dd>
              </div>
              {budget && (
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-sm text-texte2">Budget maximum</dt>
                  <dd className="text-right text-sm font-semibold text-texte">
                    {Number(budget).toLocaleString('fr-FR')} FCFA
                  </dd>
                </div>
              )}
              <div className="py-3">
                <dt className="text-sm text-texte2">Description</dt>
                <dd className="mt-1 whitespace-pre-line text-sm font-medium text-texte">
                  {description || articles || (choice === 'maison' ? title : '') || '—'}
                </dd>
              </div>
            </dl>
            <p className="mt-4 rounded-2xl bg-primaire1 p-4 text-sm leading-5 text-fonce">
              Aucun paiement à cette étape. Vous recevrez des offres, puis vous
              choisirez un intervenant avant de sécuriser les fonds (paiement
              simulé).
            </p>

            {error && (
              <p
                role="alert"
                className="mt-4 rounded-xl bg-danger1 p-3 text-sm text-danger"
              >
                {error}
              </p>
            )}

            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setError('')
                  setStep(2)
                }}
                className="h-12 rounded-xl border border-bordure bg-white font-semibold text-texte2"
              >
                Modifier
              </button>
              <button
                type="submit"
                disabled={loading}
                className="h-12 rounded-xl bg-bouton font-bold text-white shadow-md disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? 'Publication…' : 'Publier'}
              </button>
            </div>
          </section>
        )}
      </form>
    </div>
  )
}

export default NewRequest

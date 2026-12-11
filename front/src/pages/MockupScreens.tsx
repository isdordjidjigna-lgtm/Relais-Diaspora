import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  AudioLines,
  Check,
  CheckCircle2,
  Clock3,
  FileCheck2,
  FileText,
  ImagePlus,
  Info,
  MessageCircle,
  PhoneOff,
  RotateCcw,
  ShieldCheck,
  TriangleAlert,
  WifiOff,
} from 'lucide-react'

function PageTitle({
  title,
  eyebrow,
  description,
}: {
  title: string
  eyebrow?: string
  description?: string
}) {
  return (
    <header className="mb-5">
      {eyebrow && (
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-turquoise">
          {eyebrow}
        </p>
      )}
      <h1 className="text-2xl font-bold leading-tight text-texte sm:text-3xl">
        {title}
      </h1>
      {description && (
        <p className="mt-2 text-sm leading-6 text-texte2">{description}</p>
      )}
    </header>
  )
}

function PageBack({ to }: { to: string }) {
  return (
    <Link
      to={to}
      aria-label="Retour"
      className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-primaire1 text-primaire transition hover:bg-primaire2"
    >
      <ArrowLeft size={21} />
    </Link>
  )
}

const demoOffers = [
  { name: 'Kofi M.', letter: 'K', rating: '4,8', missions: 32, days: 5, price: '310 000 FCFA', badge: 'Meilleur prix' },
  { name: 'Yao A.', letter: 'Y', rating: '4,6', missions: 18, days: 4, price: '335 000 FCFA' },
  { name: 'Edem T.', letter: 'E', rating: '4,9', missions: 41, days: 3, price: '348 000 FCFA' },
]

export function OffersReceived() {
  const [sort, setSort] = useState('Moins cher')
  const [accepted, setAccepted] = useState('')
  const { requestId } = useParams()
  const sortedOffers = [...demoOffers].sort((a, b) => {
    if (sort === 'Mieux noté') return Number(b.rating.replace(',', '.')) - Number(a.rating.replace(',', '.'))
    if (sort === 'Plus rapide') return a.days - b.days
    return Number(a.price.replace(/\D/g, '')) - Number(b.price.replace(/\D/g, ''))
  })

  return (
    <div className="px-4 py-6 sm:px-6">
      <PageBack to={requestId ? `/suivi/${requestId}` : '/suivi'} />
      <PageTitle title="Offres reçues" />
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {['Moins cher', 'Mieux noté', 'Plus rapide'].map(option => (
          <button
            key={option}
            type="button"
            aria-pressed={sort === option}
            onClick={() => setSort(option)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold ${
              sort === option ? 'bg-bouton text-white' : 'bg-white text-texte2'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 2xl:grid-cols-3">
        {sortedOffers.map(offer => (
          <article
            key={offer.name}
            className="rounded-3xl border border-bordure bg-white p-4 shadow-sm sm:p-5"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-bouton text-lg font-bold text-white">
                {offer.letter}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-bold text-texte">{offer.name}</h2>
                  {offer.badge && (
                    <span className="rounded-full bg-accent1 px-3 py-1 text-[10px] font-bold text-alerte">
                      {offer.badge}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-texte2">
                  ★ {offer.rating} · {offer.missions} missions · {offer.days} jours
                </p>
                <p className="mt-2 text-lg font-bold text-texte">{offer.price}</p>
              </div>
            </div>
            {accepted === offer.name ? (
              <div className="mt-4 space-y-3">
                <p role="status" className="rounded-xl bg-succes1 p-3 text-sm font-semibold text-succes">
                  Offre sélectionnée. Les fonds restent sécurisés jusqu’à la fin de la mission.
                </p>
                <Link
                  to="/missions/1"
                  className="flex h-11 items-center justify-center gap-2 rounded-xl bg-bouton text-sm font-bold text-white"
                >
                  Suivre la mission <ArrowRight size={16} />
                </Link>
              </div>
            ) : (
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Link
                  to="/messages/1"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-bordure text-sm font-semibold text-texte2"
                >
                  <MessageCircle size={17} /> Discuter
                </Link>
                <button
                  type="button"
                  onClick={() => setAccepted(offer.name)}
                  className="min-h-11 rounded-xl bg-bouton text-sm font-bold text-white shadow-sm"
                >
                  Accepter
                </button>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}

export function HandoverCode() {
  const [code, setCode] = useState('583271')
  const [renewed, setRenewed] = useState(false)
  const { missionId } = useParams()

  function renewCode() {
    setCode(String(Math.floor(100000 + Math.random() * 900000)))
    setRenewed(true)
  }

  return (
    <div className="px-4 py-6 sm:px-6">
      <PageBack to={missionId ? `/missions/${missionId}` : '/suivi'} />
      <section className="rounded-3xl border border-bordure bg-white p-5 text-center shadow-sm sm:p-8">
        <PageTitle title="Code de remise" />
        <p className="text-sm leading-6 text-texte2">
          Remettez ce code à l’intervenant à la fin de la mission.
        </p>
        <p className="mt-3 text-xs leading-5 text-discret">
          Le code est à usage unique. Ne le donnez qu’une fois le travail
          terminé et conforme.
        </p>
        <div className="mt-7 rounded-2xl bg-primaire1 px-4 py-5">
          <p className="text-xs font-semibold text-primaire">Votre code unique</p>
          <p className="mt-2 font-mono text-4xl font-bold tracking-[0.3em] text-fonce">
            {code}
          </p>
          <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-succes">
            <CheckCircle2 size={14} /> Valable une seule fois
          </span>
        </div>
        <p className="mt-4 text-xs leading-5 text-texte2">
          Un nouveau code rend l&apos;ancien invalide immédiatement.
        </p>
        {renewed && (
          <p role="status" className="mt-3 text-sm font-semibold text-succes">
            Nouveau code généré.
          </p>
        )}
        <button
          type="button"
          onClick={renewCode}
          className="mt-5 h-12 w-full rounded-xl bg-bouton text-sm font-bold text-white shadow-md"
        >
          <RotateCcw className="mr-2 inline" size={16} />
          Générer un nouveau code
        </button>
        <Link
          to={`/litiges/nouveau/${missionId ?? '1'}`}
          className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-danger"
        >
          <TriangleAlert size={17} /> Signaler un problème
        </Link>
      </section>
    </div>
  )
}

export function ProviderProfile() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <div className="px-4 py-6 sm:px-6">
      <PageTitle
        title="Mon dossier"
        description="Complétez vos pièces pour être vérifié par un responsable."
      />
      <div className="mb-5 rounded-2xl bg-white p-4">
        <div className="flex items-center justify-between text-sm font-semibold text-texte">
          <span>Dossier complété</span>
          <span>1 sur 3</span>
        </div>
        <div className="mt-3 h-2 rounded-full bg-primaire1">
          <div className="h-full w-1/3 rounded-full bg-bouton" />
        </div>
      </div>
      <p className="mb-4 rounded-2xl bg-alerte1 p-4 text-xs leading-5 text-alerte">
        Documents de démonstration uniquement. N&apos;importez aucune vraie pièce
        d&apos;identité.
      </p>
      <div className="space-y-3">
        {[
          ['Pièce d’identité (démo)', 'Reçu', true],
          ['Justificatif d’activité', 'En attente', false],
          ['Photos de réalisations', 'À fournir', false],
        ].map(([label, status, complete]) => (
          <label
            key={String(label)}
            className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-bordure bg-white p-4 shadow-sm"
          >
            <span className="flex items-center gap-3">
              <FileText size={20} className="text-primaire" />
              <span>
                <span className="block text-sm font-semibold text-texte">
                  {String(label)}
                </span>
                <span className="mt-1 block text-xs text-discret">
                  {String(status)}
                </span>
              </span>
            </span>
            {complete ? (
              <CheckCircle2 size={19} className="text-succes" />
            ) : (
              <input
                type="file"
                className="max-w-28 text-xs text-discret file:mr-2 file:rounded-lg file:border-0 file:bg-primaire1 file:px-2 file:py-2 file:text-primaire"
              />
            )}
          </label>
        ))}
      </div>
      <label className="mt-5 block text-sm font-semibold text-texte2">
        Domaine d&apos;activité
        <input
          defaultValue="Construction, toiture"
          className="mt-2 h-12 w-full rounded-xl border border-bordure bg-white px-4 text-sm text-texte outline-none focus:border-primaire focus:ring-4 focus:ring-primaire1"
        />
      </label>
      {submitted ? (
        <div className="mt-4 space-y-3">
          <p role="status" className="rounded-xl bg-succes1 p-3 text-sm text-succes">
            Votre dossier de démonstration a été envoyé.
          </p>
          <Link
            to="/intervenant/demandes"
            className="flex h-12 items-center justify-center rounded-xl bg-bouton font-bold text-white"
          >
            Voir les demandes disponibles
          </Link>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setSubmitted(true)}
          className="mt-5 h-12 w-full rounded-xl bg-bouton font-bold text-white shadow-md"
        >
          Envoyer mon dossier
        </button>
      )}
    </div>
  )
}

const availableRequests = [
  ['Réfection d’une toiture', 'Construction', 'Kpalimé', '350 000 FCFA'],
  ['Réparation d’une plomberie', 'Service', 'Lomé', '80 000 FCFA'],
  ['Surveillance d’une maison', 'Maison', 'Atakpamé', '150 000 FCFA'],
]

export function AvailableRequests() {
  const [filter, setFilter] = useState('Toutes')
  const filters = ['Toutes', 'Construction', 'Service', 'Course', 'Maison']
  const visibleRequests =
    filter === 'Toutes'
      ? availableRequests
      : availableRequests.filter(request => request[1] === filter)

  return (
    <div className="px-4 py-6 sm:px-6">
      <PageTitle title="Demandes disponibles" />
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {filters.map(item => (
          <button
            key={item}
            type="button"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold ${
              filter === item ? 'bg-bouton text-white' : 'bg-white text-texte2'
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 2xl:grid-cols-3">
        {visibleRequests.map(([title, type, city, budget], index) => (
          <article
            key={title}
            className="min-w-0 rounded-3xl border border-bordure bg-white p-4 shadow-sm sm:p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-bold text-texte">{title}</h2>
              <span className="shrink-0 rounded-full bg-primaire1 px-3 py-1 text-[10px] font-bold text-primaire">
                {type}
              </span>
            </div>
            <p className="mt-2 text-sm text-texte2">
              {city} · Budget max. {budget}
            </p>
            <Link
              to={`/demandes/${index + 1}/offre`}
              className="mt-4 flex h-11 items-center justify-center gap-2 rounded-xl bg-bouton text-sm font-bold text-white"
            >
              Voir et proposer une offre <ArrowRight size={16} />
            </Link>
          </article>
        ))}
      </div>
    </div>
  )
}

export function ProviderMissions() {
  const missions = [
    ['Réfection d’une toiture', 'Client Ama K. · 310 000 FCFA', 'En cours', 'bg-primaire1 text-primaire'],
    ['Réparation d’une plomberie', 'Client Yao B. · 75 000 FCFA', 'En route', 'bg-accent1 text-alerte'],
    ['Courses à livrer', 'Client Edem L. · 118 000 FCFA', 'Preuve déposée', 'bg-succes1 text-succes'],
  ]

  return (
    <div className="px-4 py-6 sm:px-6">
      <PageTitle title="Mes missions" />
      <div className="mb-4 flex gap-2">
        {['En cours', 'Terminées'].map((tab, index) => (
          <span
            key={tab}
            className={`rounded-full px-3 py-2 text-xs font-semibold ${
              index === 0 ? 'bg-bouton text-white' : 'bg-white text-texte2'
            }`}
          >
            {tab}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 2xl:grid-cols-3">
        {missions.map(([title, details, status, tone], index) => (
          <Link
            key={title}
            to={`/intervenant/missions/${index + 1}`}
            className="flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-bordure bg-white p-4 shadow-sm"
          >
            <span className="min-w-0">
              <span className="block font-bold text-texte">{title}</span>
              <span className="mt-1 block text-xs text-texte2">{details}</span>
            </span>
            <span className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-bold ${tone}`}>
              {status}
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}

export function MissionInProgress() {
  const { missionId } = useParams()
  const [proofName, setProofName] = useState('')

  return (
    <div className="px-4 py-6 sm:px-6">
      <PageTitle title="Mission en cours" />
      <section className="rounded-3xl border border-bordure bg-white p-5 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-bold text-texte">Réfection d’une toiture</h2>
          <span className="rounded-full bg-accent1 px-3 py-1 text-xs font-bold text-alerte">
            En cours
          </span>
        </div>
        <p className="mt-3 text-2xl font-bold text-texte">310 000 FCFA</p>
        <p className="mt-1 text-sm text-succes">Fonds sécurisés (simulé)</p>
        <ol className="mt-6 space-y-3">
          {['Offre acceptée', 'En cours', 'Preuve déposée', 'En route', 'Code de remise saisi'].map((step, index) => (
            <li key={step} className="flex items-center gap-3 text-sm">
              <span className={`flex h-7 w-7 items-center justify-center rounded-full ${index < 3 ? 'bg-bouton text-white' : 'bg-primaire1 text-primaire'}`}>
                {index < 3 ? <Check size={15} /> : index + 1}
              </span>
              <span className={index < 3 ? 'font-semibold text-texte' : 'text-texte2'}>{step}</span>
            </li>
          ))}
        </ol>
      </section>
      <p className="mt-4 rounded-2xl bg-primaire1 p-4 text-xs leading-5 text-fonce">
        Les photos sont horodatées par le serveur. Les métadonnées sont retirées.
      </p>
      <label className="mt-5 flex min-h-14 cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-primaire bg-white px-4 text-sm font-semibold text-primaire">
        <ImagePlus size={19} />
        {proofName || 'Déposer une photo de preuve'}
        <input
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={event => setProofName(event.target.files?.[0]?.name ?? '')}
        />
      </label>
      <Link
        to={`/intervenant/missions/${missionId ?? '1'}/saisie-code`}
        className="mt-3 flex h-12 items-center justify-center rounded-xl bg-bouton text-sm font-bold text-white"
      >
        Saisir le code de remise
      </Link>
    </div>
  )
}

export function SecureCall() {
  const navigate = useNavigate()
  const { missionId } = useParams()
  const [ended, setEnded] = useState(false)

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-nuit px-6 py-10 text-center text-white">
      <PageBack to={`/messages/${missionId ?? '1'}`} />
      <p className="text-sm font-semibold text-white/70">Appel audio sécurisé</p>
      <div className="mt-10 flex h-28 w-28 items-center justify-center rounded-full bg-white/15 text-3xl font-bold ring-8 ring-white/5">
        K
      </div>
      <h1 className="mt-5 text-2xl font-bold">Kofi M.</h1>
      <p className="mt-2 flex items-center gap-2 text-sm text-white/75">
        <AudioLines size={18} />
        {ended ? 'Appel terminé' : 'Appel en cours · 02:41'}
      </p>
      <p className="mt-6 max-w-sm text-sm leading-6 text-white/75">
        Votre numéro n&apos;est jamais affiché. Les appels passent par
        l&apos;application.
      </p>
      <button
        type="button"
        onClick={() => {
          setEnded(true)
          window.setTimeout(
            () => navigate(`/messages/${missionId ?? '1'}`),
            700,
          )
        }}
        className="mt-12 flex h-14 w-14 items-center justify-center rounded-full bg-danger text-white"
        aria-label="Terminer l’appel"
      >
        <PhoneOff size={23} />
      </button>
    </main>
  )
}

export function DisputeCreate() {
  const navigate = useNavigate()
  const [reason, setReason] = useState('Travail non conforme')
  const [description, setDescription] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    navigate('/litiges/1')
  }

  return (
    <div className="px-4 py-6 sm:px-6">
      <PageBack to="/suivi" />
      <PageTitle title="Litige" />
      <section className="rounded-2xl border border-bordure bg-white p-4 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-bold text-texte">Réfection d’une toiture</h2>
          <span className="rounded-full bg-accent1 px-3 py-1 text-[10px] font-bold text-alerte">
            Avant ouverture
          </span>
        </div>
        <p className="mt-2 text-xs text-texte2">Montant bloqué</p>
        <p className="font-bold text-texte">310 000 FCFA</p>
      </section>
      <p className="mt-4 rounded-2xl bg-alerte1 p-4 text-xs leading-5 text-alerte">
        Délai restant pour ouvrir un litige : 71 h 12 min.
      </p>
      <form onSubmit={handleSubmit} className="mx-auto mt-5 w-full max-w-4xl space-y-4">
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-texte">
            Motif du litige
          </legend>
          <div className="grid grid-cols-2 gap-2">
            {['Travail non conforme', 'Non réalisé'].map(item => (
              <button
                key={item}
                type="button"
                aria-pressed={reason === item}
                onClick={() => setReason(item)}
                className={`min-h-11 rounded-full border px-3 text-xs font-semibold ${
                  reason === item
                    ? 'border-primaire bg-primaire1 text-primaire'
                    : 'border-bordure bg-white text-texte2'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="block text-sm font-semibold text-texte">
          Description
          <textarea
            required
            rows={4}
            maxLength={1000}
            value={description}
            onChange={event => setDescription(event.target.value)}
            placeholder="Décrivez le problème sans coordonnées."
            className="mt-2 w-full rounded-xl border border-bordure bg-white px-4 py-3 text-sm outline-none focus:border-primaire focus:ring-4 focus:ring-primaire1"
          />
        </label>
        <p className="rounded-2xl bg-primaire1 p-4 text-xs leading-5 text-fonce">
          Les fonds restent bloqués jusqu&apos;à la décision du responsable.
        </p>
        <button className="h-12 w-full rounded-xl bg-danger font-bold text-white shadow-md">
          Ouvrir le litige
        </button>
      </form>
    </div>
  )
}

export function DisputeReview() {
  return (
    <div className="px-4 py-6 sm:px-6">
      <PageBack to="/suivi" />
      <PageTitle title="Litige" />
      <section className="rounded-2xl border border-bordure bg-white p-4 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-bold text-texte">Réfection d’une toiture</h2>
          <span className="rounded-full bg-accent1 px-3 py-1 text-[10px] font-bold text-alerte">
            En examen
          </span>
        </div>
        <p className="mt-2 text-xs text-texte2">Montant bloqué</p>
        <p className="font-bold text-texte">310 000 FCFA</p>
      </section>
      <p className="mt-4 rounded-2xl bg-primaire1 p-4 text-sm text-fonce">
        Votre litige est examiné par un responsable. Les fonds restent bloqués.
      </p>
      <section className="mt-5">
        <h2 className="mb-3 text-sm font-bold text-texte">Chronologie</h2>
        <ol className="space-y-3 rounded-2xl bg-white p-4">
          {[
            'Litige ouvert le 12/11 à 14:05',
            'Preuves reçues : 3 photos',
            'Réponse de l’intervenant reçue',
            'Décision du responsable',
          ].map((item, index) => (
            <li key={item} className="flex items-center gap-3 text-xs text-texte2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primaire1 text-primaire">
                {index < 3 ? <Check size={13} /> : <Clock3 size={13} />}
              </span>
              {item}
            </li>
          ))}
        </ol>
      </section>
      <button
        type="button"
        className="mt-5 h-12 w-full rounded-xl border border-bordure bg-white font-semibold text-discret"
      >
        Ajouter une précision
      </button>
    </div>
  )
}

export function DisputeDecision() {
  return (
    <div className="px-4 py-6 sm:px-6">
      <PageTitle title="Litige" />
      <section className="rounded-3xl border border-bordure bg-white p-5 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-bold text-texte">Réfection d’une toiture</h2>
          <span className="rounded-full bg-succes1 px-3 py-1 text-[10px] font-bold text-succes">
            Décision rendue
          </span>
        </div>
        <p className="mt-4 text-sm text-texte2">Montant bloqué</p>
        <p className="text-2xl font-bold text-texte">310 000 FCFA</p>
        <div className="mt-5 rounded-2xl bg-succes1 p-4 text-sm font-bold text-succes">
          Remboursement du client
        </div>
        <p className="mt-4 text-xs leading-5 text-texte2">
          Décision rendue par le responsable (simulé).
        </p>
        <h3 className="mt-5 text-sm font-bold text-texte">Motif de la décision</h3>
        <p className="mt-2 text-sm leading-6 text-texte2">
          Les photos ne montrent pas la réalisation prévue. Le montant bloqué
          est restitué.
        </p>
        <div className="mt-5 flex items-center justify-between rounded-xl bg-primaire1 p-4 text-sm">
          <span className="text-texte2">Montant remboursé</span>
          <strong className="text-texte">310 000 FCFA</strong>
        </div>
        <Link
          to="/suivi"
          className="mt-5 flex h-12 items-center justify-center rounded-xl bg-bouton font-bold text-white"
        >
          Retour au suivi
        </Link>
      </section>
    </div>
  )
}

export function AdminArbitration() {
  const [decision, setDecision] = useState<'Rembourser' | 'Verser'>('Rembourser')
  const [done, setDone] = useState(false)
  const [reason, setReason] = useState('')

  return (
    <div className="px-4 py-6 sm:px-6">
      <PageTitle title="Arbitrage" eyebrow="Responsable" />
      <section className="rounded-2xl border border-bordure bg-white p-4 shadow-sm">
        <p className="text-xs text-texte2">Litige ouvert le 12/11 à 14:05</p>
        <div className="mt-3 flex items-start justify-between gap-3">
          <h2 className="font-bold text-texte">Réfection d’une toiture</h2>
          <span className="rounded-full bg-accent1 px-3 py-1 text-[10px] font-bold text-alerte">
            En examen
          </span>
        </div>
        <dl className="mt-4 space-y-3 border-t border-bordure pt-4 text-sm">
          <div className="flex justify-between gap-2">
            <dt className="text-texte2">Client / Intervenant</dt>
            <dd className="text-right font-semibold text-texte">Ama K. · Kofi M.</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-texte2">Montant bloqué</dt>
            <dd className="font-bold text-texte">310 000 FCFA</dd>
          </div>
        </dl>
      </section>
      <p className="mt-4 rounded-2xl bg-primaire1 p-4 text-xs text-fonce">
        Preuves horodatées par le serveur
      </p>
      <section className="mt-4 space-y-3">
        <article className="rounded-2xl bg-white p-4">
          <h3 className="text-xs font-bold uppercase text-primaire">Version du client</h3>
          <p className="mt-2 text-sm leading-5 text-texte2">
            Travail non conforme : la tôle n&apos;est pas posée sur toute la surface.
          </p>
        </article>
        <article className="rounded-2xl bg-white p-4">
          <h3 className="text-xs font-bold uppercase text-primaire">Version de l’intervenant</h3>
          <p className="mt-2 text-sm leading-5 text-texte2">
            Travail terminé selon l&apos;accord, photos déposées.
          </p>
        </article>
      </section>
      <label className="mt-4 block text-sm font-semibold text-texte">
        Motif de la décision <span className="text-danger">Obligatoire</span>
        <textarea
          required
          rows={3}
          value={reason}
          onChange={event => setReason(event.target.value)}
          className="mt-2 w-full rounded-xl border border-bordure bg-white px-4 py-3 text-sm outline-none focus:border-primaire focus:ring-4 focus:ring-primaire1"
        />
      </label>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {(['Rembourser', 'Verser'] as const).map(item => (
          <button
            key={item}
            type="button"
            aria-pressed={decision === item}
            onClick={() => setDecision(item)}
            className={`h-12 rounded-xl font-bold ${
              decision === item
                ? 'bg-bouton text-white'
                : 'border border-bordure bg-white text-texte2'
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      {done ? (
        <p role="status" className="mt-4 rounded-xl bg-succes1 p-3 text-sm text-succes">
          Décision enregistrée en mode démonstration.
        </p>
      ) : (
        <button
          type="button"
          onClick={() => {
            if (reason.trim()) setDone(true)
          }}
          disabled={!reason.trim()}
          className="mt-4 h-12 w-full rounded-xl bg-bouton font-bold text-white"
        >
          Confirmer la décision
        </button>
      )}
    </div>
  )
}

export function AlertList() {
  const [filter, setFilter] = useState('À traiter')
  const [decisions, setDecisions] = useState<Record<string, string>>({})
  const alerts = [
    ['Yao A.', '0,92', '« appelle-moi au 90 xx xx »', '2e récidive sur 7 jours'],
    ['Edem T.', '0,71', '« écris-moi sur un autre réseau »', '1re récidive'],
    ['Kofi M.', '0,58', '« mon numéro finit par 12 »', 'Aucune récidive'],
  ]
  const pendingCount = alerts.filter(([name]) => !decisions[name]).length
  const visible = alerts.filter(([name, , , repeat]) => {
    if (filter === 'Traitées') return Boolean(decisions[name])
    if (filter === 'Récidives') return repeat !== 'Aucune récidive'
    return !decisions[name]
  })

  return (
    <div className="px-4 py-6 sm:px-6">
      <PageTitle
        title="Alertes"
        eyebrow="Responsable"
        description="Le système signale, un responsable décide."
      />
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {[
          ['À traiter', `À traiter · ${pendingCount}`],
          ['Récidives', 'Récidives'],
          ['Traitées', 'Traitées'],
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => setFilter(value)}
            aria-pressed={filter === value}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold ${
              filter === value ? 'bg-bouton text-white' : 'bg-white text-texte2'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 2xl:grid-cols-3">
        {visible.map(([name, score, quote, repeat]) => (
          <article key={name} className="min-w-0 rounded-3xl border border-bordure bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-bold text-texte">{name}</h2>
              <span className="rounded-full bg-accent1 px-3 py-1 text-xs font-bold text-alerte">
                Score {score}
              </span>
            </div>
            <p className="mt-3 rounded-xl bg-fond p-3 text-sm text-texte2">{quote}</p>
            <p className="mt-2 text-xs text-discret">{repeat}</p>
            {decisions[name] ? (
              <p className="mt-3 text-sm font-semibold text-succes">
                {decisions[name]} (démo)
              </p>
            ) : (
              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setDecisions(current => ({ ...current, [name]: 'Alerte ignorée' }))
                  }
                  className="h-11 rounded-xl border border-bordure bg-white text-sm font-semibold text-texte2"
                >
                  Ignorer
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setDecisions(current => ({ ...current, [name]: 'Intervenant suspendu' }))
                  }
                  className="h-11 rounded-xl bg-danger text-sm font-bold text-white"
                >
                  Suspendre
                </button>
              </div>
            )}
          </article>
        ))}
        {visible.length === 0 && (
          <p className="rounded-2xl bg-white p-4 text-sm text-texte2">
            Aucune alerte à afficher.
          </p>
        )}
      </div>
    </div>
  )
}

export function Offline() {
  const navigate = useNavigate()
  const [retrying, setRetrying] = useState(false)
  const [stillOffline, setStillOffline] = useState(false)

  return (
    <main className="flex min-h-[80dvh] flex-col items-center justify-center px-6 py-10 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-primaire1 text-primaire">
        <WifiOff size={28} />
      </span>
      <h1 className="mt-5 text-2xl font-bold text-texte">
        Vous êtes hors connexion
      </h1>
      <p className="mt-3 max-w-sm text-sm leading-6 text-texte2">
        Vos dernières demandes restent consultables. Les nouveaux messages et
        les paiements sont désactivés.
      </p>
      <p className="mt-4 max-w-sm rounded-2xl bg-primaire1 p-4 text-xs leading-5 text-fonce">
        Aucune action ne sera envoyée tant que la connexion n&apos;est pas rétablie.
      </p>
      <button
        type="button"
        onClick={() => {
          setRetrying(true)
          window.setTimeout(() => {
            setRetrying(false)
            if (navigator.onLine) navigate('/suivi')
            else setStillOffline(true)
          }, 600)
        }}
        className="mt-6 h-12 w-full max-w-sm rounded-xl bg-bouton font-bold text-white"
      >
        {retrying ? 'Vérification…' : 'Réessayer'}
      </button>
      {stillOffline && (
        <p role="status" className="mt-3 text-sm text-discret">
          Toujours hors connexion. Vous pouvez consulter les demandes enregistrées.
        </p>
      )}
      <Link to="/suivi" className="mt-4 text-sm font-semibold text-primaire">
        Voir mes demandes enregistrées
      </Link>
    </main>
  )
}

export function MessageList() {
  const conversations = [
    ['K', 'Kofi M.', 'Je commence lundi à 8 h avec mon équipe.', '09:15'],
    ['Y', 'Yao A.', 'Merci, je prépare mon offre.', 'Hier'],
    ['E', 'Edem T.', 'Les photos sont déposées.', 'Lun.'],
  ]

  return (
    <div className="px-4 py-6 sm:px-6">
      <PageTitle title="Messages" />
      <div className="grid grid-cols-1 gap-2 md:grid-cols-2 2xl:grid-cols-3">
        {conversations.map(([initial, name, message, time], index) => (
          <Link
            key={name}
            to={`/messages/${index + 1}`}
            className="flex items-center gap-3 rounded-2xl border border-bordure bg-white p-3 shadow-sm"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-turquoise1 font-bold text-primaire">
              {initial}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex justify-between gap-2">
                <span className="font-bold text-texte">{name}</span>
                <span className="text-[10px] text-discret">{time}</span>
              </span>
              <span className="mt-1 block truncate text-xs text-texte2">
                {message}
              </span>
            </span>
            {index === 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primaire text-[10px] font-bold text-white">
                2
              </span>
            )}
          </Link>
        ))}
      </div>
      <p className="mt-4 flex gap-2 rounded-2xl bg-primaire1 p-4 text-xs leading-5 text-fonce">
        <ShieldCheck className="shrink-0" size={16} />
        Les échanges de coordonnées sont bloqués dans toutes les conversations.
      </p>
    </div>
  )
}

export function ClosureReceipt() {
  return (
    <div className="px-4 py-6 sm:px-6">
      <PageTitle title="Reçu de clôture" />
      <section className="rounded-3xl border border-bordure bg-white p-5 text-center shadow-sm sm:p-7">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-succes1 text-succes">
          <FileCheck2 size={27} />
        </span>
        <h2 className="mt-4 text-lg font-bold text-texte">Mission terminée</h2>
        <p className="mt-2 text-3xl font-extrabold text-primaire">310 000 FCFA</p>
        <p className="mt-1 text-xs text-texte2">Fonds libérés à l’intervenant (simulé)</p>
        <dl className="mt-6 space-y-3 border-t border-bordure pt-5 text-left">
          {[
            ['Mission', 'Réfection d’une toiture'],
            ['Intervenant', 'Kofi M.'],
            ['Client', 'Ama K.'],
            ['Code de remise', 'Validé'],
            ['Date', 'Le 14/11 à 16:20'],
            ['Référence', 'RD-2026-00417'],
          ].map(([label, value]) => (
            <div key={label} className="flex items-start justify-between gap-3 text-sm">
              <dt className="text-texte2">{label}</dt>
              <dd className="text-right font-semibold text-texte">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <p className="mt-4 flex gap-3 rounded-2xl bg-primaire1 p-4 text-sm leading-5 text-fonce">
        <Info size={19} className="shrink-0" />
        Reçu de démonstration : aucune somme réelle n&apos;a été échangée.
      </p>
      <Link
        to="/accueil"
        className="mt-6 flex h-12 items-center justify-center rounded-xl bg-bouton font-bold text-white shadow-md"
      >
        Retour à l’accueil
      </Link>
    </div>
  )
}

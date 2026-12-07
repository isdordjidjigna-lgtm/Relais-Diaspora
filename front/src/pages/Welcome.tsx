import { Link } from 'react-router-dom'
import BrandSymbol from '../components/BrandMark'

function BrandMark() {
  return (
    <div className="text-center" aria-label="Relais Diaspora">
      <BrandSymbol className="mx-auto h-24 w-36" />
      <p className="-mt-1 text-2xl font-extrabold leading-6 tracking-[0.08em] text-primaire">
        RELAIS
      </p>
      <p className="text-2xl font-extrabold leading-6 tracking-[0.08em] text-turquoise">
        DIASPORA
      </p>
      <p className="mt-2 text-[9px] font-semibold tracking-[0.12em] text-texte2">
        CONNEXION · SOUTIEN · INITIATIVE
      </p>
    </div>
  )
}

function Welcome() {
  return (
    <main className="min-h-dvh bg-fond sm:flex sm:items-center sm:justify-center sm:px-5 sm:py-8">
      <div className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col border-x border-primaire2 bg-white px-6 pb-6 pt-10 shadow-sm sm:min-h-[min(900px,calc(100dvh-4rem))] sm:rounded-[2rem] sm:border">
        <BrandMark />

        <section className="mt-9 text-center">
          <h1 className="text-[1.65rem] font-bold leading-tight text-texte">
            Vos proches au pays,
            <br />
            servis en toute confiance
          </h1>
          <p className="mx-auto mt-4 max-w-[300px] text-sm leading-5 text-texte2">
            Déposez une demande, choisissez un intervenant vérifié et suivez la
            mission jusqu’à la remise du code.
          </p>
        </section>

        <div className="mt-auto space-y-3 pt-10">
          <Link
            to="/inscription"
            className="flex h-12 w-full items-center justify-center rounded-xl bg-bouton px-5 text-sm font-bold text-white shadow-lg shadow-fonce/15 transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaire"
          >
            Commencer
          </Link>
          <Link
            to="/connexion"
            className="flex h-12 w-full items-center justify-center rounded-xl border border-bordure bg-primaire1 px-5 text-sm font-semibold text-texte transition hover:bg-primaire2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaire"
          >
            J&apos;ai déjà un compte
          </Link>
          <p className="pt-1 text-center text-[11px] text-discret">
            Environnement de démonstration : paiements simulés
          </p>
        </div>
      </div>
    </main>
  )
}

export default Welcome

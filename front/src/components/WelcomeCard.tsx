
import { ArrowUpRight, Wallet } from 'lucide-react'

function WelcomeCard() {
  return (
    <section className="rounded-2xl bg-gradient-to-r from-blue-700 to-blue-500 p-5 text-white shadow-lg">

      <p className="text-sm text-blue-100">
        Bienvenue sur Relais Diaspora
      </p>

      <h2 className="mt-2 text-2xl font-bold">
        Votre confiance, notre priorité.
      </h2>

      <p className="mt-2 text-sm text-blue-100">
        Gérez vos demandes de services à distance
        en toute sécurité depuis votre pays de résidence.
      </p>

      <div className="mt-5 grid grid-cols-2 gap-3">

        <div className="rounded-xl bg-white/15 p-3">
          <p className="text-xs text-blue-100">
            Demandes actives
          </p>
          <p className="mt-1 text-2xl font-bold">03</p>
        </div>

        <div className="rounded-xl bg-white/15 p-3">
          <Wallet size={20} />
          <p className="mt-1 text-xs text-blue-100">
            Fonds en séquestre
          </p>
          <p className="text-xl font-bold">250 000 F</p>
        </div>

      </div>

      <button
        type="button"
        className="mt-4 flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-blue-700"
      >
        Découvrir nos services
        <ArrowUpRight size={16} />
      </button>

    </section>
  ) 
}

export default WelcomeCard

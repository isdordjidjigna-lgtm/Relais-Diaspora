
import { LockKeyhole, ShieldCheck } from 'lucide-react'

function PrivacyCard() {
  return (
    <section className="flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">

      <div className="rounded-full bg-blue-100 p-2 text-blue-700">
        <LockKeyhole size={22} />
      </div>

      <div>
        <h3 className="font-semibold text-gray-900">
          Politique « Aucun contact visible »
        </h3>

        <p className="mt-1 text-sm leading-relaxed text-gray-600">
          Vos coordonnées personnelles restent confidentielles.
          Toutes les communications passent par notre plateforme
          sécurisée.
        </p>

        <div className="mt-2 flex items-center gap-1 text-xs font-medium text-blue-700">
          <ShieldCheck size={15} />
          Protection de vos données
        </div>
      </div>

    </section>
  )
}

export default PrivacyCard


import { ArrowRight, Clock, CheckCircle } from 'lucide-react'

interface RequestCardProps {
  title: string
  provider: string
  beneficiary: string
  budget: string
  progress: number
  status: string
}

function RequestCard({
  title,
  provider,
  beneficiary,
  budget,
  progress,
  status
}: RequestCardProps) {
  return (
    <article className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">

      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-gray-900">
            {title}
          </h3>
          <p className="mt-1 text-xs text-gray-500">
            Prestataire : {provider}
          </p>
        </div>

        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
          {status}
        </span>
      </div>

      <div className="mt-4 space-y-2 text-sm text-gray-600">
        <p>Bénéficiaire : {beneficiary}</p>
        <p>Budget : <strong>{budget}</strong></p>
      </div>

      <div className="mt-4">
        <div className="mb-2 flex justify-between text-xs">
          <span className="text-gray-500">Progression</span>
          <strong>{progress}%</strong>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-blue-600"
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-1 text-xs text-gray-500">
          {progress === 100 ? (
            <CheckCircle size={15} className="text-green-600" />
          ) : (
            <Clock size={15} />
          )}
          Suivi de la demande
        </div>

        <button
          type="button"
          className="flex items-center gap-1 text-sm font-semibold text-blue-600"
        >
          Détails
          <ArrowRight size={16} />
        </button>
      </div>

    </article>
  )
}

export default RequestCard

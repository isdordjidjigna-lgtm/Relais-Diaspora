
import {
  ShoppingCart,
  Wrench,
  House,
  HardHat,
  ArrowRight
} from 'lucide-react'

interface ServiceCardProps {
  title: string
  description: string
  icon: React.ElementType
  onClick?: () => void
}

function ServiceCard({
  title,
  description,
  icon: Icon,
  onClick
}: ServiceCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-xl border border-gray-100 bg-white p-4 text-left shadow-sm transition hover:border-blue-200 hover:shadow-md"
    >
      <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
        <Icon size={24} />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-gray-900">
          {title}
        </h3>
        <p className="mt-1 text-xs text-gray-500">
          {description}
        </p>
      </div>

      <ArrowRight size={18} className="text-gray-400" />
    </button>
  )
}

export {
  ShoppingCart,
  Wrench,
  House,
  HardHat
}

export default ServiceCard

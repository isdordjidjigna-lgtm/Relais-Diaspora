import type { components } from '../../api/types'

type RequestItem = components['schemas']['Request']

export const statusLabels: Record<NonNullable<RequestItem['statut']>, string> = {
  publiee: 'Publiée',
  attribuee: 'Attribuée',
  en_cours: 'En cours',
  preuve_deposee: 'Preuve déposée',
  en_route: 'En route',
  livree: 'Livrée',
  confirmee: 'Confirmée',
  annulee: 'Annulée',
}

export const typeLabels: Record<NonNullable<RequestItem['type']>, string> = {
  course: 'Course',
  service: 'Service',
  maison: 'Maison',
  construction: 'Construction',
}

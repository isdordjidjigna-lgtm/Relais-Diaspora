const API_BASE_URL = 'http://localhost:8082/api'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function getErrorMessage(responseData: unknown, status: number): string {
  if (typeof responseData === 'string' && responseData.trim()) {
    return responseData
  }

  if (isRecord(responseData)) {
    const errors = responseData.errors
    if (isRecord(errors)) {
      const messages = Object.entries(errors).flatMap(([field, value]) => {
        const fieldMessages = Array.isArray(value) ? value : [value]
        return fieldMessages
          .filter((message): message is string => typeof message === 'string')
          .map(message => `${field}: ${message}`)
      })
      if (messages.length > 0) return messages.join('; ')
    }

    const directErrors = Object.entries(responseData)
      .filter(
        ([field, value]) =>
          !['message', 'detail', 'errors'].includes(field) &&
          (typeof value === 'string' || Array.isArray(value)),
      )
      .flatMap(([field, value]) => {
        const fieldMessages = Array.isArray(value) ? value : [value]
        return fieldMessages
          .filter((message): message is string => typeof message === 'string')
          .map(message => `${field}: ${message}`)
      })
    if (directErrors.length > 0) return directErrors.join('; ')

    const detail = responseData.detail
    if (typeof detail === 'string' && detail.trim()) return detail
    if (Array.isArray(detail)) {
      const messages = detail.flatMap(item => {
        if (typeof item === 'string') return [item]
        if (!isRecord(item) || typeof item.msg !== 'string') return []

        const location = Array.isArray(item.loc)
          ? item.loc.filter(part => typeof part === 'string').join('.')
          : ''
        return [location ? `${location}: ${item.msg}` : item.msg]
      })
      if (messages.length > 0) return messages.join('; ')
    }

    if (typeof responseData.message === 'string' && responseData.message.trim()) {
      return responseData.message
    }
  }

  if (status === 422) {
    return 'Le serveur a rejeté les données (HTTP 422) sans fournir le détail de validation.'
  }

  return `Erreur HTTP : ${status}`
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const token = localStorage.getItem('token')
  const headers = new Headers(options.headers)
  headers.set('Accept', 'application/json')

  if (
    options.body != null &&
    !(typeof FormData !== 'undefined' && options.body instanceof FormData)
  ) {
    headers.set('Content-Type', 'application/json')
  }

  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  let response: Response
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    })
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        `Connexion à l’API impossible (${API_BASE_URL}). Vérifiez que le backend est démarré et que le CORS autorise l’adresse du frontend.`,
        { cause: error },
      )
    }
    throw error
  }

  const responseText = await response.text()
  let responseData: unknown

  if (responseText.trim()) {
    try {
      responseData = JSON.parse(responseText) as unknown
    } catch {
      if (response.ok) {
        throw new Error('Le serveur a retourné une réponse invalide.')
      }
      responseData = responseText
    }
  }

  if (!response.ok) {
    throw new Error(getErrorMessage(responseData, response.status))
  }

  if (!responseText.trim()) {
    return undefined as T
  }

  return responseData as T
}
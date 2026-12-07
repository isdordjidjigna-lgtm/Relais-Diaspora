
const API_BASE_URL =
  import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api/v1'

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

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  })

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
    if (
      typeof responseData === 'object' &&
      responseData !== null &&
      'message' in responseData &&
      typeof responseData.message === 'string'
    ) {
      throw new Error(responseData.message)
    }

    if (typeof responseData === 'string' && responseData.trim()) {
      throw new Error(responseData)
    }

    throw new Error(`Erreur HTTP : ${response.status}`)
  }

  if (!responseText.trim()) {
    return undefined as T
  }

  return responseData as T
}

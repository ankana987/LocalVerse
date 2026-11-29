const API_BASE_URL = '/api'

export async function getDiscoveryBusinesses(filters = {}) {
  const searchParams = new URLSearchParams()
  for (const [key, value] of Object.entries(filters)) {
    if (value) searchParams.set(key, value)
  }

  const query = searchParams.toString()
  const response = await fetch(`${API_BASE_URL}/discovery${query ? `?${query}` : ''}`)
  const responseText = await response.text()
  let payload

  try {
    payload = responseText ? JSON.parse(responseText) : {}
  } catch {
    throw new Error('The server returned an invalid response.')
  }

  if (!response.ok || payload.success === false) {
    const error = new Error(payload.message || `Request failed (${response.status})`)
    error.status = response.status
    throw error
  }

  const businesses = Object.prototype.hasOwnProperty.call(payload, 'data')
    ? payload.data
    : payload
  if (!Array.isArray(businesses)) {
    throw new Error('The server returned an invalid discovery result.')
  }

  return businesses
}

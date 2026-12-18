const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

async function request(path, options = {}) {
  const token = localStorage.getItem('token')
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  const responseText = await response.text()
  let payload

  try {
    payload = responseText ? JSON.parse(responseText) : {}
  } catch {
    throw new Error('The server returned an invalid response.')
  }

  if (!response.ok || payload.success === false) {
    const firstFieldError = Array.isArray(payload.errors)
      ? payload.errors.map((item) => item.message).filter(Boolean).join(' ')
      : ''
    const error = new Error(firstFieldError || payload.message || `Request failed (${response.status})`)
    error.status = response.status
    error.details = payload.errors || null
    throw error
  }

  return Object.prototype.hasOwnProperty.call(payload, 'data') ? payload.data : payload
}

function post(path, data) {
  return request(path, { method: 'POST', body: JSON.stringify(data) })
}

function put(path, data) {
  return request(path, { method: 'PUT', body: JSON.stringify(data) })
}

export function loginUser(credentials) {
  return post('/auth/login', credentials)
}

export function registerUser(data) {
  return post('/auth/register', data)
}

export function getCurrentUser() {
  return request('/auth/me')
}

export function createBusiness(data) {
  return post('/businesses', data)
}

export function getBusinesses() {
  return request('/businesses')
}

export function getProducts() {
  return request('/products')
}

export function getBusinessById(id) {
  return request(`/businesses/${encodeURIComponent(id)}`)
}

export function updateBusiness(id, data) {
  return put(`/businesses/${encodeURIComponent(id)}`, data)
}

export function getBusinessProducts(businessId) {
  return request(`/businesses/${encodeURIComponent(businessId)}/products`)
}

export function addProduct(businessId, data) {
  return post(`/businesses/${encodeURIComponent(businessId)}/products`, data)
}

export function updateProduct(productId, data) {
  return put(`/products/${encodeURIComponent(productId)}`, data)
}

export function deleteProduct(productId) {
  return request(`/products/${encodeURIComponent(productId)}`, { method: 'DELETE' })
}

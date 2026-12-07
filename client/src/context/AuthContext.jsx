import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { getCurrentUser, loginUser, registerUser } from '../services/api.js'

const AuthContext = createContext(null)

const USER_STORAGE_KEY = 'localverse_user'

function readStoredUser() {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '')
  const [user, setUser] = useState(() => (localStorage.getItem('token') ? readStoredUser() : null))
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem('token')))

  const persistSession = useCallback((nextToken, nextUser) => {
    localStorage.setItem('token', nextToken)
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser))
    setToken(nextToken)
    setUser(nextUser)
    setLoading(false)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('token')
    localStorage.removeItem(USER_STORAGE_KEY)
    setToken('')
    setUser(null)
    setLoading(false)
  }, [])

  useEffect(() => {
    let active = true
    if (!token) {
      return undefined
    }

    getCurrentUser()
      .then((result) => {
        if (!active) return
        if (result?.user) {
          setUser(result.user)
          localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(result.user))
        }
      })
      .catch((error) => {
        if (!active) return
        if (error.status === 401 || error.status === 404) {
          logout()
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [token, logout])

  const login = useCallback(
    async (credentials) => {
      const result = await loginUser(credentials)
      persistSession(result.token, result.user)
      return result.user
    },
    [persistSession],
  )

  const register = useCallback(
    async (payload) => {
      const result = await registerUser(payload)
      persistSession(result.token, result.user)
      return result.user
    },
    [persistSession],
  )

  const value = {
    user,
    token,
    loading,
    isAuthenticated: Boolean(token && user),
    login,
    register,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider')
  }
  return ctx
}

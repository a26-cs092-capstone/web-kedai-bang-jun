import { createContext, useContext, useState } from 'react'
import { simulateLogin } from '../auth/authSimulation'

const AuthContext = createContext(null)
const AUTH_SESSION_KEY = 'kedai-bang-jun-dev-authenticated'

function readSessionStatus() {
  try {
    return window.sessionStorage.getItem(AUTH_SESSION_KEY) === 'true'
  } catch {
    return false
  }
}

function writeSessionStatus(authenticated) {
  try {
    if (authenticated) window.sessionStorage.setItem(AUTH_SESSION_KEY, 'true')
    else window.sessionStorage.removeItem(AUTH_SESSION_KEY)
  } catch {
    // Sesi tetap berfungsi di memori jika penyimpanan browser tidak tersedia.
  }
}

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(readSessionStatus)

  async function signIn() {
    const result = await simulateLogin()
    if (!result.authenticated) return false

    writeSessionStatus(true)
    setIsAuthenticated(true)
    return true
  }

  function signOut() {
    writeSessionStatus(false)
    setIsAuthenticated(false)
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth harus digunakan di dalam AuthProvider.')
  return context
}

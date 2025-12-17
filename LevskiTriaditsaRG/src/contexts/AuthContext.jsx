import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

// Simple admin authentication - in production, use a proper backend
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'levski2025' // Change this in production!
}

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('adminAuth') === 'true'
  })
  const [adminUser, setAdminUser] = useState(null)

  useEffect(() => {
    if (isAuthenticated) {
      setAdminUser({ username: 'admin', role: 'Administrator' })
    } else {
      setAdminUser(null)
    }
  }, [isAuthenticated])

  const login = (username, password) => {
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      setIsAuthenticated(true)
      localStorage.setItem('adminAuth', 'true')
      return { success: true }
    }
    return { success: false, error: 'Invalid credentials' }
  }

  const logout = () => {
    setIsAuthenticated(false)
    setAdminUser(null)
    localStorage.removeItem('adminAuth')
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, adminUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}


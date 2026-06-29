import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Initialize auth state from localStorage
  useEffect(() => {
    const token = localStorage.getItem('authToken')
    if (token) {
      // Verify token is still valid (optional - call backend to validate)
      setIsAuthenticated(true)
      // TODO: Fetch user data from API
    }
    setIsLoading(false)
  }, [])

  const login = (email, password) => {
    // TODO: Call backend API to authenticate
    setIsAuthenticated(true)
    setUser({ email })
    localStorage.setItem('authToken', 'token-here')
  }

  const logout = () => {
    setIsAuthenticated(false)
    setUser(null)
    localStorage.removeItem('authToken')
  }

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

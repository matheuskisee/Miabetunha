import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('mia_user')
    if (stored) setUser(JSON.parse(stored))
    setLoading(false)
  }, [])

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('mia_users') || '[]')
    const found = users.find(u => u.email === email && u.password === password)
    if (!found) throw new Error('Email ou senha incorretos.')
    const u = { email: found.email, name: found.name }
    setUser(u)
    localStorage.setItem('mia_user', JSON.stringify(u))
    return u
  }

  const register = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('mia_users') || '[]')
    if (users.find(u => u.email === email)) throw new Error('Este email já está cadastrado.')
    const newUser = { name, email, password }
    users.push(newUser)
    localStorage.setItem('mia_users', JSON.stringify(users))
    const u = { email, name }
    setUser(u)
    localStorage.setItem('mia_user', JSON.stringify(u))
    return u
  }

  const loginAsGuest = () => {
    const u = { email: 'visitante@mia.ai', name: 'Visitante', guest: true }
    setUser(u)
    localStorage.setItem('mia_user', JSON.stringify(u))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('mia_user')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, loginAsGuest, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)

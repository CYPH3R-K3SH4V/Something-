import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import api from '../lib/api.js'

const AuthCtx = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('user')
    return raw ? JSON.parse(raw) : null
  })

  useEffect(() => {
    if (token) localStorage.setItem('token', token)
    else localStorage.removeItem('token')
  }, [token])

  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user))
    else localStorage.removeItem('user')
  }, [user])

  useEffect(() => {
    if (token) api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    else delete api.defaults.headers.common['Authorization']
  }, [token])

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password })
    setToken(data.token)
    setUser(data.user)
  }

  const signup = async (email, password) => {
    const { data } = await api.post('/auth/signup', { email, password })
    setToken(data.token)
    setUser(data.user)
  }

  const logout = () => {
    setToken(null)
    setUser(null)
  }

  const refreshBalance = useCallback(async () => {
    if (!token) return
    const { data } = await api.get('/wallet/balance')
    setUser((u) => u ? { ...u, balance: data.balance } : u)
  }, [token])

  const deposit = async (amount) => {
    await api.post('/wallet/deposit', { amount })
    await refreshBalance()
  }

  const withdraw = async (amount) => {
    await api.post('/wallet/withdraw', { amount })
    await refreshBalance()
  }

  const value = { token, user, setUser, login, signup, logout, refreshBalance, deposit, withdraw }
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>
}

export function useAuth() {
  return useContext(AuthCtx)
}
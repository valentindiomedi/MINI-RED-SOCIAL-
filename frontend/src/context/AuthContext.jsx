// Archivo comentado automáticamente: se agregan comentarios descriptivos SIN modificar el código.
// IMPORTS: dependencias necesarias
import React, { createContext, useContext, useMemo, useState, useEffect } from 'react'
// IMPORTS: dependencias necesarias
import api from '../services/api.js'

const AuthContext = createContext(null)

function decodeJwt(token) {
  try {
    const [, payload] = token.split('.')
    const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
    return JSON.parse(decodeURIComponent(escape(json)))
  } catch {
    return null
  }
}

// Exporta una función/middleware
export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [user, setUser] = useState(() => {
    const t = localStorage.getItem('token')
    return t ? decodeJwt(t) : null
  })

// Efecto lateral (React)
  useEffect(() => {
    if (token) localStorage.setItem('token', token)
    else localStorage.removeItem('token')
  }, [token])

  const login = async (correo, password) => {
    const { data } = await api.post('/auth/login', { correo, password })
    setToken(data.token)
    setUser(decodeJwt(data.token))
    return true
  }

  // 👇 ahora acepta ciudad y la envía al backend
  const registro = async (nombre, correo, password, ciudad) => {
    await api.post('/auth/registro', { nombre, correo, password, ciudad })
    const { data } = await api.post('/auth/login', { correo, password })
    setToken(data.token)
    setUser(decodeJwt(data.token))
    return true
  }

  const logout = () => { setToken(null); setUser(null) }

  const value = useMemo(() => ({ token, user, login, registro, logout }), [token, user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// Exporta una función/middleware
export function useAuth() { return useContext(AuthContext) }


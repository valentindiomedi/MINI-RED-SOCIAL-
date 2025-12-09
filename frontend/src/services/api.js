// Archivo comentado automáticamente: se agregan comentarios descriptivos SIN modificar el código.

// IMPORTS: dependencias necesarias
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:4000/api',
  headers: { 'Content-Type': 'application/json' }
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Helpers que normalizan errores en formato { error: true, mensaje: '...' }
async function safeGet(url, config) {
  try {
    const res = await api.get(url, config)
    return { error: false, data: res.data }
  } catch (e) {
    return { error: true, mensaje: e?.response?.data?.mensaje || 'Error en la petición' }
  }
}

async function safePost(url, data, config) {
  try {
    const res = await api.post(url, data, config)
    return { error: false, data: res.data }
  } catch (e) {
    return { error: true, mensaje: e?.response?.data?.mensaje || 'Error en la petición' }
  }
}

async function safePut(url, data, config) {
  try {
    const res = await api.put(url, data, config)
    return { error: false, data: res.data }
  } catch (e) {
    return { error: true, mensaje: e?.response?.data?.mensaje || 'Error en la petición' }
  }
}

async function safePatch(url, data, config) {
  try {
    const res = await api.patch(url, data, config)
    return { error: false, data: res.data }
  } catch (e) {
    return { error: true, mensaje: e?.response?.data?.mensaje || 'Error en la petición' }
  }
}

async function safeDelete(url, config) {
  try {
    const res = await api.delete(url, config)
    return { error: false, data: res.data }
  } catch (e) {
    return { error: true, mensaje: e?.response?.data?.mensaje || 'Error en la petición' }
  }
}

export const apiHelpers = {
  get: safeGet,
  post: safePost,
  put: safePut,
  patch: safePatch,
  del: safeDelete
}

export default api


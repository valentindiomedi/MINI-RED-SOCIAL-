// Archivo comentado automáticamente: se agregan comentarios descriptivos SIN modificar el código.

// IMPORTS: dependencias necesarias
import { useState } from 'react'
// IMPORTS: dependencias necesarias
import { useNavigate } from 'react-router-dom'
// IMPORTS: dependencias necesarias
import { useAuth } from '../context/AuthContext.jsx'

// Componente principal exportado (React)
export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [correo, setCorreo] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      await login(correo, password)
      navigate('/usuarios')
    } catch (e) {
      setError(e?.response?.data?.mensaje || 'Error al iniciar sesión')
    } finally {
      setLoading(false)
    }
  }


  return (
    <div className="card">
      <h2>Iniciar sesión</h2>
      {error && <div className="card" style={{background:'#1b1b1f'}}>{error}</div>}
      <form onSubmit={handleSubmit}>
        <label>Correo</label>
        <input value={correo} onChange={e=>setCorreo(e.target.value)} placeholder="correo@dominio.com" />
        <div className="spacer"></div>
        <label>Contraseña</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="********" />
        <div className="spacer"></div>
        <button className="btn" disabled={loading}>{loading ? 'Ingresando...' : 'Entrar'}</button>
      </form>
    </div>
  )
}

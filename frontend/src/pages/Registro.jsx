
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Registro() {
  const { registro } = useAuth()
  const navigate = useNavigate()
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [password, setPassword] = useState('')
  const [ciudad, setCiudad] = useState('')   // 👈 nuevo
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      await registro(nombre, correo, password, ciudad)
      navigate('/usuarios')
    } catch (e) {
      setError(e?.response?.data?.mensaje || 'Error al registrarse')
    } finally {
      setLoading(false)
    }
  }


  return (
    <div className="card">
      <h2>Registro</h2>
      {error && <div className="card" style={{background:'#1b1b1f'}}>{error}</div>}
      <form onSubmit={handleSubmit}>
        <label>Nombre</label>
        <input value={nombre} onChange={e=>setNombre(e.target.value)} placeholder="Tu nombre" />
        <div className="spacer"></div>
        <label>Correo</label>
        <input value={correo} onChange={e=>setCorreo(e.target.value)} placeholder="correo@dominio.com" />
        <div className="spacer"></div>
        <label>Ciudad</label>
        <input value={ciudad} onChange={e=>setCiudad(e.target.value)} placeholder="Ej: Córdoba" />
        <div className="spacer"></div>
        <label>Contraseña</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="********" />
        <div className="spacer"></div>
        <button className="btn" disabled={loading}>{loading ? 'Creando...' : 'Crear cuenta'}</button>
      </form>
    </div>
  )
}



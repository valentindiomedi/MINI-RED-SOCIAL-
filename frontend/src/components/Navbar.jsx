// Archivo comentado automáticamente: se agregan comentarios descriptivos SIN modificar el código.
// src/components/Navbar.jsx
// IMPORTS: dependencias necesarias
import { Link, useNavigate } from 'react-router-dom'
// IMPORTS: dependencias necesarias
import { useEffect, useState } from 'react'
// IMPORTS: dependencias necesarias
import { useAuth } from '../context/AuthContext.jsx'
// IMPORTS: dependencias necesarias
import { apiHelpers } from '../services/api.js'

// Componente principal exportado (React)
export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  // Estado de cuenta
  const [activo, setActivo] = useState(true)
  const [cargandoPerfil, setCargandoPerfil] = useState(false)
  const [cambiando, setCambiando] = useState(false)
  const [eliminando, setEliminando] = useState(false)
  const logueado = Boolean(user?.id)

  // Traer perfil (para leer "activo")
// Efecto lateral (React)
  useEffect(() => {
    const cargarPerfil = async () => {
      if (!logueado) return
      try {
        setCargandoPerfil(true)
        const res = await apiHelpers.get('/auth/perfil') // { id, nombre, correo, ciudad, activo }
        if (!res.error) {
          const data = res.data
          if (typeof data?.activo === 'boolean') setActivo(data.activo)
        } else {
          console.warn('No se pudo cargar perfil:', res.mensaje)
        }
      } catch (e) {
        console.warn('No se pudo cargar el perfil:', e?.response?.data || e?.message)
      } finally {
        setCargandoPerfil(false)
      }
    }
    cargarPerfil()
  }, [logueado])

  // Toggle estado propio
  const toggleEstado = async () => {
    if (!logueado) return
    try {
      setCambiando(true)
      const nuevo = !activo
      const res = await apiHelpers.patch('/usuarios/estado', { activo: nuevo })
      if (res.error) throw new Error(res.mensaje)
      setActivo(nuevo)
    } catch (e) {
      alert(e?.message || 'No se pudo cambiar el estado')
    } finally {
      setCambiando(false)
    }
  }

  // Eliminar la cuenta propia (borra usuario, publicaciones y comentarios)
  const eliminarCuenta = async () => {
    if (!logueado) return
    const ok = confirm(
      'Esta acción eliminará PERMANENTEMENTE tu cuenta, publicaciones y comentarios. ¿Deseás continuar?'
    )
    if (!ok) return
    try {
      setEliminando(true)
      const res = await apiHelpers.del('/usuarios/me')  // <- endpoint backend
      if (res.error) throw new Error(res.mensaje)
      // cerrar sesión y redirigir
      logout()
      navigate('/')
      alert('Tu cuenta fue eliminada correctamente.')
    } catch (e) {
      alert(e?.message || 'No se pudo eliminar la cuenta')
    } finally {
      setEliminando(false)
    }
  }

  const handleLogout = () => { logout(); navigate('/') }

// Render de la UI (React)
  return (
    <nav style={{ background: '#111827', borderBottom: '1px solid #1f2937' }}>
      <div className="container nav-inner">
        <div className="links">
          <Link to="/"><strong>Mini Red Social</strong></Link>
          <Link to="/usuarios">Usuarios</Link>
          <Link to="/explorar">Explorar</Link>
        </div>

        <div className="links">
          {logueado ? (
            <>
              <span className="muted">
                Conectado como <strong>{user.correo}</strong> (id: {user.id})
              </span>

              <span
                style={{
                  padding: '0.25rem 0.6rem',
                  borderRadius: 999,
                  border: '1px solid #334155',
                  background: activo ? '#064e3b' : '#3f1d1d',
                  color: '#e6ebf0',
                  fontSize: '0.85rem'
                }}
                title={activo ? 'Tu cuenta está activa' : 'Tu cuenta está inactiva'}
              >
                {cargandoPerfil ? '...' : (activo ? 'Activo' : 'Inactivo')}
              </span>

              <button
                className="btn secondary"
                onClick={toggleEstado}
                disabled={cargandoPerfil || cambiando || eliminando}
                title="Cambiar estado de tu cuenta"
              >
                {cambiando ? 'Guardando...' : (activo ? 'Desactivar cuenta' : 'Activar cuenta')}
              </button>

              {/* Botón ELIMINAR CUENTA propia */}
              <button
                className="btn danger"
                onClick={eliminarCuenta}
                disabled={cargandoPerfil || cambiando || eliminando}
                title="Eliminar definitivamente tu cuenta"
              >
                {eliminando ? 'Eliminando...' : 'Eliminar cuenta'}
              </button>

              <button className="btn secondary" onClick={handleLogout}>Salir</button>
            </>
          ) : (
            <>
              <Link to="/login">Entrar</Link>
              <Link to="/registro">Registrarse</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}


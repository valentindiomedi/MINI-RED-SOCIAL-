// Archivo comentado automáticamente: se agregan comentarios descriptivos SIN modificar el código.

// IMPORTS: dependencias necesarias
import { useState } from 'react'
// IMPORTS: dependencias necesarias
import api from '../services/api.js'
// IMPORTS: dependencias necesarias
import Cargando from '../components/Cargando.jsx'

// Componente principal exportado (React)
export default function Explorar() {
  const [ciudad, setCiudad] = useState('')
  const [lista, setLista] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const buscar = async (e) => {
    e?.preventDefault()
    setLoading(true); setError('')
    try {
      const { data } = await api.get('/publicaciones', { params: { ciudad } })
      const arr = data.datos || data
      setLista(Array.isArray(arr) ? arr : [])
    } catch (e) {
      setError(e?.response?.data?.mensaje || 'Error buscando publicaciones')
    } finally {
      setLoading(false)
    }
  }

// Render de la UI (React)
  return (
    <div>
      <h2>Explorar publicaciones por ciudad</h2>
      <form className="row" onSubmit={buscar}>
        <input placeholder="Ej: Córdoba, Rosario, Buenos Aires..." value={ciudad} onChange={e=>setCiudad(e.target.value)} />
        <button className="btn">Buscar</button>
      </form>
      <div className="spacer"></div>
      {loading ? <Cargando /> : error ? <div className="card">{error}</div> : (
        <div>
          {lista.length === 0 && <div className="card">Sin resultados</div>}
          {lista.map(p => (
            <div key={p.id} className="card">
              <div><strong>{p.titulo}</strong></div>
              <div className="muted">Autor: #{p.usuarioId} — {p.Usuario?.nombre} {p.Usuario?.ciudad ? `( ${p.Usuario.ciudad} )` : ''}</div>
              <div className="spacer"></div>
              <div style={{whiteSpace:'pre-wrap'}}>{p.cuerpo}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}



import { useEffect, useMemo, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { apiHelpers } from '../services/api.js'
import Cargando from '../components/Cargando.jsx'
import PostItem from '../components/PostItem.jsx'
import Comments from '../components/Comments.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import Alerta from '../components/Alerta.jsx'


export default function Publicaciones() {
  const { id } = useParams()
  const { user } = useAuth()
  const [lista, setLista] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filtro, setFiltro] = useState('')
  const [orden, setOrden] = useState('')
  const [titulo, setTitulo] = useState('')
  const [cuerpo, setCuerpo] = useState('')
  const esPropietario = useMemo(() => user && String(user.id) === String(id), [user, id])

  const [searchParams, setSearchParams] = useSearchParams()

  const cargar = async () => {
    setLoading(true); setError('')
    try {
      const res = await apiHelpers.get(`/usuarios/${id}/publicaciones`)
      if (res.error) {
        setError(res.mensaje)
        setLista([])
      } else {
        const data = res.data
        const arr = data.datos || data
        setLista(Array.isArray(arr) ? arr : [])
      }
    } catch (e) {
      setError('Error cargando publicaciones')
    } finally {
      setLoading(false)
    }
  }

  
  useEffect(() => {
    const f = searchParams.get('filtro') || ''
    const o = searchParams.get('orden') || ''
    setFiltro(f)
    setOrden(o)
    cargar()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  
  useEffect(() => {
    const params = {}
    if (filtro) params.filtro = filtro
    if (orden) params.orden = orden
    setSearchParams(params)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtro, orden])

  const crear = async (e) => {
    e.preventDefault()
    try {
      const res = await apiHelpers.post('/publicaciones', { titulo, cuerpo })
      if (res.error) throw new Error(res.mensaje)
      setTitulo(''); setCuerpo('')
      await cargar()
    } catch (e) {
      alert(e?.message || 'No se pudo crear la publicación')
    }
  }

  const eliminar = async (postId) => {
    if (!confirm('¿Eliminar publicación?')) return
    try {
      const res = await apiHelpers.del(`/publicaciones/${postId}`)
      if (res.error) throw new Error(res.mensaje)
      await cargar()
    } catch (e) {
      alert(e?.message || 'No se pudo eliminar')
    }
  }

  const filtradas = useMemo(() => {
    const t = filtro.trim().toLowerCase()
    let arr = Array.isArray(lista) ? lista.slice() : []
    if (t) {
      arr = arr.filter(p => (p.titulo || '').toLowerCase().includes(t) || (p.cuerpo || '').toLowerCase().includes(t))
    }

    
    switch (orden) {
      case 'fecha_asc':
        arr.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
        break
      case 'fecha_desc':
        arr.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        break
      case 'titulo_az':
        arr.sort((a, b) => (a.titulo || '').localeCompare(b.titulo || ''))
        break
      case 'titulo_za':
        arr.sort((a, b) => (b.titulo || '').localeCompare(a.titulo || ''))
        break
      default:
        break
    }

    return arr
  }, [lista, filtro, orden])

  return (
    <div>
      <h2>Publicaciones del usuario #{id}</h2>
      <div className="row">
        <input placeholder="Filtrar por titulo o cuerpo..." value={filtro} onChange={e=>setFiltro(e.target.value)} />
        <select value={orden} onChange={e=>setOrden(e.target.value)} className="btn secondary">
          <option value="">Ordenar...</option>
          <option value="fecha_desc">Fecha (recientes primero)</option>
          <option value="fecha_asc">Fecha (antiguas primero)</option>
          <option value="titulo_az">Titulo A - Z</option>
          <option value="titulo_za">Titulo Z - A</option>
        </select>
      </div>
      <div className="spacer"></div>

      {esPropietario && (
        <div className="card">
          <h3>Nueva publicacion</h3>
          <form onSubmit={crear}>
            <label>Titulo</label>
            <input value={titulo} onChange={e=>setTitulo(e.target.value)} required />
            <div className="spacer"></div>
            <label>Cuerpo</label>
            <textarea rows="5" value={cuerpo} onChange={e=>setCuerpo(e.target.value)} required />
            <div className="spacer"></div>
            <button className="btn">Publicar</button>
          </form>
        </div>
      )}

      {loading ? (
        <Cargando />
      ) : error ? (
        <Alerta>{error}</Alerta>
      ) : (
        <div>
          {filtradas.length === 0 ? (
            <Alerta tipo="warning">Sin publicaciones para mostrar</Alerta>
          ) : (
            filtradas.map(p => (
              <div key={p.id}>
                <PostItem post={p} puedeEliminar={esPropietario} onEliminar={eliminar} />
                <Comments postId={p.id} currentUserId={user?.id} />
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}

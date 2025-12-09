import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { apiHelpers } from '../services/api.js'
import Cargando from '../components/Cargando.jsx'
import Alerta from '../components/Alerta.jsx'
import Comments from '../components/Comments.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function PublicacionDetalle() {
  const { id } = useParams()
  const { user } = useAuth()
  const [publicacion, setPublicacion] = useState(null)
  const [pubLoading, setPubLoading] = useState(true)
  const [pubError, setPubError] = useState('')
  const [editing, setEditing] = useState(false)
  const [editTitulo, setEditTitulo] = useState('')
  const [editCuerpo, setEditCuerpo] = useState('')
  const navigate = useNavigate()

  const cargar = async () => {
    setPubLoading(true); setPubError('')
    try {
      const res = await apiHelpers.get(`/publicaciones/${id}`)
      if (res.error) {
        setPublicacion(null)
        setPubError(res.mensaje)
      } else {
        const data = res.data
        setPublicacion(data || null)
        if (data) {
          setEditTitulo(data.titulo || '')
          setEditCuerpo(data.cuerpo || '')
        }
      }
    } catch (e) {
      setPubError('Error cargando publicación')
    } finally {
      setPubLoading(false)
    }
  }

  useEffect(() => { cargar() }, [id])

  return (
    <div>
      {/* Se manejan separadamente los estados de la publicación para no bloquear la carga de comentarios */}
      {pubLoading ? (
        <Cargando />
      ) : pubError ? (
        <Alerta>{pubError}</Alerta>
      ) : publicacion ? (
        <div>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <h2 style={{margin:0}}>{publicacion.titulo}</h2>
            {String(publicacion.usuarioId) === String(user?.id) && (
              <div className="row">
                <button className="btn secondary" onClick={() => setEditing(e => !e)}>{editing ? 'Cancelar' : 'Editar'}</button>
                <button className="btn danger" onClick={async () => {
                  if (!confirm('Eliminar publicacion?')) return
                  try {
                    const res = await apiHelpers.del(`/publicaciones/${publicacion.id}`)
                    if (res.error) throw new Error(res.mensaje)
                    navigate(`/usuarios/${publicacion.usuarioId}/publicaciones`)
                  } catch (err) { alert(err?.message || 'No se pudo eliminar') }
                }}>Borrar</button>
              </div>
            )}
          </div>

          <div className="muted">Por {publicacion.Usuario?.nombre ?? `usuario #${publicacion.usuarioId}`} - {new Date(publicacion.createdAt).toLocaleString()}</div>

          <div className="spacer"></div>

          {editing ? (
            <div className="card">
              <label>Titulo</label>
              <input value={editTitulo} onChange={e=>setEditTitulo(e.target.value)} />
              <div className="spacer"></div>
              <label>Cuerpo</label>
              <textarea rows="6" value={editCuerpo} onChange={e=>setEditCuerpo(e.target.value)} />
              <div className="spacer"></div>
              <div className="row">
                <button className="btn" onClick={async () => {
                  try {
                    const res = await apiHelpers.put(`/publicaciones/${publicacion.id}`, { titulo: editTitulo, cuerpo: editCuerpo })
                    if (res.error) throw new Error(res.mensaje)
                    setEditing(false)
                    await cargar()
                  } catch (err) { alert(err?.message || 'No se pudo editar') }
                }}>Guardar</button>
                <Link className="btn secondary" to={`/usuarios/${publicacion.usuarioId}/publicaciones`} style={{textDecoration:'none'}}>Volver</Link>
              </div>
            </div>
          ) : (
            <>
              <div className="card" style={{whiteSpace:'pre-wrap'}}>{publicacion.cuerpo}</div>
            </>
          )}
        </div>
      ) : (
        <Alerta tipo="warning">Publicacion no encontrada</Alerta>
      )}

      <div className="spacer"></div>
      {/* Los comentarios se muestran siempre (o cuando el postId existe). Si la publicación falló, igual mostramos los comentarios del id solicitado. */}
      <Comments postId={publicacion?.id ?? id} currentUserId={user?.id} />
    </div>
  )
}


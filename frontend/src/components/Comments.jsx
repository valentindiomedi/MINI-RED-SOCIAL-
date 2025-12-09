// Archivo comentado automáticamente: se agregan comentarios descriptivos SIN modificar el código.

// IMPORTS: dependencias necesarias
import { useEffect, useMemo, useState } from 'react'
// IMPORTS: dependencias necesarias
import { apiHelpers } from '../services/api.js'
import ComentarioForm from './ComentarioForm.jsx'
import Alerta from './Alerta.jsx'

function buildTree(list) {
  const byId = new Map()
  const roots = []
  list.forEach(c => byId.set(c.id, { ...c, hijos: [] }))
  list.forEach(c => {
    const node = byId.get(c.id)
    if (c.parentId && byId.has(c.parentId)) {
      byId.get(c.parentId).hijos.push(node)
    } else {
      roots.push(node)
    }
  })
  return roots
} // Construye un árbol de comentarios a partir de una lista plana
//que hace esta función?
// Esta función toma una lista plana de comentarios y construye una estructura de árbol basada en las relaciones padre-hijo definidas por el 
// campo `parentId`. 
// Cada comentario que tiene un `parentId` se agrega como hijo del comentario correspondiente, mientras que los comentarios sin `parentId` se 
// consideran raíces del árbol.

// Componente principal exportado (React)
export default function Comments({ postId, currentUserId }) {
  const [lista, setLista] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  // nuevo comentario ahora lo maneja ComentarioForm localmente
  const [alerta, setAlerta] = useState('')

  const cargar = async () => {
    setLoading(true); setError(''); setAlerta('')
    try {
      const res = await apiHelpers.get(`/publicaciones/${postId}/comentarios`)
      if (res.error) {
        setError(res.mensaje)
      } else {
        const data = res.data
        const arr = Array.isArray(data) ? data : (data.datos || [])
        setLista(arr)
      }
    } catch (e) {
      setError('Error cargando comentarios')
    } finally {
      setLoading(false)
    }
  }
  //que hace esta función?
  // Esta función asíncrona carga los comentarios asociados a una publicación específica desde una API. 
  // Actualiza el estado del componente para reflejar el proceso de carga, maneja errores potenciales y almacena la lista de comentarios obtenida en el estado local.

// Efecto lateral (React)
  useEffect(() => { cargar() }, [postId])

  const enviar = async (/*e*/) => { /* deprecated: use submitNuevo(cuerpo) */ }

  const submitNuevo = async (cuerpoParam) => {
    setAlerta('')
    const cuerpo = (cuerpoParam || '').trim()
    if (!cuerpo) { setAlerta('El comentario no puede estar vacío'); return }
    const tmpId = `tmp-${Date.now()}`
    const temp = { id: tmpId, cuerpo, usuarioId: currentUserId, parentId: null, createdAt: new Date().toISOString(), Usuario: { nombre: 'Tú' } }
    setLista(l => [temp, ...l])
    const res = await apiHelpers.post(`/publicaciones/${postId}/comentarios`, { cuerpo })
    if (res.error) {
      setLista(l => l.filter(c => String(c.id) !== String(tmpId)))
      setAlerta(res.mensaje || 'No se pudo comentar')
    } else {
      await cargar()
    }
  }

  const responder = async (parentId, cuerpo) => { // Maneja la respuesta a un comentario existente (optimista)
    setAlerta('')
    const t = (cuerpo || '').trim()
    if (!t) { setAlerta('La respuesta no puede estar vacía'); return }
    const tmpId = `tmp-${Date.now()}`
    const temp = { id: tmpId, cuerpo: t, usuarioId: currentUserId, parentId, createdAt: new Date().toISOString(), Usuario: { nombre: 'Tú' } }
    setLista(l => [temp, ...l])
    const res = await apiHelpers.post(`/publicaciones/${postId}/comentarios`, { cuerpo: t, parentId })
    if (res.error) {
      setLista(l => l.filter(c => String(c.id) !== String(tmpId)))
      setAlerta(res.mensaje || 'No se pudo responder')
    } else {
      await cargar()
    }
  }

  const eliminar = async (commentId) => { // Maneja la eliminación de un comentario (optimista)
    if (!confirm('¿Eliminar comentario?')) return
    setAlerta('')
    const idsToRemove = new Set()
    const collect = (id) => {
      idsToRemove.add(String(id))
      lista.forEach(c => { if (String(c.parentId) === String(id)) collect(c.id) })
    }
    collect(commentId)
    const backup = lista.slice()
    setLista(l => l.filter(c => !idsToRemove.has(String(c.id))))
    const res = await apiHelpers.del(`/comentarios/${commentId}`)
    if (res.error) {
      setLista(backup)
      setAlerta(res.mensaje || 'No se pudo eliminar (¿es tuyo?)')
    } else {
      await cargar()
    }
  }

  const arbol = useMemo(() => buildTree(lista), [lista])

// Render de la UI (React)
  return (
    <div style={{marginTop:'0.5rem'}}>
      <h4 style={{margin:'0.5rem 0'}}>Comentarios</h4>
      {alerta && <Alerta>{alerta}</Alerta>}
      {loading ? <div className="card">Cargando...</div> : error ? <div className="card">Error: {error}</div> : (
        <div>
          {arbol.length === 0 && <div className="card">Sin comentarios todavía</div>}
          <div>
            {arbol.map(n => (
              <CommentNode
                key={n.id}
                node={n}
                nivel={0}
                currentUserId={currentUserId}
                onReply={responder}
                onDelete={eliminar}
              />
            ))}
          </div>
        </div>
      )}
      <div className="card" style={{marginTop:'0.5rem'}}>
        <label>Nuevo comentario</label>
        <ComentarioForm initial={''} onSubmit={submitNuevo} />
      </div>
    </div>
  )
}
//que hace este return?
// Este return define la estructura de la interfaz de usuario del componente Comments utilizando JSX. 
// Muestra una sección de comentarios que incluye un título, un área para cargar y mostrar comentarios existentes (con manejo de estados de carga y error), 
// y un formulario para agregar nuevos comentarios. Los comentarios se representan en una estructura de árbol utilizando el componente CommentNode para manejar respuestas y eliminaciones.

// Componente auxiliar para representar un nodo de comentario (React)

function CommentNode({ node, nivel, currentUserId, onReply, onDelete }) {
  const [showReply, setShowReply] = useState(false)
  const [texto, setTexto] = useState('')
  const puedeEliminar = String(node.usuarioId) === String(currentUserId)
  //esta función?
  // Este componente representa un solo comentario dentro de una estructura de árbol de comentarios. 
  // Permite mostrar el contenido del comentario, responder a él mediante un formulario desplegable y eliminarlo si el usuario actual es el autor del comentario. 
  // También maneja la visualización de respuestas anidadas al renderizar recursivamente los nodos hijos.

// Render de la UI (React)
  return (
    <div style={{ marginLeft: nivel * 16 }}>
      <div className="card" style={{marginTop: '0.5rem', background:'#0f1320'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <div>
            <div style={{fontSize:'0.95rem', whiteSpace:'pre-wrap'}}>{node.cuerpo}</div>
            <div className="muted" style={{fontSize:'0.8rem'}}>Por {node.Usuario?.nombre ?? `usuario #${node.usuarioId}`}</div>
          </div>
          <div className="row">
            <button className="btn secondary" onClick={() => setShowReply(s => !s)}>{showReply ? 'Cancelar' : 'Responder'}</button>
            {puedeEliminar && <button className="btn danger" onClick={() => onDelete(node.id)}>Borrar</button>}
          </div>
        </div>
        {showReply && (
          <form onSubmit={(e)=>{e.preventDefault(); onReply(node.id, texto); setTexto(''); setShowReply(false)}} style={{marginTop:'0.5rem'}}>
            <textarea rows="2" value={texto} onChange={e=>setTexto(e.target.value)} required placeholder="Escribe tu respuesta..." />
            <div className="spacer"></div>
            <button className="btn">Enviar respuesta</button>
          </form>
        )}
      </div>
      {node.hijos?.length > 0 && node.hijos.map(h => (
        <CommentNode
          key={h.id}
          node={h}
          nivel={nivel+1}
          currentUserId={currentUserId}
          onReply={onReply}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
} 


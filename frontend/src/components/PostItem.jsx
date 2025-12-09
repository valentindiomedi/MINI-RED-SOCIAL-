// Archivo comentado automáticamente: se agregan comentarios descriptivos SIN modificar el código.

// Componente principal exportado (React)
export default function PostItem({ post, puedeEliminar, onEliminar }) {
// Render de la UI (React)
  return (
    <div className="card">
      <div className="row" style={{justifyContent:'space-between'}}>
        <div><div><strong>{post.titulo}</strong></div></div>
        {puedeEliminar && <button className="btn danger" onClick={() => onEliminar(post.id)}>Eliminar</button>}
      </div>
      <div className="spacer"></div>
      <div style={{whiteSpace:'pre-wrap'}}>{post.cuerpo}</div>
    </div>
  )
}

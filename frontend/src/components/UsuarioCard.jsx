// Archivo comentado automáticamente: se agregan comentarios descriptivos SIN modificar el código.

// IMPORTS: dependencias necesarias
import { Link } from 'react-router-dom'
// Componente principal exportado (React)
export default function UsuarioCard({ usuario }) {
// Render de la UI (React)
  return (
    <div className="card">
      <div><strong>{usuario.nombre}</strong></div>
      <div className="muted">{usuario.correo}</div>
      {usuario.ciudad && <div className="muted">Ciudad: {usuario.ciudad}</div>}
      <div className="spacer"></div>
      <Link className="btn" to={`/usuarios/${usuario.id}/publicaciones`}>Ver publicaciones</Link>
    </div>
  )
}


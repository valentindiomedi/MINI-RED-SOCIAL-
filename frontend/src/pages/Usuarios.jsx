
import { useEffect, useState } from 'react'

import { apiHelpers } from '../services/api.js'
import UsuarioCard from '../components/UsuarioCard.jsx'
import Cargando from '../components/Cargando.jsx'
import Alerta from '../components/Alerta.jsx'

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([])
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [pagina, setPagina] = useState(1)
  const [limite, setLimite] = useState(5)
  const [total, setTotal] = useState(0)
  const [useServerPaging, setUseServerPaging] = useState(false)

  const cargar = async (pageArg) => {
    const pageToUse = pageArg || pagina
    setLoading(true); setError('')
    try {
      const res = await apiHelpers.get('/usuarios', { params: { q, pagina: pageToUse, limite } })
      if (res.error) {
        setUsuarios([])
        setTotal(0)
        setError(res.mensaje)
        return
      }
      const data = res.data
      const listado = data?.datos ?? data
      const pag = data?.paginacion

      setUseServerPaging(!!pag)

      if (pag) {
        setUsuarios(listado ?? [])
        setTotal(pag.total ?? 0)
        setPagina(pag.pagina ?? pageToUse)
      } else if (Array.isArray(listado)) {
        setUsuarios(listado)
        setTotal(listado.length)
        setPagina((p) => {
          const newP = pageArg || p
          const paginas = Math.max(Math.ceil(listado.length / limite), 1)
          return Math.min(Math.max(newP, 1), paginas)
        })
      } else {
        setUsuarios([])
        setTotal(0)
      }
    } catch (e) {
      setError(e?.response?.data?.mensaje || 'Error cargando usuarios')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { cargar() }, [])

  return (
    <div>
      <h2>Usuarios</h2>
      <form className="row" onSubmit={e => { e.preventDefault(); cargar(1) }}>
        <input placeholder="Buscar por nombre/correo/ciudad..." value={q} onChange={e=>setQ(e.target.value)} />
        <button type="submit" className="btn">Buscar</button>
      </form>
      <div className="spacer"></div>
      {loading ? (
        <Cargando />
      ) : error ? (
        <Alerta>{error}</Alerta>
      ) : (
        (() => {
          let elementos = []
          if (!Array.isArray(usuarios)) elementos = []
          else {
            if (useServerPaging) elementos = usuarios
            else {
              const start = (pagina - 1) * limite
              elementos = usuarios.slice(start, start + limite)
            }
          }

          return (
            <div>
              {elementos.length === 0 ? (
                <Alerta tipo="warning">Sin usuarios para mostrar</Alerta>
              ) : (
                <div className="grid">
                  {elementos.map(u => <UsuarioCard key={u.id} usuario={u} />)}
                </div>
              )}

              <div className="spacer"></div>
              <div className="row">
                <button className="btn" onClick={async () => { if (pagina > 1) { const next = pagina - 1; setPagina(next); await cargar(next); } }} disabled={pagina <= 1}>Anterior</button>
                <div style={{alignSelf: 'center', padding: '0 8px'}}>Página {pagina} de {Math.max(Math.ceil((total||usuarios.length)/limite), 1)}</div>
                <button className="btn" onClick={async () => { const paginas = Math.max(Math.ceil((total||usuarios.length)/limite), 1); if (pagina < paginas) { const next = pagina + 1; setPagina(next); await cargar(next); } }} disabled={pagina >= Math.max(Math.ceil((total||usuarios.length)/limite), 1)}>Siguiente</button>
              </div>
            </div>
          )
        })()
      )}
    </div>
  )
}


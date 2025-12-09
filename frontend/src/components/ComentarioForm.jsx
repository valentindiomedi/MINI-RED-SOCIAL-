import { useState } from 'react'
import Alerta from './Alerta.jsx'

export default function ComentarioForm({ initial = '', onSubmit, submitLabel = 'Enviar', placeholder = 'Escribe tu comentario...' }) {
  const [texto, setTexto] = useState(initial)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  const handleSubmit = async (e) => {
    e?.preventDefault()
    setError('')
    const t = (texto || '').trim()
    if (!t) { setError('El comentario no puede estar vacío'); return }
    try {
      setSending(true)
      await onSubmit(t)
      setTexto('')
    } catch (e) {
      // onSubmit puede lanzar o retornar error; normalizamos
      setError(e?.mensaje || e?.message || 'No se pudo enviar el comentario')
    } finally {
      setSending(false)
    }
  }

  return (
    <div>
      {error && <Alerta>{error}</Alerta>}
      <form onSubmit={handleSubmit}>
        <textarea rows="3" value={texto} onChange={e=>setTexto(e.target.value)} placeholder={placeholder} />
        <div className="spacer"></div>
        <button className="btn" disabled={sending}>{sending ? 'Enviando...' : submitLabel}</button>
      </form>
    </div>
  )
}


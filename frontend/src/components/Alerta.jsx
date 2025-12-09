export default function Alerta({ children, tipo = 'error' }) {
  const className = tipo === 'error' ? 'card alert error' : 'card alert';
  return (
    <div className={className} role="alert">
      {children}
    </div>
  )
}


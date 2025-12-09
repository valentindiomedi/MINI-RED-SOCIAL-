// frontend/src/routes/AppRoutes.jsx
import React from 'react'
import { Routes, Route } from 'react-router-dom'

// Páginas
import Inicio from '../pages/Inicio.jsx'
import Login from '../pages/Login.jsx'
import Registro from '../pages/Registro.jsx'
import Usuarios from '../pages/Usuarios.jsx'
import Explorar from '../pages/Explorar.jsx'
import Publicaciones from '../pages/Publicaciones.jsx'
import PublicacionDetalle from '../pages/PublicacionDetalle.jsx'
import Error404 from '../pages/Error404.jsx'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Registro />} />
      <Route path="/usuarios" element={<Usuarios />} />
      <Route path="/explorar" element={<Explorar />} />
      <Route path="/usuarios/:id/publicaciones" element={<Publicaciones />} />
      <Route path="/publicaciones/:id" element={<PublicacionDetalle />} />
      <Route path="*" element={<Error404 />} />
    </Routes>
  )
}

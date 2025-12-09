// Archivo comentado automáticamente: se agregan comentarios descriptivos SIN modificar el código.

// IMPORTS: dependencias necesarias
import React from 'react'
// IMPORTS: dependencias necesarias
import { createRoot } from 'react-dom/client'
// IMPORTS: dependencias necesarias
import { BrowserRouter } from 'react-router-dom'
// IMPORTS: dependencias necesarias
import App from './App.jsx'
// IMPORTS: dependencias necesarias
import './styles/App.css'
// IMPORTS: dependencias necesarias
import { AuthProvider } from './context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)


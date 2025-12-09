// frontend/src/App.jsx
import React from 'react'
import Navbar from './components/Navbar.jsx'
import AppRoutes from './routes/AppRoutes.jsx'

export default function App() {
  return (
    <div className="app-container">
      <Navbar />
      <div className="app-content">
        <AppRoutes />
      </div>
    </div>
  )
}

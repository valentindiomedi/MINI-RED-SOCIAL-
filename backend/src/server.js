// server.js reorganizado: mismas operaciones en otro orden lógico
import sequelize from './db.js'
import app from './app.js'

const PORT = process.env.PORT || 4000

async function prepararBD() {
  await sequelize.authenticate()
  await sequelize.sync()
}

export async function iniciar() {
  try {
    await prepararBD()
    app.listen(PORT, () => {
      console.log(`🚀 API escuchando en http://localhost:${PORT}/api`)
    })
  } catch (err) {
    console.error('No se pudo iniciar el servidor:', err?.message)
    process.exit(1)
  }
}

// Ejecutar solo si este módulo es el entrypoint
iniciar()

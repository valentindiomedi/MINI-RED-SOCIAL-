// Archivo comentado automáticamente: se agregan comentarios descriptivos SIN modificar el código.
// Configuración de Sequelize con SQLite persistente
// IMPORTS: dependencias necesarias
import { Sequelize } from "sequelize";

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./data.sqlite", // ─ archivo local persistente
  logging: false,           // ─ desactiva logs SQL (activar si necesitás debug)
});

// Pequeña función de salud (opcional: podés llamar sequelize.authenticate())
export const testDb = async () => {
  try {
    await sequelize.authenticate();
    console.log("✔ Conexión a SQLite OK");
  } catch (e) {
    console.error("✖ Error conectando a la base de datos:", e?.message);
    throw e;
  }
};

export default sequelize;

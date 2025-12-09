// Archivo comentado automáticamente: se agregan comentarios descriptivos SIN modificar el código.
// Construcción de la app (sin listen):
// IMPORTS: dependencias necesarias
import express from "express";
// IMPORTS: dependencias necesarias
import cors from "cors";

// IMPORTS: dependencias necesarias
import authRoutes from "./routes/auth.routes.js";
// IMPORTS: dependencias necesarias
import usuariosRoutes from "./routes/usuarios.routes.js";
// IMPORTS: dependencias necesarias
import publicacionesRoutes from "./routes/publicaciones.routes.js";
// IMPORTS: dependencias necesarias
import comentariosRoutes from "./routes/comentarios.routes.js";

// IMPORTS: dependencias necesarias
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();

// Middlewares base
app.use(cors());
app.use(express.json());

// Rutas de la API
app.use("/api/auth", authRoutes);
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/publicaciones", publicacionesRoutes);
app.use("/api/comentarios", comentariosRoutes);

// 404 para rutas inexistentes
app.use((req, res) => {
  res.status(404).json({ error: true, mensaje: "Ruta no encontrada" });
});

// Handler de errores al final
app.use(errorHandler);

// 👇 clave: export default app
export default app;


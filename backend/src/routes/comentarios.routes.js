// Archivo comentado automáticamente: se agregan comentarios descriptivos SIN modificar el código.
// src/routes/comentarios.routes.js
// IMPORTS: dependencias necesarias
import express from "express";
// IMPORTS: dependencias necesarias
import { autenticar } from "../middlewares/auth.js";
// IMPORTS: dependencias necesarias
import Comentario from "../models/Comentario.js";

// Inicializa el enrutador de Express
const router = express.Router();

// Borrar comentario (solo dueño)
// Ruta HTTP del API
router.delete("/:id", autenticar, async (req, res, next) => {
  try {
    const com = await Comentario.findByPk(req.params.id);
    if (!com) return res.status(404).json({ error: true, mensaje: "Comentario no encontrado" });
    if (com.usuarioId !== req.usuario.id) {
      return res.status(403).json({ error: true, mensaje: "No autorizado" });
    }
    await com.destroy();
    res.json({ mensaje: "Comentario eliminado" });
  } catch (err) { next(err); }
});

export default router;

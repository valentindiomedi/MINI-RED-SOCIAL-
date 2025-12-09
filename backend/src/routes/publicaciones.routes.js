// Archivo comentado automáticamente: se agregan comentarios descriptivos SIN modificar el código.
// src/routes/publicaciones.routes.js
// IMPORTS: dependencias necesarias
import express from "express";
// IMPORTS: dependencias necesarias
import { Op } from "sequelize";

// IMPORTS: dependencias necesarias
import { autenticar } from "../middlewares/auth.js";
// IMPORTS: dependencias necesarias
import { requiereActivo } from "../middlewares/requiereActivo.js";
// IMPORTS: dependencias necesarias
import Publicacion from "../models/Publicacion.js";
// IMPORTS: dependencias necesarias
import Comentario from "../models/Comentario.js";
// IMPORTS: dependencias necesarias
import Usuario from "../models/Usuario.js";

// Inicializa el enrutador de Express
const router = express.Router();

/* ========== LISTAR / VER PUBLICACIONES (siempre permitido) ========== */

// Ruta HTTP del API
router.get("/", async (req, res, next) => {
  try {
    const { q = "", usuarioId, pagina = 1, limite = 10, ciudad } = req.query;

    const page = Math.max(parseInt(pagina, 10) || 1, 1);
    const limit = Math.max(parseInt(limite, 10) || 10, 1);
    const offset = (page - 1) * limit;

    const where = {};
    if (q?.trim()) { // búsqueda en título o cuerpo
      const term = `%${q.trim()}%`; // comodines SQL
      where[Op.or] = [{ titulo: { [Op.like]: term } }, { cuerpo: { [Op.like]: term } }];// búsqueda en título o cuerpo
    }
    if (usuarioId) where.usuarioId = usuarioId; // filtro por usuarioId

    const include = ciudad?.trim() // filtro por ciudad
      ? [{ model: Usuario, attributes: ["id", "nombre", "ciudad"], where: { ciudad: { [Op.like]: `%${ciudad.trim()}%` } } }] // incluye filtro por ciudad
      : [{ model: Usuario, attributes: ["id", "nombre", "ciudad"] }]; // incluye sin filtro por ciudad

    const { rows, count } = await Publicacion.findAndCountAll({ // paginación y filtros
      where,
      include,
      order: [["id", "ASC"]],
      limit,
      offset,
    });

    res.json({ // respuesta con datos y paginación
      datos: rows,
      paginacion: { pagina: page, limite: limit, total: count, paginas: Math.ceil(count / limit) },
    });
  } catch (err) {
    next(err);
  }
});

// Ruta HTTP del API
router.get("/:id", async (req, res, next) => { // Obtener publicación por ID
  try {
    const pub = await Publicacion.findByPk(req.params.id, {
      include: [{ model: Usuario, attributes: ["id", "nombre", "ciudad"] }],
    });
    if (!pub) return res.status(404).json({ error: true, mensaje: "Publicación no encontrada" });
    res.json(pub);
  } catch (err) { next(err); }
});

/* ========== CREAR / EDITAR / BORRAR PUBLICACIONES ========== */

// Crear (requiere login + cuenta activa)
// Ruta HTTP del API
router.post("/", autenticar, requiereActivo, async (req, res, next) => {
  try {
    const { titulo, cuerpo } = req.body;
    if (!titulo?.trim() || !cuerpo?.trim()) {
      return res.status(400).json({ error: true, mensaje: "Título y cuerpo son obligatorios" });
    }
    const pub = await Publicacion.create({
      titulo: titulo.trim(),
      cuerpo: cuerpo.trim(),
      usuarioId: req.usuario.id,
    });
    res.status(201).json(pub);
  } catch (err) { next(err); }
});

// Editar (solo dueño) – permitido para ambos estados (opcional: podés exigir activo)
// Ruta HTTP del API
router.put("/:id", autenticar, async (req, res, next) => {
  try {
    const pub = await Publicacion.findByPk(req.params.id);
    if (!pub) return res.status(404).json({ error: true, mensaje: "Publicación no encontrada" });
    if (pub.usuarioId !== req.usuario.id) {
      return res.status(403).json({ error: true, mensaje: "No autorizado" });
    }
    const { titulo, cuerpo } = req.body;
    if (titulo !== undefined) pub.titulo = String(titulo).trim();
    if (cuerpo !== undefined) pub.cuerpo = String(cuerpo).trim();
    await pub.save();
    res.json(pub);
  } catch (err) { next(err); }
});

// Borrar (solo dueño) – permitido para ambos estados (opcional: podés exigir activo)
// Ruta HTTP del API
router.delete("/:id", autenticar, async (req, res, next) => {
  try {
    const pub = await Publicacion.findByPk(req.params.id);
    if (!pub) return res.status(404).json({ error: true, mensaje: "Publicación no encontrada" });
    if (pub.usuarioId !== req.usuario.id) {
      return res.status(403).json({ error: true, mensaje: "No autorizado" });
    }
    await pub.destroy();
    res.json({ mensaje: "Publicación eliminada" });
  } catch (err) { next(err); }
});

/* ========== COMENTARIOS (LISTAR SIEMPRE, CREAR SOLO ACTIVO) ========== */

// Ruta HTTP del API
router.get("/:id/comentarios", async (req, res, next) => {
  try {
    const pub = await Publicacion.findByPk(req.params.id);
    if (!pub) return res.status(404).json({ error: true, mensaje: "Publicación no encontrada" });

    const comentarios = await Comentario.findAll({
      where: { publicacionId: req.params.id },
      order: [["id", "ASC"]],
      attributes: ["id", "cuerpo", "usuarioId", "publicacionId", "parentId", "createdAt"],
    });

    res.json(comentarios);
  } catch (err) { next(err); }
});

// Crear comentario o respuesta (requiere login + cuenta activa)
// Ruta HTTP del API
router.post("/:id/comentarios", autenticar, requiereActivo, async (req, res, next) => {
  try {
    const pub = await Publicacion.findByPk(req.params.id);
    if (!pub) return res.status(404).json({ error: true, mensaje: "Publicación no encontrada" });

    const { cuerpo, parentId } = req.body;
    if (!cuerpo?.trim()) return res.status(400).json({ error: true, mensaje: "El cuerpo es obligatorio" });

    if (parentId) {
      const padre = await Comentario.findByPk(parentId);
      if (!padre || String(padre.publicacionId) !== String(req.params.id)) {
        return res.status(400).json({ error: true, mensaje: "parentId inválido" });
      }
    }

    const comentario = await Comentario.create({
      cuerpo: cuerpo.trim(),
      usuarioId: req.usuario.id,
      publicacionId: req.params.id,
      parentId: parentId || null,
    });

    res.status(201).json(comentario);
  } catch (err) { next(err); }
});

export default router;


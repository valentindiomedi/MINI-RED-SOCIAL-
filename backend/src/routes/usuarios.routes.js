// Archivo comentado automáticamente: se agregan comentarios descriptivos SIN modificar el código.
// src/routes/usuarios.routes.js
// IMPORTS: dependencias necesarias
import express from "express";
// IMPORTS: dependencias necesarias
import { Op } from "sequelize";

// IMPORTS: dependencias necesarias
import Usuario from "../models/Usuario.js";
// IMPORTS: dependencias necesarias
import Publicacion from "../models/Publicacion.js";
// IMPORTS: dependencias necesarias
import Comentario from "../models/Comentario.js";
// IMPORTS: dependencias necesarias
import sequelize from "../db.js";
// IMPORTS: dependencias necesarias
import { autenticar } from "../middlewares/auth.js";

// Inicializa el enrutador de Express
const router = express.Router();

/**
 * GET /api/usuarios
 * Lista usuarios con búsqueda por nombre/correo/ciudad.
 * Query: q (opcional)
 */
// Ruta HTTP del API
router.get("/", async (req, res, next) => {
  try {
    const { q = "" } = req.query;
    const where = {};

    if (q?.trim()) {
      const term = `%${q.trim()}%`;
      where[Op.or] = [
        { nombre: { [Op.like]: term } },
        { correo: { [Op.like]: term } },
        { ciudad: { [Op.like]: term } },
      ];
    }

    const usuarios = await Usuario.findAll({
      where,
      order: [["id", "ASC"]],
      attributes: ["id", "nombre", "correo", "ciudad", "activo", "createdAt"],
    });

    res.json({ datos: usuarios });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/usuarios/:id/publicaciones
 * Lista todas las publicaciones de un usuario (siempre visible).
 */
// Ruta HTTP del API
router.get("/:id/publicaciones", async (req, res, next) => {
  try {
    const publicaciones = await Publicacion.findAll({
      where: { usuarioId: req.params.id },
      order: [["id", "ASC"]],
    });
    res.json({ datos: publicaciones });
  } catch (err) {
    next(err);
  }
});

/**
 * PATCH /api/usuarios/estado
 * Cambia el estado de la cuenta del usuario autenticado.
 * Body: { activo: boolean }
 */
// Ruta HTTP del API
router.patch("/estado", autenticar, async (req, res, next) => {
  try {
    const { activo } = req.body;
    if (typeof activo !== "boolean") {
      return res
        .status(400)
        .json({ error: true, mensaje: "El campo 'activo' debe ser booleano." });
    }

    const usuario = await Usuario.findByPk(req.usuario.id);
    if (!usuario) {
      return res.status(404).json({ error: true, mensaje: "Usuario no encontrado" });
    }

    usuario.activo = activo;
    await usuario.save();

    res.json({
      mensaje: "Estado de cuenta actualizado",
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        correo: usuario.correo,
        ciudad: usuario.ciudad,
        activo: usuario.activo,
      },
    });
  } catch (err) {
    next(err);
  }
});

/**
 * DELETE /api/usuarios/me
 * Elimina PERMANENTEMENTE la cuenta del usuario autenticado
 * y borra TODAS sus publicaciones y comentarios.
 */
// Ruta HTTP del API
router.delete("/me", autenticar, async (req, res, next) => {
  try {
    const userId = req.usuario.id;

    await sequelize.transaction(async (t) => {
      // 1) Comentarios hechos por el usuario (en cualquier publicación)
      await Comentario.destroy({ where: { usuarioId: userId }, transaction: t });

      // 2) Comentarios en publicaciones del usuario (por cualquiera)
      const posts = await Publicacion.findAll({
        where: { usuarioId: userId },
        attributes: ["id"],
        transaction: t,
      });
      const postIds = posts.map((p) => p.id);
      if (postIds.length) {
        await Comentario.destroy({
          where: { publicacionId: postIds },
          transaction: t,
        });
      }

      // 3) Publicaciones del usuario
      await Publicacion.destroy({ where: { usuarioId: userId }, transaction: t });

      // 4) Usuario
      await Usuario.destroy({ where: { id: userId }, transaction: t });
    });

    res.json({ mensaje: "Cuenta eliminada permanentemente" });
  } catch (err) {
    next(err);
  }
});

export default router;


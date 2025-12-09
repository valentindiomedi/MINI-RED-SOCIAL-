// Archivo comentado automáticamente: se agregan comentarios descriptivos SIN modificar el código.
// src/routes/auth.routes.js
// IMPORTS: dependencias necesarias
import express from "express";
// IMPORTS: dependencias necesarias
import bcrypt from "bcryptjs";
// IMPORTS: dependencias necesarias
import jwt from "jsonwebtoken";

// IMPORTS: dependencias necesarias
import Usuario from "../models/Usuario.js";           // ajustá path si difiere
// IMPORTS: dependencias necesarias
import { autenticar } from "../middlewares/auth.js";  // ajustá path si difiere

// Inicializa el enrutador de Express
const router = express.Router();

/** Firma un JWT consistente con el middleware */
function signToken(usuario) {
  const payload = { id: usuario.id, correo: usuario.correo };
  const secret = process.env.JWT_SECRET || "secretito_dev_cambiar"; // mismo valor
  const expiresIn = process.env.JWT_EXPIRES_IN || "7d";
  return jwt.sign(payload, secret, { expiresIn });
}


/** POST /api/auth/registro  Body: { nombre, correo, password, ciudad? } */
// Ruta HTTP del API
router.post("/registro", async (req, res, next) => { // Ruta HTTP del API
  try {
    const { nombre, correo, password, ciudad } = req.body; // Extrae datos del cuerpo de la solicitud

    if (!nombre?.trim() || !correo?.trim() || !password?.trim()) { // Valida campos obligatorios
      return res.status(400).json({ error: true, mensaje: "Nombre, correo y contraseña son obligatorios" });
    }

    const existe = await Usuario.findOne({ where: { correo: correo.trim().toLowerCase() } }); // Verifica si el correo ya está registrado
    if (existe) return res.status(409).json({ error: true, mensaje: "El correo ya está registrado" });

    const hashed = await bcrypt.hash(password, 10);
    const usuario = await Usuario.create({
      nombre: nombre.trim(),
      correo: correo.trim().toLowerCase(),
      password: hashed,
      ciudad: ciudad?.trim() || null,
    });

    res.status(201).json({
      mensaje: "Usuario creado",
      usuario: { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo, ciudad: usuario.ciudad },
    });
  } catch (err) { next(err); }
});

/** POST /api/auth/login  Body: { correo, password } -> { token } */
// Ruta HTTP del API
router.post("/login", async (req, res, next) => {
  try {
    const { correo, password } = req.body;

    if (!correo?.trim() || !password?.trim()) {
      return res.status(400).json({ error: true, mensaje: "Correo y contraseña son obligatorios" });
    }

    const usuario = await Usuario.findOne({ where: { correo: correo.trim().toLowerCase() } });
    if (!usuario) return res.status(401).json({ error: true, mensaje: "Credenciales inválidas" });

    const ok = await bcrypt.compare(password, usuario.password);
    if (!ok) return res.status(401).json({ error: true, mensaje: "Credenciales inválidas" });

    const token = signToken(usuario);
    res.json({ token });
  } catch (err) { next(err); }
});

/** GET /api/auth/perfil (protegido) */
// Ruta HTTP del API
router.get("/perfil", autenticar, async (req, res, next) => {
  try {
    const usuario = await Usuario.findByPk(req.usuario.id, {
      attributes: ["id", "nombre", "correo", "ciudad", "createdAt"],
    });
    if (!usuario) return res.status(404).json({ error: true, mensaje: "Usuario no encontrado" });
    res.json(usuario);
  } catch (err) { next(err); }
});

export default router;


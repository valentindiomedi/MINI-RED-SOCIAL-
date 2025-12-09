
import Usuario from "../models/Usuario.js";


export async function requiereActivo(req, res, next) {
  try {
    const usuario = await Usuario.findByPk(req.usuario.id, { attributes: ["id", "activo"] });
    if (!usuario) return res.status(401).json({ error: true, mensaje: "Usuario no encontrado" });
    if (!usuario.activo) {
      return res.status(403).json({ error: true, mensaje: "Tu cuenta está inactiva. No podés publicar ni comentar." });
    }
    next();
  } catch (err) {
    next(err);
  }
}

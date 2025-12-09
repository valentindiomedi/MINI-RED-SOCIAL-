
import jwt from "jsonwebtoken";

export function autenticar(req, res, next) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");
  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ error: true, mensaje: "Falta token Bearer" });
  }
  try {
    const secret = process.env.JWT_SECRET || "secretito_dev_cambiar"; // mismo valor
    const payload = jwt.verify(token, secret);
    req.usuario = { id: payload.id, correo: payload.correo };
    next();
  } catch {
    return res.status(401).json({ error: true, mensaje: "Token inválido" });
  }
}



export const errorHandler = (err, req, res, _next) => {
  const status = err.statusCode || err.status || 500;

  let mensaje = err.message || "Error interno del servidor";

  if (err.name === "SequelizeValidationError" || err.name === "SequelizeUniqueConstraintError") {
    mensaje = err.errors?.map(e => e.message).join(" | ") || "Error de validación";
    if (!err.statusCode) err.statusCode = err.name.includes("Unique") ? 409 : 400;
  }

  res.status(err.statusCode || status).json({ error: true, mensaje });
};


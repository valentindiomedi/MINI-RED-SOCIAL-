// Archivo comentado automáticamente: se agregan comentarios descriptivos SIN modificar el código.
// src/models/Usuario.js
// IMPORTS: dependencias necesarias
import { DataTypes } from "sequelize";
// IMPORTS: dependencias necesarias
import sequelize from "../db.js";

const Usuario = sequelize.define("Usuario", {
  nombre:  { type: DataTypes.STRING, allowNull: false },
  correo:  { type: DataTypes.STRING, allowNull: false, unique: true },
  password:{ type: DataTypes.STRING, allowNull: false },
  ciudad:  { type: DataTypes.STRING, allowNull: true },
  activo:  { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
});

export default Usuario;

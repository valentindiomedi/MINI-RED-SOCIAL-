
import { DataTypes } from "sequelize";

import sequelize from "../db.js";

import Publicacion from "./Publicacion.js";

import Usuario from "./Usuario.js";

const Comentario = sequelize.define("Comentario", {
  cuerpo: { type: DataTypes.TEXT, allowNull: false },
  parentId: { type: DataTypes.INTEGER, allowNull: true }
});

Publicacion.hasMany(Comentario, { foreignKey: "publicacionId" }); // Una publicación tiene muchos comentarios
Comentario.belongsTo(Publicacion, { foreignKey: "publicacionId" }); // Un comentario pertenece a una publicación

Usuario.hasMany(Comentario, { foreignKey: "usuarioId" }); // Un usuario puede hacer muchos comentarios
Comentario.belongsTo(Usuario, { foreignKey: "usuarioId" });// Un comentario es hecho por un usuario

// Self-reference (árbol de comentarios)
Comentario.hasMany(Comentario, { as: "respuestas", foreignKey: "parentId" }); // Un comentario puede tener muchas respuestas
Comentario.belongsTo(Comentario, { as: "padre", foreignKey: "parentId" }); // Un comentario puede tener un comentario padre

export default Comentario;


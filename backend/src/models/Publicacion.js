import { DataTypes } from "sequelize";
import sequelize from "../db.js";
import Usuario from "./Usuario.js";

const Publicacion = sequelize.define("Publicacion", {
  titulo: { type: DataTypes.STRING, allowNull: false },
  cuerpo: { type: DataTypes.TEXT, allowNull: false },
});

Usuario.hasMany(Publicacion, { foreignKey: "usuarioId" }); 
Publicacion.belongsTo(Usuario, { foreignKey: "usuarioId" }); 

export default Publicacion;

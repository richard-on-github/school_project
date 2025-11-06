import { DataTypes } from "sequelize";

export default (sequelize) => {
  const Classe = sequelize.define(
    "Classe",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      nom: {
        type: DataTypes.ENUM(
          "Sixième",
          "Cinquième",
          "Quatrième",
          "Troisième",
          "Seconde",
          "Première",
          "Terminale"
        ),
        allowNull: false,
        unique: true,
      },
    },
    {
      timestamps: false,
    }
  );
  return Classe;
};

import { DataTypes } from "sequelize";

export default (sequelize) => {
  const Matiere = sequelize.define(
    "Matiere",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      nom: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      niveau: {
        type: DataTypes.ENUM("college", "lycee"),
        allowNull: false,
      },
      classe: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      serie: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      timestamps: true,
    }
  );
  return Matiere;
};

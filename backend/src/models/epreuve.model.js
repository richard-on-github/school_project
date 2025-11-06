import { DataTypes } from "sequelize";

export default (sequelize) => {
  const Epreuve = sequelize.define(
    "Epreuve",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      titre: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      classe: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      serie: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      annee_scolaire: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      fichier: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      timestamps: true,
    }
  );
  return Epreuve;
};

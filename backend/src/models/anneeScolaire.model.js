import { DataTypes } from "sequelize";

export default (sequelize) => {
  const AnneeScolaire = sequelize.define(
    "AnneeScolaire",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      annee: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          is: /^\d{4}-\d{4}$/,
        },
      },
    },
    {
      timestamps: false,
      tableName: "annees_scolaires",
    }
  );
  return AnneeScolaire;
};

import { DataTypes } from "sequelize";

export default (sequelize) => {
  const Serie = sequelize.define(
    "Serie",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      nom: {
        type: DataTypes.ENUM("A4", "C", "D"),
        allowNull: false,
        unique: true,
      },
    },
    {
      timestamps: false,
    }
  );
  return Serie;
};

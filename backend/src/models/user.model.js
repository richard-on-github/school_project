import { DataTypes } from "sequelize";
import bcrypt from "bcryptjs";

export default (sequelize) => {
  const User = sequelize.define(
    "User",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      nom: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      prenoms: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
        },
      },
      mot_de_passe: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      role: {
        type: DataTypes.ENUM("superadmin", "admin"),
        allowNull: false,
        defaultValue: "admin",
      },
      profileCompleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      hooks: {
        beforeCreate: async (user) => {
          if (user.mot_de_passe) {
            const salt = await bcrypt.genSalt(10);
            user.mot_de_passe = await bcrypt.hash(user.mot_de_passe, salt);
          }
          if (user.nom && user.prenoms) {
            user.profileCompleted = true;
          }
        },
        beforeUpdate: async (user) => {
          if (user.changed("mot_de_passe")) {
            const salt = await bcrypt.genSalt(10);
            user.mot_de_passe = await bcrypt.hash(user.mot_de_passe, salt);
          }
        },
      },
      timestamps: true,
    }
  );

  User.prototype.comparePassword = function (candidatePassword) {
    return bcrypt.compare(candidatePassword, this.mot_de_passe);
  };

  return User;
};

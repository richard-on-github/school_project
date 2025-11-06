import { Sequelize } from "sequelize";
import sequelize from "../config/database.js";

// Import des fonctions d'initialisation des modèles
import initUserModel from "./user.model.js";
import initAnneeScolaireModel from "./anneeScolaire.model.js";
import initClasseModel from "./classe.model.js";
import initSerieModel from "./serie.model.js";
import initMatiereModel from "./matiere.model.js";
import initEpreuveModel from "./epreuve.model.js";
import initEvenementModel from "./evenement.model.js";

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Initialisation des modèles
db.User = initUserModel(sequelize);
db.AnneeScolaire = initAnneeScolaireModel(sequelize);
db.Classe = initClasseModel(sequelize);
db.Serie = initSerieModel(sequelize);
db.Matiere = initMatiereModel(sequelize);
db.Epreuve = initEpreuveModel(sequelize);
db.Evenement = initEvenementModel(sequelize);

// Définition des associations
db.User.hasMany(db.Epreuve, {
  foreignKey: { name: "userId", allowNull: false },
  onDelete: "CASCADE",
});
db.Epreuve.belongsTo(db.User, {
  foreignKey: { name: "userId", allowNull: false },
});

db.Matiere.hasMany(db.Epreuve, {
  foreignKey: { name: "matiereId", allowNull: false },
  onDelete: "CASCADE",
});
db.Epreuve.belongsTo(db.Matiere, {
  foreignKey: { name: "matiereId", allowNull: false },
});

export default db;

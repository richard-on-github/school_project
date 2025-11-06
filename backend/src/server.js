import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import db from "./models/index.js";
import allRoutes from "./routes/index.js";
import { createSuperAdmin } from "./controllers/user.controller.js";
import { globalErrorHandler } from "./middlewares/index.js";

// Configuration pour __dirname en ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rendre le dossier 'uploads' statique (situé à la racine, pas dans src)
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// Routes principales
app.use("/api", allRoutes);

// Route de test
app.get("/", (req, res) => {
  res.send("API School Project en marche ! (ESM)");
});

// Gestionnaire d'erreurs global (DOIT être le dernier)
app.use(globalErrorHandler);

// Connexion et synchronisation DB
const PORT = process.env.PORT || 5000;

db.sequelize
  .sync({ force: false }) // Mettre { force: true } pour recréer les tables
  .then(() => {
    console.log("Database synchronisée.");
    // Démarrer le serveur
    app.listen(PORT, () => {
      console.log(`Serveur en écoute sur le port ${PORT}`);
      // Créer le superadmin au démarrage si non existant
      createSuperAdmin();
    });
  })
  .catch((err) => {
    console.error("Erreur de synchronisation DB:", err);
  });

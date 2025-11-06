import express from "express";
import authRoutes from "./auth.routes.js";
import userRoutes from "./user.routes.js";
import anneeScolaireRoutes from "./anneeScolaire.routes.js";
import classeRoutes from "./classe.routes.js";
import serieRoutes from "./serie.routes.js";
import matiereRoutes from "./matiere.routes.js";
import epreuveRoutes from "./epreuve.routes.js";
import evenementRoutes from "./evenement.routes.js";
import publicRoutes from "./public.routes.js";

const router = express.Router();

// Routes Publiques
router.use("/auth", authRoutes);
router.use("/public", publicRoutes);

// Routes Privées (gèrent leur propre 'protect' et 'authorize' en interne)
router.use("/users", userRoutes);
router.use("/annees", anneeScolaireRoutes);
router.use("/classes", classeRoutes);
router.use("/series", serieRoutes);
router.use("/matieres", matiereRoutes);
router.use("/epreuves", epreuveRoutes);
router.use("/evenements", evenementRoutes);

export default router;

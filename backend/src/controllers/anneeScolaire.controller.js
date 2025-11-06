import asyncHandler from "express-async-handler";
import db from "../models/index.js";
const AnneeScolaire = db.AnneeScolaire;

// Fonction utilitaire
const initializeAnneesScolaires = async () => {
  try {
    const count = await AnneeScolaire.count();
    if (count === 0) {
      const annees = [];
      const startYear = 1990;
      const currentYear = new Date().getFullYear();

      for (let i = startYear; i < currentYear; i++) {
        annees.push({ annee: `${i}-${i + 1}` });
      }

      const currentMonth = new Date().getMonth();
      if (currentMonth >= 7) {
        // 7 = Août
        annees.push({ annee: `${currentYear}-${currentYear + 1}` });
      }

      await AnneeScolaire.bulkCreate(annees);
      console.log("Années scolaires initialisées.");
    }
  } catch (error) {
    console.error("Erreur d'initialisation des années scolaires:", error);
  }
};
initializeAnneesScolaires();

// @desc    Créer une année scolaire
// @route   POST /api/annees
// @access  Privé (Superadmin)
export const createAnneeScolaire = asyncHandler(async (req, res) => {
  const { annee } = req.body;

  const [startYear, endYear] = annee.split("-").map(Number);
  if (endYear !== startYear + 1) {
    res.status(400);
    throw new Error("Les années doivent être consécutives (ex: 2020-2021)");
  }

  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();

  let maxYearAllowed = currentYear;
  if (currentMonth >= 7) {
    // Août ou après
    maxYearAllowed = currentYear + 1;
  }

  if (endYear > maxYearAllowed) {
    res.status(400);
    throw new Error(
      `Impossible d'ajouter cette année. L'année suivante ne peut être ajoutée qu'à partir d'Août.`
    );
  }

  const existing = await AnneeScolaire.findOne({ where: { annee } });
  if (existing) {
    res.status(409);
    throw new Error("Cette année scolaire existe déjà");
  }

  const newAnnee = await AnneeScolaire.create({ annee });
  res.status(201).json(newAnnee);
});

// @desc    Récupérer toutes les années scolaires
// @route   GET /api/annees
// @access  Privé (Admin, Superadmin)
export const getAllAnneesScolaires = asyncHandler(async (req, res) => {
  const annees = await AnneeScolaire.findAll({
    order: [["annee", "DESC"]],
  });
  res.status(200).json(annees);
});

// @desc    Supprimer une année scolaire
// @route   DELETE /api/annees/:id
// @access  Privé (Superadmin)
export const deleteAnneeScolaire = asyncHandler(async (req, res) => {
  const annee = await AnneeScolaire.findByPk(req.params.id);
  if (!annee) {
    res.status(404);
    throw new Error("Année non trouvée");
  }
  await annee.destroy();
  res.status(200).json({ message: "Année supprimée" });
});

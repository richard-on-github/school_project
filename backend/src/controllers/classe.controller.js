import asyncHandler from "express-async-handler";
import db from "../models/index.js";
const Classe = db.Classe;

// @desc    Créer une classe
// @route   POST /api/classes
// @access  Privé (Superadmin)
export const createClasse = asyncHandler(async (req, res) => {
  const { nom } = req.body;
  const newClasse = await Classe.create({ nom });
  res.status(201).json(newClasse);
});

// @desc    Récupérer toutes les classes
// @route   GET /api/classes
// @access  Privé (Superadmin, Admin)
export const getAllClasses = asyncHandler(async (req, res) => {
  const classes = await Classe.findAll();
  res.status(200).json(classes);
});

// @desc    Supprimer une classe
// @route   DELETE /api/classes/:id
// @access  Privé (Superadmin)
export const deleteClasse = asyncHandler(async (req, res) => {
  const classe = await Classe.findByPk(req.params.id);
  if (!classe) {
    res.status(404);
    throw new Error("Classe non trouvée");
  }
  await classe.destroy();
  res.status(200).json({ message: "Classe supprimée" });
});

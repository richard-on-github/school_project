import asyncHandler from "express-async-handler";
import db from "../models/index.js";
const Matiere = db.Matiere;

// @desc    Créer une matière
// @route   POST /api/matieres
// @access  Privé (Superadmin)
export const createMatiere = asyncHandler(async (req, res) => {
  const { nom, description, niveau, classe, serie } = req.body;

  const newMatiere = await Matiere.create({
    nom,
    description,
    niveau,
    classe: niveau === "college" ? classe : null,
    serie: niveau === "lycee" ? serie : null,
  });

  res.status(201).json(newMatiere);
});

// @desc    Récupérer toutes les matières
// @route   GET /api/matieres
// @access  Privé (Superadmin, Admin)
export const getAllMatieres = asyncHandler(async (req, res) => {
  const matieres = await Matiere.findAll({
    order: [["nom", "ASC"]],
  });
  res.status(200).json(matieres);
});

// @desc    Récupérer une matière
// @route   GET /api/matieres/:id
// @access  Privé (Superadmin, Admin)
export const getMatiereById = asyncHandler(async (req, res) => {
  const matiere = await Matiere.findByPk(req.params.id);
  if (!matiere) {
    res.status(404);
    throw new Error("Matière non trouvée");
  }
  res.status(200).json(matiere);
});

// @desc    Modifier une matière
// @route   PUT /api/matieres/:id
// @access  Privé (Superadmin)
export const updateMatiere = asyncHandler(async (req, res) => {
  const matiere = await Matiere.findByPk(req.params.id);
  if (!matiere) {
    res.status(404);
    throw new Error("Matière non trouvée");
  }

  const { nom, description, niveau, classe, serie } = req.body;

  matiere.nom = nom;
  matiere.description = description;
  matiere.niveau = niveau;
  matiere.classe = niveau === "college" ? classe : null;
  matiere.serie = niveau === "lycee" ? serie : null;

  await matiere.save();
  res.status(200).json(matiere);
});

// @desc    Supprimer une matière
// @route   DELETE /api/matieres/:id
// @access  Privé (Superadmin)
export const deleteMatiere = asyncHandler(async (req, res) => {
  const matiere = await Matiere.findByPk(req.params.id);
  if (!matiere) {
    res.status(404);
    throw new Error("Matière non trouvée");
  }
  await matiere.destroy();
  res.status(200).json({ message: "Matière supprimée" });
});

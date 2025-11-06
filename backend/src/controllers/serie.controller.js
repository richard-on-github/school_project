import asyncHandler from "express-async-handler";
import db from "../models/index.js";
const Serie = db.Serie;

// @desc    Créer une série
// @route   POST /api/series
// @access  Privé (Superadmin)
export const createSerie = asyncHandler(async (req, res) => {
  const { nom } = req.body;
  const newSerie = await Serie.create({ nom });
  res.status(201).json(newSerie);
});

// @desc    Récupérer toutes les séries
// @route   GET /api/series
// @access  Privé (Superadmin, Admin)
export const getAllSeries = asyncHandler(async (req, res) => {
  const series = await Serie.findAll();
  res.status(200).json(series);
});

// @desc    Supprimer une série
// @route   DELETE /api/series/:id
// @access  Privé (Superadmin)
export const deleteSerie = asyncHandler(async (req, res) => {
  const serie = await Serie.findByPk(req.params.id);
  if (!serie) {
    res.status(404);
    throw new Error("Série non trouvée");
  }
  await serie.destroy();
  res.status(200).json({ message: "Série supprimée" });
});

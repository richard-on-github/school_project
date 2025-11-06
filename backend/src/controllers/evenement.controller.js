import asyncHandler from "express-async-handler";
import db from "../models/index.js";
import { deleteFile } from "../services/file.service.js";
const Evenement = db.Evenement;

// @desc    Créer un événement (image)
// @route   POST /api/evenements
// @access  Privé (Admin, Superadmin)
export const createEvenement = asyncHandler(async (req, res) => {
  try {
    if (!req.file) {
      res.status(400);
      throw new Error("Aucune image fournie");
    }

    const { titre, description, date } = req.body;

    const newEvenement = await Evenement.create({
      titre,
      description,
      date: date || null,
      image: req.file.filename,
    });

    res.status(201).json(newEvenement);
  } catch (error) {
    if (req.file) {
      deleteFile(req.file.filename);
    }
    throw error;
  }
});

// @desc    Modifier un événement
// @route   PUT /api/evenements/:id
// @access  Privé (Admin, Superadmin)
export const updateEvenement = asyncHandler(async (req, res) => {
  try {
    const evenement = await Evenement.findByPk(req.params.id);
    if (!evenement) {
      res.status(404);
      throw new Error("Événement non trouvé");
    }

    const { titre, description, date } = req.body;

    let oldImage = evenement.image;
    let newImage = oldImage;

    if (req.file) {
      newImage = req.file.filename;
    }

    const updatedEvenement = await evenement.update({
      titre: titre || evenement.titre,
      description: description || evenement.description,
      date: date || evenement.date,
      image: newImage,
    });

    if (req.file && oldImage !== newImage) {
      deleteFile(oldImage);
    }

    res.status(200).json(updatedEvenement);
  } catch (error) {
    if (req.file) {
      deleteFile(req.file.filename);
    }
    throw error;
  }
});

// @desc    Supprimer un événement
// @route   DELETE /api/evenements/:id
// @access  Privé (Admin, Superadmin)
export const deleteEvenement = asyncHandler(async (req, res) => {
  const evenement = await Evenement.findByPk(req.params.id);
  if (!evenement) {
    res.status(404);
    throw new Error("Événement non trouvé");
  }

  const filename = evenement.image;

  await evenement.destroy();
  deleteFile(filename);

  res.status(200).json({ message: "Événement supprimé" });
});

// ---- Contrôleur Public ----

// @desc    Récupérer les événements (Public)
// @route   GET /api/public/evenements
// @access  Public
export const getPublicEvenements = asyncHandler(async (req, res) => {
  const evenements = await Evenement.findAll({
    order: [
      ["date", "DESC"],
      ["createdAt", "DESC"],
    ],
  });
  res.status(200).json(evenements);
});

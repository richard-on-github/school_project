import asyncHandler from "express-async-handler";
import db from "../models/index.js";
import { deleteFile } from "../services/file.service.js";

const { Epreuve, Matiere, AnneeScolaire, User } = db;

// Fonction de validation (helper)
const validateEpreuveData = async (data) => {
  const { matiereId, classe, serie, annee_scolaire } = data;

  const annee = await AnneeScolaire.findOne({
    where: { annee: annee_scolaire },
  });
  if (!annee) {
    return { valid: false, message: "Année scolaire invalide" };
  }

  const matiere = await Matiere.findByPk(matiereId);
  if (!matiere) {
    return { valid: false, message: "Matière invalide" };
  }

  const niveau = ["Sixième", "Cinquième", "Quatrième", "Troisième"].includes(
    classe
  )
    ? "college"
    : "lycee";
  if (matiere.niveau !== niveau) {
    return {
      valid: false,
      message: `La matière '${matiere.nom}' n'est pas pour le ${niveau}.`,
    };
  }
  if (niveau === "college" && matiere.classe !== classe) {
    return {
      valid: false,
      message: `La matière '${matiere.nom}' est pour la classe '${matiere.classe}', pas '${classe}'.`,
    };
  }
  if (niveau === "lycee" && matiere.serie !== serie) {
    return {
      valid: false,
      message: `La matière '${matiere.nom}' est pour la série '${matiere.serie}', pas '${serie}'.`,
    };
  }

  return { valid: true };
};

// @desc    Créer une épreuve
// @route   POST /api/epreuves
// @access  Privé (Admin, Superadmin)
export const createEpreuve = asyncHandler(async (req, res) => {
  try {
    if (!req.file) {
      res.status(400);
      throw new Error("Aucun fichier fourni");
    }

    const { matiereId, classe, serie, annee_scolaire, titre, description } =
      req.body;

    const validation = await validateEpreuveData({
      matiereId,
      classe,
      serie,
      annee_scolaire,
    });
    if (!validation.valid) {
      deleteFile(req.file.filename); // Nettoyage
      res.status(400);
      throw new Error(validation.message);
    }

    const newEpreuve = await Epreuve.create({
      titre,
      description,
      classe,
      serie: serie || null,
      annee_scolaire,
      fichier: req.file.filename,
      matiereId: matiereId,
      userId: req.user.id,
    });

    res.status(201).json(newEpreuve);
  } catch (error) {
    // Si la création DB échoue après l'upload
    if (req.file) {
      deleteFile(req.file.filename);
    }
    throw error; // Renvoie l'erreur à asyncHandler
  }
});

// @desc    Récupérer SES propres épreuves
// @route   GET /api/epreuves/my
// @access  Privé (Admin, Superadmin)
export const getMyEpreuves = asyncHandler(async (req, res) => {
  const epreuves = await Epreuve.findAll({
    where: { userId: req.user.id },
    include: [{ model: Matiere, attributes: ["id", "nom", "niveau"] }],
    order: [["createdAt", "DESC"]],
  });
  res.status(200).json(epreuves);
});

// @desc    Récupérer TOUTES les épreuves (Superadmin)
// @route   GET /api/epreuves/all
// @access  Privé (Superadmin)
export const getAllEpreuvesAdmin = asyncHandler(async (req, res) => {
  const epreuves = await Epreuve.findAll({
    include: [
      { model: Matiere, attributes: ["id", "nom", "niveau"] },
      { model: User, attributes: ["id", "email", "nom"] },
    ],
    order: [["createdAt", "DESC"]],
  });
  res.status(200).json(epreuves);
});

// @desc    Modifier une épreuve
// @route   PUT /api/epreuves/:id
// @access  Privé (Admin, Superadmin)
export const updateEpreuve = asyncHandler(async (req, res) => {
  try {
    const { id } = req.params;
    const epreuve = await Epreuve.findByPk(id);

    if (!epreuve) {
      res.status(404);
      throw new Error("Epreuve non trouvée");
    }

    if (req.user.role === "admin" && epreuve.userId !== req.user.id) {
      res.status(403);
      throw new Error("Action non autorisée (propriété)");
    }

    const { matiereId, classe, serie, annee_scolaire, titre, description } =
      req.body;

    if (matiereId || classe || serie || annee_scolaire) {
      const validation = await validateEpreuveData({
        matiereId: matiereId || epreuve.matiereId,
        classe: classe || epreuve.classe,
        serie: serie || epreuve.serie,
        annee_scolaire: annee_scolaire || epreuve.annee_scolaire,
      });
      if (!validation.valid) {
        if (req.file) deleteFile(req.file.filename); // Nettoyage
        res.status(400);
        throw new Error(validation.message);
      }
    }

    let oldFilename = epreuve.fichier;
    let newFilename = oldFilename;
    if (req.file) {
      newFilename = req.file.filename;
    }

    const updatedEpreuve = await epreuve.update({
      titre: titre || epreuve.titre,
      description: description || epreuve.description,
      classe: classe || epreuve.classe,
      serie: serie || epreuve.serie,
      annee_scolaire: annee_scolaire || epreuve.annee_scolaire,
      matiereId: matiereId || epreuve.matiereId,
      fichier: newFilename,
    });

    if (req.file && oldFilename !== newFilename) {
      deleteFile(oldFilename);
    }

    res.status(200).json(updatedEpreuve);
  } catch (error) {
    if (req.file) {
      deleteFile(req.file.filename);
    }
    throw error; // Renvoie à asyncHandler
  }
});

// @desc    Supprimer une épreuve
// @route   DELETE /api/epreuves/:id
// @access  Privé (Admin, Superadmin)
export const deleteEpreuve = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const epreuve = await Epreuve.findByPk(id);

  if (!epreuve) {
    res.status(404);
    throw new Error("Epreuve non trouvée");
  }

  if (req.user.role === "admin" && epreuve.userId !== req.user.id) {
    res.status(403);
    throw new Error("Action non autorisée (propriété)");
  }

  const filename = epreuve.fichier;

  await epreuve.destroy();
  deleteFile(filename);

  res.status(200).json({ message: "Epreuve supprimée" });
});

// ---- Contrôleur Public ----

// @desc    Récupérer les épreuves (Public)
// @route   GET /api/public/epreuves
// @access  Public
export const getPublicEpreuves = asyncHandler(async (req, res) => {
  const { classe, serie, matiere, annee } = req.query;
  let whereClause = {};

  if (classe) whereClause.classe = classe;
  if (serie) whereClause.serie = serie;
  if (annee) whereClause.annee_scolaire = annee;

  let matiereWhere = {};
  if (matiere) matiereWhere.nom = matiere;

  const epreuves = await Epreuve.findAll({
    where: whereClause,
    include: [
      {
        model: Matiere,
        attributes: ["nom", "niveau", "classe", "serie"],
        where: matiereWhere,
      },
    ],
    attributes: [
      "id",
      "titre",
      "description",
      "classe",
      "serie",
      "annee_scolaire",
      "fichier",
      "createdAt",
    ],
    order: [["createdAt", "DESC"]],
  });

  res.status(200).json(epreuves);
});

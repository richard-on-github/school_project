import asyncHandler from "express-async-handler";
import db from "../models/index.js";
const User = db.User;

// Fonction utilitaire (NON gérée par asyncHandler)
export const createSuperAdmin = async () => {
  try {
    const email = process.env.SUPERADMIN_EMAIL;
    const password = process.env.SUPERADMIN_PASSWORD;

    const existingSuperAdmin = await User.findOne({
      where: { role: "superadmin" },
    });

    if (!existingSuperAdmin) {
      await User.create({
        email: email,
        mot_de_passe: password,
        role: "superadmin",
        profileCompleted: false,
      });
      console.log("Superadmin créé avec succès.");
    } else {
      console.log("Le Superadmin existe déjà.");
    }
  } catch (error) {
    console.error("Erreur lors de la création du superadmin:", error);
  }
};

// @desc    Créer un nouvel admin
// @route   POST /api/users/
// @access  Privé (Superadmin)
export const createAdmin = asyncHandler(async (req, res) => {
  const { nom, prenoms, email, mot_de_passe } = req.body;

  const newUser = await User.create({
    nom,
    prenoms,
    email,
    mot_de_passe,
    role: "admin",
    profileCompleted: true,
  });

  const userData = { ...newUser.get() };
  delete userData.mot_de_passe;

  res.status(201).json(userData);
});

// @desc    Mettre à jour son propre profil
// @route   PUT /api/users/profile
// @access  Privé (Admin, Superadmin)
export const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findByPk(req.user.id);

  if (!user) {
    res.status(404);
    throw new Error("Utilisateur non trouvé");
  }

  const { nom, prenoms, email, mot_de_passe } = req.body;

  user.nom = nom || user.nom;
  user.prenoms = prenoms || user.prenoms;
  user.email = email || user.email;

  if (mot_de_passe) {
    user.mot_de_passe = mot_de_passe;
  }

  if (user.nom && user.prenoms) {
    user.profileCompleted = true;
  }

  await user.save();

  const userData = { ...user.get() };
  delete userData.mot_de_passe;

  res.status(200).json(userData);
});

// @desc    Lister tous les admins
// @route   GET /api/users/
// @access  Privé (Superadmin)
export const getAdmins = asyncHandler(async (req, res) => {
  const admins = await User.findAll({
    where: { role: "admin" },
    attributes: { exclude: ["mot_de_passe"] },
  });
  res.status(200).json(admins);
});

// @desc    Supprimer un admin
// @route   DELETE /api/users/:id
// @access  Privé (Superadmin)
export const deleteAdmin = asyncHandler(async (req, res) => {
  const admin = await User.findOne({
    where: { id: req.params.id, role: "admin" },
  });

  if (!admin) {
    res.status(404);
    throw new Error("Admin non trouvé");
  }

  await admin.destroy();
  res.status(200).json({ message: "Admin supprimé avec succès" });
});

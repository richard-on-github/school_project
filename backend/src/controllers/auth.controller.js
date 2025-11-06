import asyncHandler from "express-async-handler";
import jwt from "jsonwebtoken";
import db from "../models/index.js";

const User = db.User;

// Générer le token JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

// @desc    Connecter un utilisateur
// @route   POST /api/auth/login
// @access  Public
export const login = asyncHandler(async (req, res) => {
  const { email, mot_de_passe } = req.body;

  const user = await User.findOne({ where: { email } });

  if (!user) {
    res.status(401);
    throw new Error("Email ou mot de passe incorrect");
  }

  const isMatch = await user.comparePassword(mot_de_passe);

  if (!isMatch) {
    res.status(401);
    throw new Error("Email ou mot de passe incorrect");
  }

  const userData = { ...user.get() };
  delete userData.mot_de_passe;

  res.status(200).json({
    message: "Connexion réussie",
    token: generateToken(user.id),
    user: userData,
  });
});

// @desc    Récupérer l'utilisateur connecté
// @route   GET /api/auth/me
// @access  Privé
export const getMe = asyncHandler(async (req, res) => {
  if (!req.user) {
    res.status(404);
    throw new Error("Utilisateur non trouvé");
  }
  res.status(200).json(req.user);
});

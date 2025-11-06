import jwt from "jsonwebtoken";
import asyncHandler from "express-async-handler";
import db from "../models/index.js";

const User = db.User;

// Protéger les routes
export const protect = asyncHandler(async (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = await User.findByPk(decoded.id, {
        attributes: { exclude: ["mot_de_passe"] },
      });

      if (!req.user) {
        res.status(401);
        throw new Error("Utilisateur non trouvé");
      }

      next();
    } catch (error) {
      console.error(error);
      res.status(401);
      throw new Error("Non autorisé, token invalide");
    }
  }

  if (!token) {
    res.status(401);
    throw new Error("Non autorisé, pas de token");
  }
});

// Autoriser les rôles
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      res.status(403);
      throw new Error(
        `L'utilisateur avec le rôle ${req.user.role} n'est pas autorisé`
      );
    }
    next();
  };
};

// Vérifier si le profil du superadmin est complété
export const checkProfileCompletion = (req, res, next) => {
  if (req.user.role === "superadmin" && !req.user.profileCompleted) {
    if (req.path.startsWith("/profile") && req.method === "PUT") {
      return next();
    }
    res.status(403).json({
      message:
        "Accès refusé. Le Superadmin doit compléter son profil (nom et prénoms) avant de continuer.",
      profileIncomplete: true,
    });
  } else {
    next();
  }
};

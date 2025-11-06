import multer from "multer";

// Gestionnaire d'erreurs global (le "fichier central")
export const globalErrorHandler = (err, req, res, next) => {
  // Si le statut n'est pas déjà défini (ex: 200), on le met à 500
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message;

  // Gérer les erreurs Multer
  if (err instanceof multer.MulterError) {
    statusCode = 400;
    message = `Erreur d'upload: ${err.message}`;
  }

  if (err.message === "Type de fichier non supporté") {
    statusCode = 400;
  }

  // Erreurs de validation Sequelize
  if (err.name === "SequelizeUniqueConstraintError") {
    statusCode = 409; // Conflit
    const field = err.errors[0].path;
    const value = err.errors[0].value;
    message = `La valeur '${value}' existe déjà pour le champ '${field}'.`;
  }

  if (err.name === "SequelizeValidationError") {
    statusCode = 400;
    message = `Validation échouée: ${err.errors
      .map((e) => e.message)
      .join(", ")}`;
  }

  // Masquer les détails de l'erreur en production
  if (process.env.NODE_ENV === "production" && statusCode === 500) {
    message = "Une erreur interne est survenue.";
  }

  console.error("ERREUR CAPTURÉE:", err); // Log pour le debug

  res.status(statusCode).json({
    message: message,
    // Afficher la stack trace uniquement en développement
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
};

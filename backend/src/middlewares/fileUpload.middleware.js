import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

// __dirname pour ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Chemin vers 'uploads' (à la racine du backend)
const uploadDir = path.join(__dirname, "../../uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Fonction utilitaire pour le stockage
const createStorage = (allowedMimes) => {
  return multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now();
      const extension = path.extname(file.originalname);
      const originalName = path.basename(file.originalname, extension);
      cb(null, `${originalName}-${uniqueSuffix}${extension}`);
    },
  });
};

// Fonction utilitaire pour le filtre de fichiers
const createFileFilter = (allowedMimes) => {
  return (req, file, cb) => {
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Type de fichier non supporté"), false);
    }
  };
};

// Configuration pour les EPREUVES
const epreuveMimes = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/png",
  "image/jpeg",
  "image/jpg",
];
const epreuveStorage = createStorage(epreuveMimes);
export const uploadEpreuve = multer({
  storage: epreuveStorage,
  fileFilter: createFileFilter(epreuveMimes),
  limits: { fileSize: 1024 * 1024 * 10 }, // 10 MB
});

// Configuration pour les EVENEMENTS
const evenementMimes = ["image/png", "image/jpeg", "image/jpg"];
const evenementStorage = createStorage(evenementMimes);
export const uploadEvenement = multer({
  storage: evenementStorage,
  fileFilter: createFileFilter(evenementMimes),
  limits: { fileSize: 1024 * 1024 * 5 }, // 5 MB
});

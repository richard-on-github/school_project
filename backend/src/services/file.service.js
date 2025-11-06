import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// __dirname pour ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Supprime un fichier du dossier uploads (situé à la racine).
 * @param {string} filename - Le nom du fichier à supprimer
 */
export const deleteFile = (filename) => {
  if (!filename) return;

  try {
    // Chemin: remonte de /services, puis /src, pour atteindre /uploads
    const filePath = path.join(__dirname, "../../uploads", filename);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      console.log(`Fichier ${filename} supprimé.`);
    } else {
      console.warn(`Fichier non trouvé (suppression): ${filename}`);
    }
  } catch (err) {
    console.error(`Erreur suppression fichier ${filename}:`, err);
  }
};

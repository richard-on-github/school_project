import express from "express";
import { anneeScolaireController } from "../controllers/index.js";
import {
  validateRequest,
  protect,
  authorize,
  checkProfileCompletion,
} from "../middlewares/index.js";
import { anneeScolaireSchemas, classeSchemas } from "../schemas/index.js";

const router = express.Router();

router.use(protect);
router.use(checkProfileCompletion);

router.get(
  "/",
  authorize("superadmin", "admin"),
  anneeScolaireController.getAllAnneesScolaires
);

router.use(authorize("superadmin"));

router.post(
  "/",
  validateRequest(anneeScolaireSchemas.createAnneeSchema),
  anneeScolaireController.createAnneeScolaire
);

router.delete(
  "/:id",
  validateRequest(classeSchemas.paramsSchema),
  anneeScolaireController.deleteAnneeScolaire
);

export default router;

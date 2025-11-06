import express from "express";
import { epreuveController } from "../controllers/index.js";
import {
  validateRequest,
  protect,
  authorize,
  checkProfileCompletion,
  uploadEpreuve,
} from "../middlewares/index.js";
import { epreuveSchemas } from "../schemas/index.js";

const router = express.Router();

router.use(protect);
router.use(checkProfileCompletion);

router.post(
  "/",
  authorize("superadmin", "admin"),
  uploadEpreuve.single("fichier"),
  validateRequest(epreuveSchemas.createEpreuveSchema),
  epreuveController.createEpreuve
);

router.get(
  "/my",
  authorize("superadmin", "admin"),
  epreuveController.getMyEpreuves
);

router.get(
  "/all",
  authorize("superadmin"),
  epreuveController.getAllEpreuvesAdmin
);

router.put(
  "/:id",
  authorize("superadmin", "admin"),
  uploadEpreuve.single("fichier"),
  validateRequest(epreuveSchemas.updateEpreuveSchema),
  epreuveController.updateEpreuve
);

router.delete(
  "/:id",
  authorize("superadmin", "admin"),
  validateRequest(epreuveSchemas.paramsSchema),
  epreuveController.deleteEpreuve
);

export default router;

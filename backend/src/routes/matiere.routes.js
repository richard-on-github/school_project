import express from "express";
import { matiereController } from "../controllers/index.js";
import {
  validateRequest,
  protect,
  authorize,
  checkProfileCompletion,
} from "../middlewares/index.js";
import { matiereSchemas } from "../schemas/index.js";

const router = express.Router();

router.use(protect);
router.use(checkProfileCompletion);

router.get(
  "/",
  authorize("superadmin", "admin"),
  matiereController.getAllMatieres
);

router.get(
  "/:id",
  authorize("superadmin", "admin"),
  validateRequest(matiereSchemas.paramsSchema),
  matiereController.getMatiereById
);

router.use(authorize("superadmin"));

router.post(
  "/",
  validateRequest(matiereSchemas.createMatiereSchema),
  matiereController.createMatiere
);

router.put(
  "/:id",
  validateRequest(matiereSchemas.updateMatiereSchema),
  matiereController.updateMatiere
);

router.delete(
  "/:id",
  validateRequest(matiereSchemas.paramsSchema),
  matiereController.deleteMatiere
);

export default router;

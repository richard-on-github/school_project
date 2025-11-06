import express from "express";
import { evenementController } from "../controllers/index.js";
import {
  validateRequest,
  protect,
  authorize,
  checkProfileCompletion,
  uploadEvenement,
} from "../middlewares/index.js";
import { evenementSchemas } from "../schemas/index.js";

const router = express.Router();

router.use(protect);
router.use(checkProfileCompletion);
router.use(authorize("superadmin", "admin"));

router.post(
  "/",
  uploadEvenement.single("image"),
  validateRequest(evenementSchemas.createEvenementSchema),
  evenementController.createEvenement
);

router.put(
  "/:id",
  uploadEvenement.single("image"),
  validateRequest(evenementSchemas.updateEvenementSchema),
  evenementController.updateEvenement
);

router.delete(
  "/:id",
  validateRequest(evenementSchemas.paramsSchema),
  evenementController.deleteEvenement
);

export default router;

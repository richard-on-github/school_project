import express from "express";
import { classeController } from "../controllers/index.js";
import {
  validateRequest,
  protect,
  authorize,
  checkProfileCompletion,
} from "../middlewares/index.js";
import { classeSchemas } from "../schemas/index.js";

const router = express.Router();

router.use(protect);
router.use(checkProfileCompletion);

router.get(
  "/",
  authorize("superadmin", "admin"),
  classeController.getAllClasses
);

router.use(authorize("superadmin"));

router.post(
  "/",
  validateRequest(classeSchemas.classeSchema),
  classeController.createClasse
);

router.delete(
  "/:id",
  validateRequest(classeSchemas.paramsSchema),
  classeController.deleteClasse
);

export default router;

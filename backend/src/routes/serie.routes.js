import express from "express";
import { serieController } from "../controllers/index.js";
import {
  validateRequest,
  protect,
  authorize,
  checkProfileCompletion,
} from "../middlewares/index.js";
import { serieSchemas } from "../schemas/index.js";

const router = express.Router();

router.use(protect);
router.use(checkProfileCompletion);

router.get("/", authorize("superadmin", "admin"), serieController.getAllSeries);

router.use(authorize("superadmin"));

router.post(
  "/",
  validateRequest(serieSchemas.serieSchema),
  serieController.createSerie
);

router.delete(
  "/:id",
  validateRequest(serieSchemas.paramsSchema),
  serieController.deleteSerie
);

export default router;

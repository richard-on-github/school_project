import express from "express";
import {
  epreuveController,
  evenementController,
} from "../controllers/index.js";

const router = express.Router();

router.get("/epreuves", epreuveController.getPublicEpreuves);
router.get("/evenements", evenementController.getPublicEvenements);

export default router;

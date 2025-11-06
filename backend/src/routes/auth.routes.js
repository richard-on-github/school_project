import express from "express";
import { authController } from "../controllers/index.js";
import { validateRequest, protect } from "../middlewares/index.js";
import { authSchemas } from "../schemas/index.js";

const router = express.Router();

router.post(
  "/login",
  validateRequest(authSchemas.loginSchema),
  authController.login
);

router.get("/me", protect, authController.getMe);

export default router;

import express from "express";
import { userController } from "../controllers/index.js";
import {
  validateRequest,
  protect,
  authorize,
  checkProfileCompletion,
} from "../middlewares/index.js";
import { userSchemas, classeSchemas } from "../schemas/index.js";

const router = express.Router();

router.use(protect);

router.put(
  "/profile",
  validateRequest(userSchemas.updateProfileSchema),
  userController.updateProfile
);

router.use(authorize("superadmin"));
router.use(checkProfileCompletion);

router.post(
  "/",
  validateRequest(userSchemas.createUserSchema),
  userController.createAdmin
);

router.get("/", userController.getAdmins);

router.delete(
  "/:id",
  validateRequest(classeSchemas.paramsSchema),
  userController.deleteAdmin
);

export default router;

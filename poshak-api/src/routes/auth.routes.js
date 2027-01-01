import express from "express";
import userControllers from "../controllers/auth.controllers.js";
import authUserControllers from "../controllers/user.controllers.js";
import {
    forgotPaswordSchema,
  loginSchema,
  resetPasswordSchema,
} from "../libs/schema/auth.schema.js";
import { userSchema } from "../libs/schema/user.schema.js";
import validation from "../middlewares/validator.js";
import auth from "../middlewares/auth.js";
import authControllers from "../controllers/auth.controllers.js";
const router = express.Router();

router.post("/login", validation(loginSchema), userControllers.login);
router.post("/register", validation(userSchema), userControllers.register);
router.post("/logout", auth, userControllers.logout);
router.get("/me", auth, authUserControllers.getAuthUser);
router.post(
  "/forgot-password",
  validation(forgotPaswordSchema),
  authControllers.forgotPassword,
);
router.post(
  "/reset-password",
  validation(resetPasswordSchema),
  authControllers.resetPassword,
);

export default router;

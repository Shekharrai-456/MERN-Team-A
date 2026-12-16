import express from "express";
import userControllers from "../controllers/auth.controllers.js";
import { loginSchema } from "../libs/schema/auth.Schema.js";
import { userSchema } from "../libs/schema/user.schema.js";
import validation from "../middlewares/validator.js";
const router = express.Router();

router.post("/login", validation(loginSchema), userControllers.login);
router.post("/register", validation(userSchema), userControllers.register);
// router.post("/logout");
// router.post("/forgot-password");
// router.post("/reset-password");

export default router;

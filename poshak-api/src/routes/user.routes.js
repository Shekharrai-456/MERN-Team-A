import express from "express";
import userControllers from "../controllers/user.controllers.js";
import auth from "../middlewares/auth.js";
import roleBaseAccess from "../middlewares/roleBaseAccess.js";
import { ROLE_ADMIN } from "../constants/roles.js";

const router = express.Router();

router.get("/", auth, roleBaseAccess(ROLE_ADMIN), userControllers.getUsers);
router.get("/me", auth, userControllers.getAuthUser);
router.get(
  "/:userID",
  auth,
  roleBaseAccess(ROLE_ADMIN),
  userControllers.getUserByID,
);

router.post(
  "/create",
  auth,
  roleBaseAccess(ROLE_ADMIN),
  userControllers.createUser,
);

export default router;

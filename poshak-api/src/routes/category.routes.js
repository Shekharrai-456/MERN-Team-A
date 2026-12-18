
import express from "express";
import categoryControllers from "../controllers/category.controllers.js";
import auth from "../middlewares/auth.js";
import roleBaseAccess from "../middlewares/roleBaseAccess.js";
import { ROLE_ADMIN } from "../constants/roles.js";

const router = express.Router();

// Public route: everyone can view categories
router.get("/", categoryControllers.getCategories);

// Admin-only routes
router.post(
  "/",
  auth,
  roleBaseAccess(ROLE_ADMIN),
  categoryControllers.createCategory
);

router.put(
  "/:id",
  auth,
  roleBaseAccess(ROLE_ADMIN),
  categoryControllers.updateCategory
);

router.delete(
  "/:id",
  auth,
  roleBaseAccess(ROLE_ADMIN),
  categoryControllers.deleteCategory
);

export default router;

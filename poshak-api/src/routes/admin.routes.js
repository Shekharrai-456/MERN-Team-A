import express from "express";
import auth from "../middlewares/auth.js";
import adminControllers from "../controllers/admin.controllers.js";
import roleBaseAccess from "../middlewares/roleBaseAccess.js";
import { ROLE_ADMIN } from "../constants/roles.js";

const router = express.Router();
router.get(
  "/sellers/pending",
  auth,
  roleBaseAccess(ROLE_ADMIN),
  adminControllers.getPendingSellers,
);

router.patch(
  "/sellers/:sellerId/status",
  auth,
  roleBaseAccess(ROLE_ADMIN),
  adminControllers.updateSellerStatus,
);

export default router;

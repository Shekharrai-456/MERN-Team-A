import express from "express";
import auth from "../middlewares/auth.js";
import roleBaseAccess from "../middlewares/roleBaseAccess.js";
import validate from "../middlewares/validator.js";
import { productSchema } from "../libs/schema/product.schema.js";
import productControllers from "../controllers/product.controllers.js";
import parseProductData from "../middlewares/parseProductData.js";
import { ROLE_ADMIN, ROLE_SELLER } from "../constants/roles.js";

const router = express.Router();

router.get("/",productControllers.getProducts)

router.post("/", auth, roleBaseAccess(ROLE_SELLER), parseProductData,validate(productSchema),productControllers.createProduct);
router.get("/:id",productControllers.getProductById);

export default router;
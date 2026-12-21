import express from "express";
import auth from "../middlewares/auth.js";
import roleBaseAccess from "../middlewares/roleBaseAccess.js";
import validate from "../middlewares/validator.js";
import { productSchema } from "../libs/schema/product.schema.js";

const router = express.Router();

router.post("/", auth, roleBaseAccess("SELLER"), validate(productSchema));

export default router;
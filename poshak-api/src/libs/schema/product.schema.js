import * as z from "zod";
import {
  ACTIVE,
  BLOCKED,
  INACTIVE,
  OUT_OF_STOCK,
} from "../../constants/productStatus.js";
const productVariantSchema = z.object({
  size: z.string().trim().optional(),

  color: z.string().trim().optional(),

  stock: z.coerce.number().int().min(0).default(0),

  sku: z.string().trim().optional(),
});

const productSchema = z.object({
  name: z
    .string({ error: "Product name is required" })
    .trim()
    .check(
      z.minLength(3, { error: "Name too small" }),
      z.maxLength(50, { error: "Name is too long" }),
    ),
  brand: z.string().trim().optional(),
  category: z.string({ error: "Product category is required" }).trim(),
  basePrice: z
    .string()
    .min(1, { error: "Price must be greater than 0" })
    .max(999999, { error: "Price must not exceed maximum value" }),
  stock: z
    .string()
    .min(1, { error: "Stock must be greater than 0" })
    .optional(),
  description: z.string().trim().optional(),
  imageUrls: z.array(z.string().trim()).optional(),
  variants: z.array(productVariantSchema).default([]),
  status: z.array(z.enum([ACTIVE, BLOCKED, INACTIVE, OUT_OF_STOCK])).optional(),
});

export { productSchema };

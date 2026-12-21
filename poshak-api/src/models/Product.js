import mongoose, { Mongoose } from "mongoose";
import {
  ACTIVE,
  BLOCKED,
  INACTIVE,
  OUT_OF_STOCK,
} from "../constants/productStatus.js";

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Product name is required."],
    minLength: 3,
    maxLength: 50,
  },
  brand: {
    type: String,
    required: [true, "Product brand is required."],
  },
  basePrice: {
    type: Number,
    required: [true, "Price is required."],
    min: [1, "Price must be grater than 0"],
    max: [9999999, "Price must be less than 10000000"],
  },
  createdAt: {
    type: Date,
    default: Date.now(),
  },
  stock: {
    type: Number,
    default: 1,
    min: 0,
  },
  description: String,
  imageUrls: [String],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "Product must have a creator."],
  },
  sellerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    // required: true,
  },
  variants: [
    {
      size: {
        type: String,
      },

      color: {
        type: String,
      },

      stock: {
        type: Number,
        default: 0,
        min: 0,
      },

      sku: {
        type: String,
      },
    },
  ],
  status: {
    type: String,
    enum: [ACTIVE, INACTIVE, OUT_OF_STOCK, BLOCKED],
    default: ACTIVE,
  },

  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },

  reviewCount: {
    type: Number,
    default: 0,
    min: 0,
  },
});

export default mongoose.model("Product", productSchema);

import { id } from "zod/v4/locales";
import { ACTIVE } from "../constants/productStatus.js";
import { APPROVED_SELLER_STATUS } from "../constants/sellerStatus.js";
import Product from "../models/Product.js";
import uploadFiles from "../utils/uploadFile.js";

const getPublicProducts = async (query) => {
  const limit = Number(query?.limit) || 10;
  const offset = Number(query?.offset) || 0;

  const filters = {
    status: ACTIVE,
  };

  // Category filter
  if (query?.category) {
    filters.categoryId = new mongoose.Types.ObjectId(query.category);
  }

  // Creator filter
  if (query?.createdBy) {
    filters.createdBy = new mongoose.Types.ObjectId(query.createdBy);
  }

  // Brand filter
  if (query?.brands) {
    filters.brand = {
      $in: query.brands.split(","),
    };
  }

  // Product name search
  if (query?.name) {
    filters.name = {
      $regex: query.name,
      $options: "i",
    };
  }

  // Price filter
  if (query?.min || query?.max) {
    filters.basePrice = {};

    if (query.min) {
      filters.basePrice.$gte = Number(query.min);
    }

    if (query.max) {
      filters.basePrice.$lte = Number(query.max);
    }
  }

  const sort = query?.sort ? JSON.parse(query.sort) : { createdAt: -1 };

  return Product.aggregate([
    {
      $match: filters,
    },
    {
      $lookup: {
        from: "users",
        localField: "sellerId",
        foreignField: "_id",
        as: "seller",
      },
    },
    {
      $unwind: "$seller",
    },
    {
      $match: {
        "seller.sellerStatus": APPROVED_SELLER_STATUS,
        "seller.isActive": true,
      },
    },
    {
      $sort: sort,
    },
    {
      $skip: offset,
    },
    {
      $limit: limit,
    },
    {
      $project: {
        name: 1,
        brand: 1,
        description: 1,
        basePrice: 1,
        imageUrls: 1,
        variants: 1,
        stock: 1,
        status: 1,
        averageRating: 1,
        reviewCount: 1,
      },
    },
  ]);
};

const getProducts = async (query) => {
  const limit = query?.limit;
  const sort = query?.sort ? JSON.parse(query.sort) : null;
  const offset = query?.offset;
  const filters = {};
  if (query?.category) filters.category = query?.category;
  if (query?.createdBy) filters.createdBy = query?.createdBy;
  if (query?.brands) filters.brands = { $in: query?.brands.split(",") };
  if (query?.name) filters.name = { $regex: query?.name, $options: "i" };
  if (query?.min) filters.basePrice = { $gte: query?.min };
  if (query?.max)
    filters.basePrice = { ...filters.basePrice, $lte: query?.max };
  return Product.find(filters).limit(limit).sort(sort).skip(offset);
};

const createProduct = async (data, files, userId) => {
  const uploadedFiles = await uploadFiles(files);
  const imageUrls = uploadedFiles.map((item) => item.secure_url);
  return await Product.create({
    ...data,
    createdBy: userId,
    sellerId: userId,
    imageUrls,
  });
};

const getProductById = async (id) => {
  // console.log(id)
  const product = await Product.findById(id);
  if (!product) {
    throw {
      statusCode: 404,
      message: "Product not found.",
    };
  }
  return product;
};
const updateProduct = async (id, data, userId, files) => {
  const product = await Product.findById(id);
  if (!product) {
    throw {
      statusCode: 404,
      message: "Product not found.",
    };
  }
  if (product.createdBy.toString() != userId) {
    throw {
      statusCode: 403,
      message: "Access Denied",
    };
  }
  const updateData = { ...data };
  if (files && files.length > 0) {
    const uploadedFiles = await uploadFiles(files);
    const imageUrls = uploadedFiles.map((item) => item.secure_url);
    updateData.imageUrls = imageUrls;
  }

  return await Product.findByIdAndUpdate(
    id,
    { $set: updateData },
    {
      returnDocument: "after",
      runValidators: true,
    },
  );
};

const deleteProduct = async (id, userId) => {
  const product = await Product.findById(id);
  if (!product) {
    throw {
      errorStatusCode: 403,
      message: "Product not found",
    };
  }
  if (product.createdBy.toString() != userId) {
    throw {
      errorStatusCode: 403,
      message: "Access Denied",
    };
  }
  await Product.findByIdAndDelete(id);
  return { message: "Product deleted successfully" };
};

export default {
  getProducts,
  createProduct,
  getProductById,
  updateProduct,
  getPublicProducts,
  deleteProduct,
};

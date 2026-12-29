import Product from "../models/Product.js";
import uploadFiles from "../utils/uploadFile.js";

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

export default { getProducts, createProduct, getProductById };

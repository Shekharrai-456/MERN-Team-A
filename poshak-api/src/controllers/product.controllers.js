import productServices from "../services/product.services.js";

const getPublicProducts = async (req, res) => {
  try {
    const products = await productServices.getPublicProducts(req.query);
    res.status(200).json(
      products.map((product) => ({
        _id: product._id,
        name: product.name,
        brand: product.brand,
        category: product.category,
        basePrice: product.basePrice,
        imageUrls: product.imageUrls,
        createdAt: product.createdAt,
        stock: product.stock,
        createdBy: product.createdBy,
      })),
    );
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProducts = async (req, res) => {
  try {
    const products = await productServices.getProducts(req.query);
    res.status(200).json(
      products.map((product) => ({
        _id: product._id,
        name: product.name,
        brand: product.brand,
        category: product.category,
        basePrice: product.basePrice,
        imageUrls: product.imageUrls,
        createdAt: product.createdAt,
        stock: product.stock,
        createdBy: product.createdBy,
      })),
    );
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createProduct = async (req, res) => {
  const userId = req.user?._id;
  if (!userId) {
    return res
      .status(401)
      .json({ message: "Authenticated user ID is missing" });
  }

  try {
    const createdProduct = await productServices.createProduct(
      req.body,
      req.files,
      userId,
    );
    res.status(200).json(createdProduct);
  } catch (error) {
    res.status(400).json(error.message);
  }
};

const getProductById = async (req, res) => {
  try {
    const id = req.params.id;
    const product = await productServices.getProductById(id);
    res.json(product);
  } catch (error) {
    res.status(error.statusCode || 400).json(error.message);
  }
};

const updateProduct = async (req, res) => {
  try {
    const product = await productServices.updateProduct(
      req.params.id,
      req.body,
      req.user._id,
      req.files,
    );
    res.json(product);
  } catch (error) {
    res.status(error.statusCode || 400).json(error.message);
  }
};

const deleteProduct = async (req, res) => {
  try {
    const deletedData = await productServices.deleteProduct(
      req.params.id,
      req.user._id,
    );
    res.json(deletedData);
  } catch (error) {
    res.status(errorStatusCode || 400).json(error.message);
  }
};
export default {
  getProducts,
  createProduct,
  getProductById,
  updateProduct,
  getPublicProducts,
  deleteProduct,
};

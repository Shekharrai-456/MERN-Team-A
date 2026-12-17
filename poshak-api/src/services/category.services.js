
import Category from "../models/Category.js";

const getCategories = async () => {
  return await Category.find();
};

const createCategory = async (data) => {
  return await Category.create(data);
};

const updateCategory = async (id, data) => {
  return await Category.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
};

const deleteCategory = async (id) => {
  return await Category.findByIdAndDelete(id);
};

export default {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};

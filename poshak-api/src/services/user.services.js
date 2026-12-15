import bcrypt from "bcrypt";
import User from "../models/User.js";

const getUsers = async () => {
  const users = await User.find();
  return users;
};

const getUsersByID = async (id) => {
  const user = await User.findById(id);
  if (!user) {
    return null;
  }
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    address: user.address,
    roles: user.roles,
    isActive: user.isActive,
    phone: user.phone,
    createdAt: user.createdAt,
  };
};

const createUser = async (data) => {
  const { password, ...otherData } = data;
  const hashedPassword = await bcrypt.hash(password, 10);

  return await User.create({
    ...otherData,
    password: hashedPassword,
  });
};

export default { getUsers, getUsersByID, createUser };

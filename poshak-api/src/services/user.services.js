import bcrypt from "bcrypt";
import User from "../models/User";


const getUsers = async () => {
  const users = await User.find();
  return users;
};

const getUsersByID = async (id) => {
  const user = await User.findById(id);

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
  const hashedPassword = await bcrypt.hash(data.password, 10);

  return await User.create({
    ...data,
    hashedPassword,
  });
};


export default{getUsers,getUsersByID,createUser}
import { PENDING_SELLER_STATUS } from "../constants/sellerStatus.js";
import User from "../models/User.js";
import bcrypt from "bcrypt";

const login = async (input) => {
  const user = await User.findOne({
    $or: [
      {
        email: input?.email,
      },
      {
        phone: input?.phone,
      },
    ],
  });
  if (!user) {
    throw {
      statusCode: 403,
      message: "User not Found",
    };
  }

  if (!user.isActive) {
    throw {
      statusCode: 403,

      message: "User is disabled",
    };
  }
  const isPasswordMatch = await bcrypt.compare(input.password, user.password);
  if (!isPasswordMatch) {
    throw {
      message: "Password didnot match",
    };
  }
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    address: user.address,
    roles: user.roles,
    phone: user.phone,
    isActive: user.isActive,
  };
};

const register = async (input) => {
  const hashedPassword = await bcrypt.hash(input.password, 10);
  const isSeller = data.roles?.includes(ROLE_SELLER);

  const user = await User.create({
    name: input.name,
    email: input.email,
    password: hashedPassword,
    address: input.address,
    phone: input.phone,
    roles: input.roles,
    ...(isSeller && { sellerStatus: PENDING_SELLER_STATUS }),
    // profileImageUrl: input.profileImageUrl,
  });
  const registeredUser = user.toObject();
  delete registeredUser.password;
  return registeredUser;
};

export default { login, register };

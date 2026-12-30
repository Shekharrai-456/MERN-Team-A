import { ROLE_SELLER } from "../constants/roles.js";
import { PENDING_SELLER_STATUS } from "../constants/sellerStatus.js";
import User from "../models/User.js";

const getPendingSellers = async () => {
  return await User.find({
    roles: ROLE_SELLER,
    sellerStatus: PENDING_SELLER_STATUS,
  }).select("-password");
};

const updateSellerStatus = async (sellerId, status) => {
  const seller = await User.findOne({
    _id: sellerId,
    roles: ROLE_SELLER,
  });

  if (!seller) {
    throw {
      statusCode: 404,
      message: "Seller not found.",
    };
  }

  seller.sellerStatus = status;
  await seller.save();

  return seller;
};

export default {
  getPendingSellers,
  updateSellerStatus,
};

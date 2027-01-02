import { ROLE_SELLER } from "../constants/roles.js";
import { APPROVED_SELLER_STATUS } from "../constants/sellerStatus.js";
import User from "../models/User.js";

const sellerApproval = async (req, res, next) => {
  try {
    const seller = await User.findById(req.user._id).select(
      "roles sellerStatus isActive",
    );

    if (!seller) {
      return res.status(404).json({
        message: "Seller account not found.",
      });
    }

    if (!seller.roles.includes(ROLE_SELLER)) {
      return res.status(403).json({
        message: "Only seller accounts can access seller routes.",
      });
    }

    if (!seller.isActive) {
      return res.status(403).json({
        message: "Your account is inactive.",
      });
    }

    if (seller.sellerStatus !== APPROVED_SELLER_STATUS) {
      return res.status(403).json({
        message: `Your seller account is ${seller.sellerStatus || "not approved"}. You cannot access seller routes.`,
      });
    }

    return next();
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export default sellerApproval;

import { APPROVED_SELLER_STATUS, REJECTED_SELLER_STATUS } from "../constants/sellerStatus.js";
import adminServices from "../services/admin.services.js";

const getPendingSellers = async (req, res) => {
  try {
    const sellers = await adminServices.getPendingSellers();

    return res.status(200).json({
      message: "Pending sellers retrieved successfully.",
      data: sellers,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

const updateSellerStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (![APPROVED_SELLER_STATUS,REJECTED_SELLER_STATUS].includes(status)) {
      return res.status(400).json({
        message: "Status must be approved or rejected.",
      });
    }

    const seller = await adminServices.updateSellerStatus(
      req.params.sellerId,
      status,
    );

    return res.status(200).json({
      message: `Seller ${status} successfully.`,
      data: seller,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: error.message,
    });
  }
};

export default {
  getPendingSellers,
  updateSellerStatus,
};
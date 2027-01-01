import config from "../config/config.js";
import { ROLE_SELLER } from "../constants/roles.js";
import { PENDING_SELLER_STATUS } from "../constants/sellerStatus.js";
import ResetPassword from "../models/ResetPassword.js";
import User from "../models/User.js";
import bcrypt from "bcrypt";
import crypto from "crypto";
import sendEmail from "../utils/resend.js";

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
  const isSeller = input.roles?.includes(ROLE_SELLER);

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

const forgotPassword = async (data) => {
  const user = await User.findOne({
    email: data?.email,
  });
  if (!user) {
    throw {
      message:
        "If an account exists with this email, a reset link will be sent.",
    };
  }

  await ResetPassword.deleteMany({
    user: user._id,
    isUsed: false,
  });

  const token = crypto.randomBytes(32).toString("hex");
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
  await ResetPassword.create({
    user: user._id,
    token: hashedToken,
    expiresAt: new Date(Date.now() + 5 * 60 * 1000),
  });
  const resetPasswordLink = `${config.appUrl}/reset-password?user=${user._id}&token=${token}`;
  try {
    await sendEmail({
      to: data?.email,
      subject: "Reset Password",
      html: `<h2>Reset Your Password</h2>

  <p>You requested to reset your password.</p>

  <a 
    href="${resetPasswordLink}"
    style="
      display: inline-block;
      padding: 10px 20px;
      background: #007bff;
      color: white;
      text-decoration: none;
      border-radius: 5px;
    "
  >
    Reset Password
  </a>

  <p>This link will expire in 5 minutes.</p>

  <p>If you didn't request this, please ignore this email.</p>`,
    });
  } catch (error) {
    await ResetPassword.deleteOne({ token: hashedToken });
    throw error;
  }
  return {
    message: "Email sent successfully",
  };
};

const resetPassword = async (input) => {
  const hashedToken = crypto
    .createHash("sha256")
    .update(input.token)
    .digest("hex");
  const resetPasswordData = await ResetPassword.findOne({
    user: input.user,
    token: hashedToken,
    isUsed: false,
    expiresAt: { $gt: new Date() },
  });
  if (!resetPasswordData) {
    throw {
      statusCode: 400,
      message: "Invalid or expired reset link.",
    };
  }
  if (resetPasswordData?.isUsed) {
    throw {
      message: "Link already used",
    };
  }
  const hashedPassword = await bcrypt.hash(input.password, 10);
  const user = await User.findByIdAndUpdate(
    input.user,
    { password: hashedPassword },
    { new: true, runValidators: true },
  );
  if (!user) {
    throw {
      statusCode: 404,
      message: "User not found.",
    };
  }
  resetPasswordData.isUsed = true;
  await resetPasswordData.save();
  await ResetPassword.deleteMany({
    user: input.user,
    _id: { $ne: resetPasswordData._id },
  });
  return {
    message: "Password reset successfully.",
  };
};

export default { login, register, forgotPassword, resetPassword };

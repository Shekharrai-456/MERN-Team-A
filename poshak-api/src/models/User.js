import mongoose from "mongoose";
import { ROLE_ADMIN, ROLE_CUSTOMER, ROLE_SELLER } from "../constants/roles.js";
import { emailRegex } from "../constants/regex.js";
import { APPROVED_SELLER_STATUS, PENDING_SELLER_STATUS, REJECTED_SELLER_STATUS } from "../constants/sellerStatus.js";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "User name is required."],
    minLength: 3,
    maxLength: 50,
  },
  email: {
    type: String,
    required: [true, "Email address is required."],
    minLength: 5,
    maxLength: 100,
    unique: [true, "Email already exists."],
    lowercase: true,
    validate: {
      validator: (value) => {
        return emailRegex.test(value);
      },
      message: "Invalid email address",
    },
  },
  password: {
    type: String,
    required: [true, "Password is required."],
  },
  roles: {
    type: [
      {
        type: String,
        lowercase: true,
        trim: true,
        enum: [ROLE_CUSTOMER, ROLE_SELLER, ROLE_ADMIN],
      },
    ],
    default: [ROLE_CUSTOMER],
  },
  phone: {
    type: String,
    required: [true, "Phone number is required."],
    maxLength: 15,
    minLength: 6,
    unique: [true, "Phone number already exists."],
  },
  createdAt: {
    type: Date,
    default: Date.now(),
  },
  address: {
    city: {
      type: String,
      required: true,
    },
    province: {
      type: String,
      required: true,
    },
    street: String,
    country: {
      type: String,
      default: "Nepal",
    },
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  profileImageUrl: {
    type: String,
  },
  sellerStatus: {
    type: String,
    enum: [APPROVED_SELLER_STATUS,PENDING_SELLER_STATUS,REJECTED_SELLER_STATUS],
    default: undefined,
  },
});

export default mongoose.model("User", userSchema);

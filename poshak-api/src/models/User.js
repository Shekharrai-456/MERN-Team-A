import mongoose from "mongoose";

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
  },
  password: {
    type: String,
    required: [true, "Password is required."],
  },
  roles: {
    type: [String],
    default: ["Customer"],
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
});

export default mongoose.model("User", userSchema);

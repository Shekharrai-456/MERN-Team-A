import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "../models/User.js";
import Category from "../models/Category.js";
import { ROLE_ADMIN, ROLE_CUSTOMER, ROLE_SELLER } from "../constants/roles.js";
import { APPROVED_SELLER_STATUS } from "../constants/sellerStatus.js";

dotenv.config();

const password = process.env.SEED_PASSWORD || "Test@123";

const accounts = [
  { name: "Admin", email: "admin@test.com", phone: "9800000001", roles: [ROLE_ADMIN] },
  {
    name: "Seller",
    email: "seller@test.com",
    phone: "9800000002",
    roles: [ROLE_SELLER],
    sellerStatus: APPROVED_SELLER_STATUS,
  },
  { name: "Customer", email: "customer@test.com", phone: "9800000003", roles: [ROLE_CUSTOMER] },
];

const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URL;

const categories = [
  ["Men", "men"],
  ["Women", "women"],
  ["Kids", "kids"],
  ["Accessories", "accessories"],
];

const seed = async () => {
  if (!mongoUri) {
    throw new Error("MONGO_URI or MONGODB_URL is required.");
  }

  await mongoose.connect(mongoUri);
  const hashedPassword = await bcrypt.hash(password, 10);

  for (const account of accounts) {
    const { sellerStatus, ...accountFields } = account;
    const update = {
      $set: {
        ...accountFields,
        password: hashedPassword,
        address: { city: "Kathmandu", province: "Bagmati", country: "Nepal" },
        isActive: true,
        ...(sellerStatus && { sellerStatus }),
      },
    };

    if (!sellerStatus) {
      update.$unset = { sellerStatus: 1 };
    }

    await User.updateOne({ email: account.email }, update, {
      upsert: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    });
  }

  for (const [name, slug] of categories) {
    await Category.updateOne(
      { slug },
      { $set: { name, slug, description: "" } },
      { upsert: true, runValidators: true, setDefaultsOnInsert: true },
    );
  }

  console.log("Seed completed.");
};

try {
  await seed();
} catch (error) {
  console.error("Seed failed:", error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}

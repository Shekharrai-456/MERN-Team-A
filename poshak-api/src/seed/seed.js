import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "../models/User.js";
import Category from "../models/Category.js";
import { ROLE_ADMIN, ROLE_CUSTOMER, ROLE_SELLER } from "../constants/roles.js";

dotenv.config();

const password = process.env.SEED_PASSWORD || "Test@123";

const accounts = [
  { name: "Admin", email: "admin@test.com", phone: "9800000001", roles: [ROLE_ADMIN] },
  { name: "Seller", email: "seller@test.com", phone: "9800000002", roles: [ROLE_SELLER] },
  { name: "Customer", email: "customer@test.com", phone: "9800000003", roles: [ROLE_CUSTOMER] },
];

const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URL;

if (!mongoUri) {
  console.error("MONGO_URI is required");
  process.exit(1);
}

await mongoose.connect(mongoUri);

for (const account of accounts) {
  const existing = await User.findOne({ email: account.email });
  if (existing) continue;

  await User.create({
    ...account,
    password: await bcrypt.hash(password, 10),
    address: { city: "Kathmandu", province: "Bagmati", country: "Nepal" },
  });
}

const categories = [
  ["Men", "men"],
  ["Women", "women"],
  ["Kids", "kids"],
  ["Accessories", "accessories"],
];

for (const [name, slug] of categories) {
  await Category.updateOne(
    { slug },
    { $setOnInsert: { name, slug, description: "" } },
    { upsert: true },
  );
}

console.log("Seed completed");
await mongoose.disconnect();

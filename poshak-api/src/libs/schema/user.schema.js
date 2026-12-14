import * as z from "zod";
import {
  ROLE_ADMIN,
  ROLE_CUSTOMER,
  ROLE_SELLER,
} from "../../constants/roles.js";
import { emailRegex, passwordRegex } from "../../constants/regex.js";
const addressSchema = z.object(
  {
    city: z.string({ error: "City is required" }).trim(),
    province: z.string().trim().optional(),
    street: z.string().trim().optional(),
    country: z.string().trim().optional(),
  },
  { error: "Address is required." },
);

const userSchema = z.object({
  name: z
    .string({ error: "User name is required." })
    .trim()
    .check(
      z.minLength(3, { error: "Minimum length is required" }),
      z.maxLength(50),
    ),
  email: z
    .email({
      error: (data) =>
        data.input ? "Invalid email address" : "Email is required.",
    })
    .trim()
    .check(z.minLength(5), z.maxLength(100), z.regex(emailRegex))
    .lowercase(),
  password: z
    .string({ error: "Password is required." })
    .trim()
    .check(
      z.minLength(6, { error: "Minimum of 6 length is required" }),
      z.maxLength(100),
      z.regex(passwordRegex, {
        error:
          "Password must contain one uppercase, one lowercase, one special character, one number and minimum of length 6",
      }),
    ),

  roles: z.array(z.enum([ROLE_CUSTOMER, ROLE_ADMIN, ROLE_SELLER])).optional(),
  phone: z.string({ error: "Phone number is required." }).trim(),
  address: addressSchema,
  isActive: z.boolean().optional(),
});

export { userSchema, addressSchema };

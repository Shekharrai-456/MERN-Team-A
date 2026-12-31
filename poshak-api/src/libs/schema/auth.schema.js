import * as z from "zod";
import { userSchema } from "./user.schema.js";
import { passwordRegex } from "../../constants/regex.js";

const loginSchema = z.object({
  email: z.email({
    error: (data) => {
      data.input ? "Email address didnot match" : "Email is reqiured";
    },
  }),
  password: z.string({ error: "Password is required" }),
});

const registerSchema = userSchema;

const forgotPaswordSchema = z.object({
  email: z.email({
    error: (data) => {
      data.input ? "Invalid Email address" : "Email address is required.";
    },
  }),
});
const resetPasswordSchema = z.object({
  password: z
    .string({
      error: "Password is required",
    })
    .trim()
    .check(
      z.minLength(6, { error: "Minimum of 6 length is required" }),
      z.maxLength(100),
      z.regex(passwordRegex, {
        error:
          "Password must contain one uppercase, one lowercase, one special character, one number and minimum of length 6",
      }),
    ),
  user: z.string({
    error: "User is required",
  }),
  token: z.string({
    error: "Token is required",
  }),
});

export {
  loginSchema,
  registerSchema,
  forgotPaswordSchema,
  resetPasswordSchema,
};

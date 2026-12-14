import * as z from "zod";
import {userSchema} from "./user.schema.js";

const loginSchema = z.object({
  email: z.email({
    error: (data) => {
      data.input ? "Email address didnot match" : "Email is reqiured";
    },
  }),
  password: z.string({ error: "Password is required" }),
});

const registerSchema = userSchema;

export { loginSchema, registerSchema };

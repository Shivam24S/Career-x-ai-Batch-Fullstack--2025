import { z } from "zod";

const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "minimum 2 character  is required" }),
  email: z.string().trim().email({ message: "invalid email " }),
  password: z
    .string()
    .trim()
    .min(6, { message: "password must be at least 6 characters" })
    .max(50, { message: "password can't contain more then 50 character" }),
  phone: z.string(),
  role: z.enum(["customer"]).default("customer"),
  isVerified: z.boolean().default("false"),
  isActive: z.enum(["active"]).default("active"),
});

export default registerSchema;

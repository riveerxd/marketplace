import { z } from "zod";

// Login form validation schema
export const loginSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(20, "Username must be at most 20 characters"),
  password: z
    .string()
    .min(5, "Password must be at least 5 characters")
    .max(50, "Password must be at most 50 characters"),
});

// Infer types from schema
export type LoginFormData = z.infer<typeof loginSchema>;

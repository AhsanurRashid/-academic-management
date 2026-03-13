import { z } from "zod";

export const profileUserSchema = z.object({
  _id: z.string(),
  name: z.string(),
  email: z.string().email(),
  role: z.enum(["admin", "student", "faculty"]),
  createdAt: z.string(),
  updatedAt: z.string(),
  __v: z.number(),
});

export const profileResponseSchema = z.object({
  success: z.boolean(),
  user: profileUserSchema,
});

export type ProfileUser = z.infer<typeof profileUserSchema>;
export type ProfileResponse = z.infer<typeof profileResponseSchema>;

import { z } from "zod";

export const createFacultySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  facultyId: z.string().min(1, "Faculty ID is required."),
  department: z.string().min(1, "Department is required."),
  designation: z.string().min(1, "Designation is required."),
  phone: z.string().min(1, "Phone number is required."),
});

export const editFacultySchema = z.object({
  designation: z.string().min(1, "Designation is required."),
  phone: z.string().min(1, "Phone number is required."),
});

export type CreateFacultyInput = z.infer<typeof createFacultySchema>;
export type EditFacultyInput = z.infer<typeof editFacultySchema>;

export const facultySchema = z.object({
  _id: z.string(),
  name: z.string(),
  email: z.string(),
  facultyId: z.string(),
  department: z.string(),
  designation: z.string(),
  avatar: z.string(),
  phone: z.string(),
  courses: z.array(z.unknown()),
  isActive: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  __v: z.number().optional(),
});

export const facultiesResponseSchema = z.object({
  success: z.boolean(),
  total: z.number(),
  page: z.number(),
  pages: z.number(),
  data: z.array(facultySchema),
});

export type Faculty = z.infer<typeof facultySchema>;
export type FacultiesResponse = z.infer<typeof facultiesResponseSchema>;

export const facultyByIdResponseSchema = z.object({
  success: z.boolean(),
  data: facultySchema,
});

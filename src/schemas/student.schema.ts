import { z } from "zod";

export const createStudentSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  studentId: z.string().min(1, "Student ID is required."),
  year: z.coerce.number().int().min(1, "Year must be at least 1.").max(6, "Year must be at most 6."),
  department: z.string().min(1, "Department is required."),
  phone: z.string().min(1, "Phone number is required."),
});

export const editStudentSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  year: z.coerce.number().int().min(1, "Year must be at least 1.").max(6, "Year must be at most 6."),
  phone: z.string().min(1, "Phone number is required."),
});

export type CreateStudentInput = z.infer<typeof createStudentSchema>;
export type EditStudentInput = z.infer<typeof editStudentSchema>;

export const studentSchema = z.object({
  _id: z.string(),
  name: z.string(),
  email: z.string(),
  studentId: z.string(),
  year: z.number(),
  gpa: z.number(),
  avatar: z.string(),
  phone: z.string(),
  address: z.string(),
  department: z.string(),
  enrollments: z.array(z.unknown()),
  isActive: z.boolean(),
  customAttributes: z.array(z.unknown()),
  createdAt: z.string(),
  updatedAt: z.string(),
  __v: z.number(),
});

export const studentsResponseSchema = z.object({
  success: z.boolean(),
  total: z.number(),
  page: z.number(),
  pages: z.number(),
  data: z.array(studentSchema),
});

export type Student = z.infer<typeof studentSchema>;
export type StudentsResponse = z.infer<typeof studentsResponseSchema>;

export const studentByIdResponseSchema = z.object({
  success: z.boolean(),
  data: studentSchema,
});

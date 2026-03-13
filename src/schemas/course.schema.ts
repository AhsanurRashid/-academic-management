import { z } from "zod";

export const createCourseSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters."),
  code: z.string().min(1, "Course code is required."),
  credits: z.coerce.number().int().min(1, "Credits must be at least 1.").max(10, "Credits must be at most 10."),
  description: z.string().min(1, "Description is required."),
  department: z.string().min(1, "Department is required."),
  maxCapacity: z.coerce.number().int().min(1, "Max capacity must be at least 1."),
});

export const editCourseSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters."),
  credits: z.coerce.number().int().min(1, "Credits must be at least 1.").max(10, "Credits must be at most 10."),
  maxCapacity: z.coerce.number().int().min(1, "Max capacity must be at least 1."),
});

export type CreateCourseInput = z.infer<typeof createCourseSchema>;
export type EditCourseInput = z.infer<typeof editCourseSchema>;

export const courseSchema = z.object({
  _id: z.string(),
  title: z.string(),
  code: z.string(),
  credits: z.number(),
  description: z.string(),
  semester: z.string().optional(),
  department: z.string(),
  maxCapacity: z.number(),
  enrollmentCount: z.number().optional(),
  isActive: z.boolean().optional(),
  faculty: z.array(z.unknown()).optional(),
  metadata: z.array(z.unknown()).optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
  __v: z.number().optional(),
});

export const coursesResponseSchema = z.object({
  success: z.boolean(),
  total: z.number(),
  page: z.number(),
  pages: z.number(),
  data: z.array(courseSchema),
});

export const courseByIdResponseSchema = z.object({
  success: z.boolean(),
  data: courseSchema,
});

export type Course = z.infer<typeof courseSchema>;
export type CoursesResponse = z.infer<typeof coursesResponseSchema>;

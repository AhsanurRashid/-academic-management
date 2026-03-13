import { z } from "zod";

export const dashboardStatsSchema = z.object({
  students: z.number().catch(0),
  courses: z.number().catch(0),
  faculty: z.number().catch(0),
  enrollments: z.number().catch(0),
});

export const dashboardStatsResponseSchema = z.object({
  success: z.boolean(),
  data: dashboardStatsSchema,
});

export const topStudentSchema = z.object({
  _id: z.string(),
  name: z.string(),
  studentId: z.string(),
  department: z.string().catch(""),
  gpa: z.number().catch(0),
  averageScore: z.number().catch(0),
});

export const topStudentsResponseSchema = z.object({
  success: z.boolean(),
  data: z.array(topStudentSchema),
});

export const popularCourseSchema = z.object({
  _id: z.string(),
  title: z.string(),
  code: z.string(),
  department: z.string().catch(""),
  enrollmentCount: z.number().catch(0),
});

export const popularCoursesResponseSchema = z.object({
  success: z.boolean(),
  data: z.array(popularCourseSchema),
});

export type DashboardStats = z.infer<typeof dashboardStatsSchema>;
export type TopStudent = z.infer<typeof topStudentSchema>;
export type PopularCourse = z.infer<typeof popularCourseSchema>;

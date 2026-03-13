import { z } from "zod";

export const enrollStudentSchema = z.object({
  studentId: z.string().min(1, "Student is required."),
  courseId: z.string().min(1, "Course is required."),
  semester: z.string().min(1, "Semester is required."),
});

export const updateEnrollmentSchema = z.object({
  status: z.string().min(1, "Status is required."),
  semester: z.string().min(1, "Semester is required."),
});

export type EnrollStudentInput = z.infer<typeof enrollStudentSchema>;
export type UpdateEnrollmentInput = z.infer<typeof updateEnrollmentSchema>;

const populatedStudentSchema = z.object({
  _id: z.string(),
  name: z.string(),
  studentId: z.string(),
});

const populatedCourseSchema = z.object({
  _id: z.string(),
  title: z.string(),
  code: z.string(),
});

export const enrollmentSchema = z.object({
  _id: z.string(),
  student: z.union([z.string(), populatedStudentSchema]),
  course: z.union([z.string(), populatedCourseSchema]),
  semester: z.string(),
  status: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  __v: z.number().optional(),
});

export type Enrollment = z.infer<typeof enrollmentSchema>;

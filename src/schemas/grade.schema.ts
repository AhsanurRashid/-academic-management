import { z } from "zod";

export const addGradeSchema = z.object({
  student: z.string().min(1, "Student is required."),
  course: z.string().min(1, "Course is required."),
  faculty: z.string().min(1, "Faculty is required."),
  score: z.coerce
    .number()
    .min(0, "Score must be at least 0.")
    .max(100, "Score must be at most 100."),
  semester: z.string().min(1, "Semester is required."),
  grade: z.string().optional(),
});

export const updateGradeSchema = z.object({
  score: z.coerce
    .number()
    .min(0, "Score must be at least 0.")
    .max(100, "Score must be at most 100."),
  grade: z.string().optional(),
});

export type AddGradeInput = z.infer<typeof addGradeSchema>;
export type UpdateGradeInput = z.infer<typeof updateGradeSchema>;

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

const populatedFacultySchema = z.object({
  _id: z.string(),
  name: z.string(),
  facultyId: z.string(),
});

export const gradeSchema = z.object({
  _id: z.string(),
  student: z.union([z.string(), populatedStudentSchema]),
  course: z.union([z.string(), populatedCourseSchema]),
  faculty: z.union([z.string(), populatedFacultySchema]),
  score: z.number(),
  grade: z.string().optional(),
  semester: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  __v: z.number().optional(),
});

export const gradesResponseSchema = z.object({
  success: z.boolean(),
  total: z.number(),
  page: z.number(),
  pages: z.number(),
  data: z.array(gradeSchema),
});

export type Grade = z.infer<typeof gradeSchema>;

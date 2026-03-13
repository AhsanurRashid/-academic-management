"use client";

import { useActionState, useState } from "react";
import {
  enrollStudentAction,
  type EnrollStudentState,
} from "@/actions/enrollment-action";
import { enrollStudentSchema } from "@/schemas/enrollment.schema";

type Student = { _id: string; name: string; studentId: string };
type Course = { _id: string; title: string; code: string };

const initialState: EnrollStudentState = { success: false, message: "" };

export default function EnrollStudentForm({
  students,
  courses,
}: {
  students: Student[];
  courses: Course[];
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, action, pending] = useActionState(enrollStudentAction, initialState);

  function handleSubmit(formData: FormData) {
    setErrors({});
    const raw = {
      studentId: formData.get("studentId"),
      courseId: formData.get("courseId"),
      semester: formData.get("semester"),
    };
    const result = enrollStudentSchema.safeParse(raw);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0]) fieldErrors[issue.path[0] as string] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }
    action(formData);
  }

  const inputClassName =
    "rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-900 outline-none focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50";

  return (
    <form action={handleSubmit} className="flex flex-col gap-4">
      {/* Student */}
      <div className="flex flex-col gap-1">
        <label htmlFor="studentId" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Student
        </label>
        <select id="studentId" name="studentId" defaultValue="" className={inputClassName}>
          <option value="" disabled>Select a student…</option>
          {students.map((s) => (
            <option key={s._id} value={s._id}>
              {s.studentId} — {s.name}
            </option>
          ))}
        </select>
        {errors.studentId && (
          <p className="text-xs text-red-600 dark:text-red-400">{errors.studentId}</p>
        )}
      </div>

      {/* Course */}
      <div className="flex flex-col gap-1">
        <label htmlFor="courseId" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Course
        </label>
        <select id="courseId" name="courseId" defaultValue="" className={inputClassName}>
          <option value="" disabled>Select a course…</option>
          {courses.map((c) => (
            <option key={c._id} value={c._id}>
              {c.code} — {c.title}
            </option>
          ))}
        </select>
        {errors.courseId && (
          <p className="text-xs text-red-600 dark:text-red-400">{errors.courseId}</p>
        )}
      </div>

      {/* Semester */}
      <div className="flex flex-col gap-1">
        <label htmlFor="semester" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Semester
        </label>
        <input
          id="semester"
          name="semester"
          type="text"
          placeholder="Fall 2025"
          className={inputClassName}
        />
        {errors.semester && (
          <p className="text-xs text-red-600 dark:text-red-400">{errors.semester}</p>
        )}
      </div>

      {state.message && (
        <p
          className={`rounded-lg px-4 py-2.5 text-sm ${
            state.success
              ? "bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400"
              : "bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400"
          }`}
        >
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="mt-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        {pending ? "Enrolling…" : "Enroll Student"}
      </button>
    </form>
  );
}

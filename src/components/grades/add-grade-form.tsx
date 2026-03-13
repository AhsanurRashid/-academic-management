"use client";

import { useActionState, useState } from "react";
import { addGradeAction, type AddGradeState } from "@/actions/grade-action";
import { addGradeSchema } from "@/schemas/grade.schema";

type Student = { _id: string; name: string; studentId: string };
type Course = { _id: string; title: string; code: string };
type Faculty = { _id: string; name: string; facultyId: string };

const GRADE_OPTIONS = ["A+", "A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D", "F"];

const initialState: AddGradeState = { success: false, message: "" };

export default function AddGradeForm({
  students,
  courses,
  faculty,
}: {
  students: Student[];
  courses: Course[];
  faculty: Faculty[];
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, action, pending] = useActionState(addGradeAction, initialState);

  function handleSubmit(formData: FormData) {
    setErrors({});
    const raw = {
      student: formData.get("student"),
      course: formData.get("course"),
      faculty: formData.get("faculty"),
      score: formData.get("score"),
      semester: formData.get("semester"),
      grade: formData.get("grade") || undefined,
    };
    const result = addGradeSchema.safeParse(raw);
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
        <label htmlFor="student" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Student
        </label>
        <select id="student" name="student" defaultValue="" className={inputClassName}>
          <option value="" disabled>Select a student…</option>
          {students.map((s) => (
            <option key={s._id} value={s._id}>
              {s.studentId} — {s.name}
            </option>
          ))}
        </select>
        {errors.student && (
          <p className="text-xs text-red-600 dark:text-red-400">{errors.student}</p>
        )}
      </div>

      {/* Course */}
      <div className="flex flex-col gap-1">
        <label htmlFor="course" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Course
        </label>
        <select id="course" name="course" defaultValue="" className={inputClassName}>
          <option value="" disabled>Select a course…</option>
          {courses.map((c) => (
            <option key={c._id} value={c._id}>
              {c.code} — {c.title}
            </option>
          ))}
        </select>
        {errors.course && (
          <p className="text-xs text-red-600 dark:text-red-400">{errors.course}</p>
        )}
      </div>

      {/* Faculty */}
      <div className="flex flex-col gap-1">
        <label htmlFor="faculty" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Faculty
        </label>
        <select id="faculty" name="faculty" defaultValue="" className={inputClassName}>
          <option value="" disabled>Select a faculty member…</option>
          {faculty.map((f) => (
            <option key={f._id} value={f._id}>
              {f.facultyId} — {f.name}
            </option>
          ))}
        </select>
        {errors.faculty && (
          <p className="text-xs text-red-600 dark:text-red-400">{errors.faculty}</p>
        )}
      </div>

      {/* Score */}
      <div className="flex flex-col gap-1">
        <label htmlFor="score" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Score <span className="text-zinc-400">(0–100)</span>
        </label>
        <input
          id="score"
          name="score"
          type="number"
          min={0}
          max={100}
          step={0.1}
          placeholder="88.5"
          className={inputClassName}
        />
        {errors.score && (
          <p className="text-xs text-red-600 dark:text-red-400">{errors.score}</p>
        )}
      </div>

      {/* Grade letter (optional) */}
      <div className="flex flex-col gap-1">
        <label htmlFor="grade" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Grade Letter <span className="text-zinc-400">(optional)</span>
        </label>
        <select id="grade" name="grade" defaultValue="" className={inputClassName}>
          <option value="">Auto-calculate</option>
          {GRADE_OPTIONS.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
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
        {pending ? "Adding…" : "Add Grade"}
      </button>
    </form>
  );
}

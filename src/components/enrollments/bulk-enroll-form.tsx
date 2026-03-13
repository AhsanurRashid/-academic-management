"use client";

import { useActionState, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import {
  bulkEnrollStudentsAction,
  type BulkEnrollState,
} from "@/actions/enrollment-action";

type Student = { _id: string; name: string; studentId: string };
type Course = { _id: string; title: string; code: string };

type EnrollmentRow = {
  id: number;
  studentId: string;
  courseId: string;
  semester: string;
};

const initialState: BulkEnrollState = { success: false, message: "" };

export default function BulkEnrollForm({
  students,
  courses,
}: {
  students: Student[];
  courses: Course[];
}) {
  const [rows, setRows] = useState<EnrollmentRow[]>([
    { id: 1, studentId: "", courseId: "", semester: "" },
  ]);
  const [rowErrors, setRowErrors] = useState<Record<number, string>>({});
  const [state, action, pending] = useActionState(bulkEnrollStudentsAction, initialState);

  function addRow() {
    setRows((prev) => [
      ...prev,
      { id: Date.now(), studentId: "", courseId: "", semester: "" },
    ]);
  }

  function removeRow(id: number) {
    setRows((prev) => prev.filter((r) => r.id !== id));
  }

  function updateRow(id: number, field: keyof Omit<EnrollmentRow, "id">, value: string) {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  }

  function handleSubmit(formData: FormData) {
    setRowErrors({});
    const errors: Record<number, string> = {};

    rows.forEach((row) => {
      if (!row.studentId) errors[row.id] = "Student is required.";
      else if (!row.courseId) errors[row.id] = "Course is required.";
      else if (!row.semester) errors[row.id] = "Semester is required.";
    });

    if (Object.keys(errors).length > 0) {
      setRowErrors(errors);
      return;
    }

    const enrollments = rows.map(({ studentId, courseId, semester }) => ({
      studentId,
      courseId,
      semester,
    }));

    formData.set("enrollmentsJson", JSON.stringify(enrollments));
    action(formData);
  }

  const selectClassName =
    "w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50";
  const inputClassName =
    "w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50";

  return (
    <form action={handleSubmit} className="flex flex-col gap-4">
      <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-700">
        <table className="w-full text-sm">
          <thead className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/50">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
                Student
              </th>
              <th className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
                Course
              </th>
              <th className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
                Semester
              </th>
              <th className="w-12 px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-700">
            {rows.map((row) => (
              <tr key={row.id}>
                <td className="px-4 py-3">
                  <select
                    value={row.studentId}
                    onChange={(e) => updateRow(row.id, "studentId", e.target.value)}
                    className={selectClassName}
                  >
                    <option value="" disabled>Select…</option>
                    {students.map((s) => (
                      <option key={s._id} value={s._id}>
                        {s.studentId} — {s.name}
                      </option>
                    ))}
                  </select>
                  {rowErrors[row.id] && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {rowErrors[row.id]}
                    </p>
                  )}
                </td>
                <td className="px-4 py-3">
                  <select
                    value={row.courseId}
                    onChange={(e) => updateRow(row.id, "courseId", e.target.value)}
                    className={selectClassName}
                  >
                    <option value="" disabled>Select…</option>
                    {courses.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.code} — {c.title}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3">
                  <input
                    type="text"
                    value={row.semester}
                    onChange={(e) => updateRow(row.id, "semester", e.target.value)}
                    placeholder="Fall 2025"
                    className={inputClassName}
                  />
                </td>
                <td className="px-4 py-3">
                  {rows.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeRow(row.id)}
                      className="text-zinc-400 hover:text-red-500 dark:hover:text-red-400"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        type="button"
        onClick={addRow}
        className="flex w-fit items-center gap-2 rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
      >
        <Plus size={15} />
        Add Row
      </button>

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
        disabled={pending || rows.length === 0}
        className="w-fit rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        {pending ? "Enrolling…" : `Enroll ${rows.length} Student${rows.length > 1 ? "s" : ""}`}
      </button>
    </form>
  );
}

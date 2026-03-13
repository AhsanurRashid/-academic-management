"use client";

import { useActionState, useEffect } from "react";
import {
  assignCourseToFacultyAction,
  type AssignCourseState,
} from "@/actions/faculty-action";
import { toast } from "@/store/toast-store";

type Course = {
  _id: string;
  title: string;
  code: string;
};

const initialState: AssignCourseState = { success: false, message: "" };

export default function AssignCourseForm({
  facultyId,
  courses,
}: {
  facultyId: string;
  courses: Course[];
}) {
  const [state, action, pending] = useActionState(
    assignCourseToFacultyAction,
    initialState
  );

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast.success(state.message);
      } else {
        toast.error(state.message);
      }
    }
  }, [state]);

  return (
    <form action={action} className="flex items-end gap-3">
      <input type="hidden" name="facultyId" value={facultyId} />

      <div className="flex flex-1 flex-col gap-1">
        <label
          htmlFor="courseId"
          className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
        >
          Select Course
        </label>
        <select
          id="courseId"
          name="courseId"
          defaultValue=""
          className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-900 outline-none focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
        >
          <option value="" disabled>
            Choose a course…
          </option>
          {courses.map((course) => (
            <option key={course._id} value={course._id}>
              {course.code} — {course.title}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        {pending ? "Assigning…" : "Assign Course"}
      </button>
    </form>
  );
}

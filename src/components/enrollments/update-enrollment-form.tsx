"use client";

import { useActionState, useEffect, useState } from "react";
import {
  updateEnrollmentAction,
  type UpdateEnrollmentState,
} from "@/actions/enrollment-action";
import { updateEnrollmentSchema } from "@/schemas/enrollment.schema";

const STATUS_OPTIONS = ["active", "inactive", "completed", "dropped"];

const initialState: UpdateEnrollmentState = { success: false, message: "" };

export default function UpdateEnrollmentForm({
  enrollmentId,
  defaultStatus,
  defaultSemester,
  onSuccess,
}: {
  enrollmentId: string;
  defaultStatus: string;
  defaultSemester: string;
  onSuccess?: () => void;
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, action, pending] = useActionState(updateEnrollmentAction, initialState);

  useEffect(() => {
    if (state.success) {
      onSuccess?.();
    }
  }, [state.success, onSuccess]);

  function handleSubmit(formData: FormData) {
    setErrors({});
    const raw = {
      status: formData.get("status"),
      semester: formData.get("semester"),
    };
    const result = updateEnrollmentSchema.safeParse(raw);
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
    "rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50";

  return (
    <form action={handleSubmit} className="flex flex-col gap-3">
      <input type="hidden" name="id" value={enrollmentId} />

      {/* Status */}
      <div className="flex flex-col gap-1">
        <label htmlFor={`status-${enrollmentId}`} className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
          Status
        </label>
        <select
          id={`status-${enrollmentId}`}
          name="status"
          defaultValue={defaultStatus}
          className={inputClassName}
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>
        {errors.status && (
          <p className="text-xs text-red-600 dark:text-red-400">{errors.status}</p>
        )}
      </div>

      {/* Semester */}
      <div className="flex flex-col gap-1">
        <label htmlFor={`semester-${enrollmentId}`} className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
          Semester
        </label>
        <input
          id={`semester-${enrollmentId}`}
          name="semester"
          type="text"
          defaultValue={defaultSemester}
          placeholder="Fall 2025"
          className={inputClassName}
        />
        {errors.semester && (
          <p className="text-xs text-red-600 dark:text-red-400">{errors.semester}</p>
        )}
      </div>

      {state.message && !state.success && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600 dark:bg-red-900/20 dark:text-red-400">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-zinc-900 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        {pending ? "Saving…" : "Save Changes"}
      </button>
    </form>
  );
}

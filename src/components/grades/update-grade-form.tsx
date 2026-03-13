"use client";

import { useActionState, useState } from "react";
import { updateGradeAction, type UpdateGradeState } from "@/actions/grade-action";
import { updateGradeSchema } from "@/schemas/grade.schema";

const GRADE_OPTIONS = ["A+", "A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D", "F"];

const initialState: UpdateGradeState = { success: false, message: "" };

export default function UpdateGradeForm({
  gradeId,
  defaultScore,
  defaultGrade,
}: {
  gradeId: string;
  defaultScore: number;
  defaultGrade: string;
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, action, pending] = useActionState(updateGradeAction, initialState);

  function handleSubmit(formData: FormData) {
    setErrors({});
    const raw = {
      score: formData.get("score"),
      grade: formData.get("grade") || undefined,
    };
    const result = updateGradeSchema.safeParse(raw);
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
    "w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50";

  return (
    <form action={handleSubmit} className="flex flex-col gap-3">
      <input type="hidden" name="id" value={gradeId} />

      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Score</label>
        <input
          name="score"
          type="number"
          min={0}
          max={100}
          step={0.1}
          defaultValue={defaultScore}
          className={inputClassName}
        />
        {errors.score && (
          <p className="text-xs text-red-600 dark:text-red-400">{errors.score}</p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
          Grade Letter
        </label>
        <select name="grade" defaultValue={defaultGrade} className={inputClassName}>
          <option value="">Auto</option>
          {GRADE_OPTIONS.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        {errors.grade && (
          <p className="text-xs text-red-600 dark:text-red-400">{errors.grade}</p>
        )}
      </div>

      {state.message && (
        <p
          className={`rounded px-3 py-1.5 text-xs ${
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
        className="rounded-lg bg-zinc-900 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        {pending ? "Saving…" : "Save Changes"}
      </button>
    </form>
  );
}

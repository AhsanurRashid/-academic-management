"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  createCourseAction,
  updateCourseAction,
  type CreateCourseState,
  type UpdateCourseState,
} from "@/actions/course-action";
import { createCourseSchema, editCourseSchema } from "@/schemas/course.schema";

type CourseData = {
  _id: string;
  title: string;
  code: string;
  credits: number;
  description: string;
  department: string;
  maxCapacity: number;
};

type CreateEditCourseFormProps =
  | { mode: "create"; course?: undefined }
  | { mode: "edit"; course: CourseData };

const initialCreateState: CreateCourseState = { success: false, message: "" };
const initialEditState: UpdateCourseState = { success: false, message: "" };

export default function CreateEditCourseForm(props: CreateEditCourseFormProps) {
  const { mode } = props;
  const course = mode === "edit" ? props.course : undefined;
  const router = useRouter();

  const [errors, setErrors] = useState<Record<string, string>>({});

  const [createState, createAction, createPending] = useActionState(
    createCourseAction,
    initialCreateState
  );
  const [editState, editAction, editPending] = useActionState(
    updateCourseAction,
    initialEditState
  );

  const state = mode === "create" ? createState : editState;
  const pending = mode === "create" ? createPending : editPending;

  useEffect(() => {
    if (state.success) {
      router.push("/dashboard/courses");
    }
  }, [state.success, router]);

  function handleSubmit(formData: FormData) {
    setErrors({});

    if (mode === "create") {
      const raw = {
        title: formData.get("title"),
        code: formData.get("code"),
        credits: formData.get("credits"),
        description: formData.get("description"),
        department: formData.get("department"),
        maxCapacity: formData.get("maxCapacity"),
      };
      const result = createCourseSchema.safeParse(raw);
      if (!result.success) {
        const fieldErrors: Record<string, string> = {};
        result.error.issues.forEach((issue) => {
          if (issue.path[0]) fieldErrors[issue.path[0] as string] = issue.message;
        });
        setErrors(fieldErrors);
        return;
      }
      createAction(formData);
    } else {
      const raw = {
        title: formData.get("title"),
        credits: formData.get("credits"),
        maxCapacity: formData.get("maxCapacity"),
      };
      const result = editCourseSchema.safeParse(raw);
      if (!result.success) {
        const fieldErrors: Record<string, string> = {};
        result.error.issues.forEach((issue) => {
          if (issue.path[0]) fieldErrors[issue.path[0] as string] = issue.message;
        });
        setErrors(fieldErrors);
        return;
      }
      editAction(formData);
    }
  }

  const inputClassName =
    "rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-900 outline-none focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50";

  return (
    <div className="w-full max-w-xl">
      <h1 className="mb-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        {mode === "create" ? "Create Course" : "Edit Course"}
      </h1>
      <p className="mb-6 text-sm text-zinc-500 dark:text-zinc-400">
        {mode === "create"
          ? "Fill in the details to add a new course."
          : "Update the course information below."}
      </p>

      <form action={handleSubmit} className="flex flex-col gap-4">
        {mode === "edit" && course && (
          <input type="hidden" name="id" value={course._id} />
        )}

        {/* Title */}
        <div className="flex flex-col gap-1">
          <label htmlFor="title" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            defaultValue={course?.title ?? ""}
            placeholder="Introduction to Algorithms"
            className={inputClassName}
          />
          {errors.title && <p className="text-xs text-red-600 dark:text-red-400">{errors.title}</p>}
        </div>

        {/* Code — create only */}
        {mode === "create" && (
          <div className="flex flex-col gap-1">
            <label htmlFor="code" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Course Code
            </label>
            <input
              id="code"
              name="code"
              type="text"
              placeholder="CS301"
              className={inputClassName}
            />
            {errors.code && <p className="text-xs text-red-600 dark:text-red-400">{errors.code}</p>}
          </div>
        )}

        {/* Credits */}
        <div className="flex flex-col gap-1">
          <label htmlFor="credits" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Credits
          </label>
          <input
            id="credits"
            name="credits"
            type="number"
            min={1}
            max={10}
            defaultValue={course?.credits ?? ""}
            placeholder="3"
            className={inputClassName}
          />
          {errors.credits && <p className="text-xs text-red-600 dark:text-red-400">{errors.credits}</p>}
        </div>

        {/* Description — create only */}
        {mode === "create" && (
          <div className="flex flex-col gap-1">
            <label htmlFor="description" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={3}
              placeholder="Fundamental algorithm design techniques."
              className={`${inputClassName} resize-none`}
            />
            {errors.description && <p className="text-xs text-red-600 dark:text-red-400">{errors.description}</p>}
          </div>
        )}

        {/* Department — create only */}
        {mode === "create" && (
          <div className="flex flex-col gap-1">
            <label htmlFor="department" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Department
            </label>
            <input
              id="department"
              name="department"
              type="text"
              placeholder="Computer Science"
              className={inputClassName}
            />
            {errors.department && <p className="text-xs text-red-600 dark:text-red-400">{errors.department}</p>}
          </div>
        )}

        {/* Max Capacity */}
        <div className="flex flex-col gap-1">
          <label htmlFor="maxCapacity" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Max Capacity
          </label>
          <input
            id="maxCapacity"
            name="maxCapacity"
            type="number"
            min={1}
            defaultValue={course?.maxCapacity ?? ""}
            placeholder="60"
            className={inputClassName}
          />
          {errors.maxCapacity && <p className="text-xs text-red-600 dark:text-red-400">{errors.maxCapacity}</p>}
        </div>

        {/* Server error */}
        {state.message && !state.success && (
          <p className="rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">
            {state.message}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="mt-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          {pending
            ? mode === "create" ? "Creating..." : "Updating..."
            : mode === "create" ? "Create Course" : "Update Course"}
        </button>
      </form>
    </div>
  );
}

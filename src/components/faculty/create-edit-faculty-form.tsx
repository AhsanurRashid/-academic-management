"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { MoveLeft } from "lucide-react";
import {
  createFacultyAction,
  updateFacultyAction,
  type CreateFacultyState,
  type UpdateFacultyState,
} from "@/actions/faculty-action";
import { createFacultySchema, editFacultySchema } from "@/schemas/faculty.schema";

type FacultyData = {
  _id: string;
  name: string;
  email: string;
  facultyId: string;
  department: string;
  designation: string;
  phone: string;
};

type CreateEditFacultyFormProps =
  | { mode: "create"; faculty?: undefined }
  | { mode: "edit"; faculty: FacultyData };

const initialCreateState: CreateFacultyState = { success: false, message: "" };
const initialEditState: UpdateFacultyState = { success: false, message: "" };

export default function CreateEditFacultyForm(props: CreateEditFacultyFormProps) {
  const { mode } = props;
  const faculty = mode === "edit" ? props.faculty : undefined;
  const router = useRouter();

  const [errors, setErrors] = useState<Record<string, string>>({});

  const [createState, createAction, createPending] = useActionState(
    createFacultyAction,
    initialCreateState
  );
  const [editState, editAction, editPending] = useActionState(
    updateFacultyAction,
    initialEditState
  );

  const state = mode === "create" ? createState : editState;
  const pending = mode === "create" ? createPending : editPending;

  useEffect(() => {
    if (state.success) {
      router.push("/dashboard/faculty");
    }
  }, [state.success, router]);

  function handleSubmit(formData: FormData) {
    setErrors({});

    if (mode === "create") {
      const raw = {
        name: formData.get("name"),
        email: formData.get("email"),
        facultyId: formData.get("facultyId"),
        department: formData.get("department"),
        designation: formData.get("designation"),
        phone: formData.get("phone"),
      };
      const result = createFacultySchema.safeParse(raw);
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
        designation: formData.get("designation"),
        phone: formData.get("phone"),
      };
      const result = editFacultySchema.safeParse(raw);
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
      <div className="flex items-center justify-between">
        <h1 className="mb-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          {mode === "create" ? "Create Faculty Member" : "Edit Faculty Member"}
        </h1>
        <Link href="/dashboard/faculty" className="text-sm text-zinc-500 dark:text-zinc-400">
          <MoveLeft className="inline-block mr-1" /> Back to Faculty
        </Link>
      </div>

      <p className="mb-6 text-sm text-zinc-500 dark:text-zinc-400">
        {mode === "create"
          ? "Fill in the details to add a new faculty member."
          : "Update the faculty member information below."}
      </p>

      <form action={handleSubmit} className="flex flex-col gap-4">
        {mode === "edit" && faculty && (
          <input type="hidden" name="id" value={faculty._id} />
        )}

        {/* Name — only for create */}
        {mode === "create" && (
          <div className="flex flex-col gap-1">
            <label htmlFor="name" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Dr. Jane Smith"
              className={inputClassName}
            />
            {errors.name && (
              <p className="text-xs text-red-600 dark:text-red-400">{errors.name}</p>
            )}
          </div>
        )}

        {/* Email — only for create */}
        {mode === "create" && (
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="jane.smith@example.com"
              className={inputClassName}
            />
            {errors.email && (
              <p className="text-xs text-red-600 dark:text-red-400">{errors.email}</p>
            )}
          </div>
        )}

        {/* Faculty ID — only for create */}
        {mode === "create" && (
          <div className="flex flex-col gap-1">
            <label htmlFor="facultyId" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Faculty ID
            </label>
            <input
              id="facultyId"
              name="facultyId"
              type="text"
              placeholder="FAC001"
              className={inputClassName}
            />
            {errors.facultyId && (
              <p className="text-xs text-red-600 dark:text-red-400">{errors.facultyId}</p>
            )}
          </div>
        )}

        {/* Department — only for create */}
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
            {errors.department && (
              <p className="text-xs text-red-600 dark:text-red-400">{errors.department}</p>
            )}
          </div>
        )}

        {/* Designation */}
        <div className="flex flex-col gap-1">
          <label htmlFor="designation" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Designation
          </label>
          <input
            id="designation"
            name="designation"
            type="text"
            defaultValue={faculty?.designation ?? ""}
            placeholder="Associate Professor"
            className={inputClassName}
          />
          {errors.designation && (
            <p className="text-xs text-red-600 dark:text-red-400">{errors.designation}</p>
          )}
        </div>

        {/* Phone */}
        <div className="flex flex-col gap-1">
          <label htmlFor="phone" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="text"
            defaultValue={faculty?.phone ?? ""}
            placeholder="+1234567890"
            className={inputClassName}
          />
          {errors.phone && (
            <p className="text-xs text-red-600 dark:text-red-400">{errors.phone}</p>
          )}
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
            ? mode === "create"
              ? "Creating..."
              : "Updating..."
            : mode === "create"
              ? "Create Faculty Member"
              : "Update Faculty Member"}
        </button>
      </form>
    </div>
  );
}

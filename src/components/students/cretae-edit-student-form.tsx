"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { MoveLeft } from "lucide-react";
import {
  createStudentAction,
  updateStudentAction,
  type CreateStudentState,
  type UpdateStudentState,
} from "@/actions/student-action";
import {
  createStudentSchema,
  editStudentSchema,
} from "@/schemas/student.schema";
import { useState } from "react";

type StudentData = {
  _id: string;
  name: string;
  email: string;
  studentId: string;
  year: number;
  department: string;
  phone: string;
};

type CreateEditStudentFormProps =
  | { mode: "create"; student?: undefined }
  | { mode: "edit"; student: StudentData };

const initialCreateState: CreateStudentState = { success: false, message: "" };
const initialEditState: UpdateStudentState = { success: false, message: "" };

export default function CreateEditStudentForm(
  props: CreateEditStudentFormProps
) {
  const { mode } = props;
  const student = mode === "edit" ? props.student : undefined;
  const router = useRouter();

  const [errors, setErrors] = useState<Record<string, string>>({});

  const [createState, createAction, createPending] = useActionState(
    createStudentAction,
    initialCreateState
  );
  const [editState, editAction, editPending] = useActionState(
    updateStudentAction,
    initialEditState
  );

  const state = mode === "create" ? createState : editState;
  const pending = mode === "create" ? createPending : editPending;

  useEffect(() => {
    if (state.success) {
      router.push("/dashboard/students");
    }
  }, [state.success, router]);

  function handleSubmit(formData: FormData) {
    setErrors({});

    if (mode === "create") {
      const raw = {
        name: formData.get("name"),
        email: formData.get("email"),
        studentId: formData.get("studentId"),
        year: formData.get("year"),
        department: formData.get("department"),
        phone: formData.get("phone"),
      };

      const result = createStudentSchema.safeParse(raw);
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
        name: formData.get("name"),
        year: formData.get("year"),
        phone: formData.get("phone"),
      };

      const result = editStudentSchema.safeParse(raw);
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
                {mode === "create" ? "Create Student" : "Edit Student"}
            </h1>
            <Link href="/dashboard/students" className="text-sm text-zinc-500 dark:text-zinc-400">
                <MoveLeft className="inline-block mr-1" /> Back to Students
            </Link>
        </div>
      
      <p className="mb-6 text-sm text-zinc-500 dark:text-zinc-400">
        {mode === "create"
          ? "Fill in the details to add a new student."
          : "Update the student information below."}
      </p>

      <form action={handleSubmit} className="flex flex-col gap-4">
        {mode === "edit" && student && (
          <input type="hidden" name="id" value={student._id} />
        )}

        {/* Name */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="name"
            className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            defaultValue={student?.name ?? ""}
            placeholder="Jane Doe"
            className={inputClassName}
          />
          {errors.name && (
            <p className="text-xs text-red-600 dark:text-red-400">
              {errors.name}
            </p>
          )}
        </div>

        {/* Email — only for create */}
        {mode === "create" && (
          <div className="flex flex-col gap-1">
            <label
              htmlFor="email"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="jane.doe@example.com"
              className={inputClassName}
            />
            {errors.email && (
              <p className="text-xs text-red-600 dark:text-red-400">
                {errors.email}
              </p>
            )}
          </div>
        )}

        {/* Student ID — only for create */}
        {mode === "create" && (
          <div className="flex flex-col gap-1">
            <label
              htmlFor="studentId"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Student ID
            </label>
            <input
              id="studentId"
              name="studentId"
              type="text"
              placeholder="STU001"
              className={inputClassName}
            />
            {errors.studentId && (
              <p className="text-xs text-red-600 dark:text-red-400">
                {errors.studentId}
              </p>
            )}
          </div>
        )}

        {/* Year */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="year"
            className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            Year
          </label>
          <input
            id="year"
            name="year"
            type="number"
            min={1}
            max={6}
            defaultValue={student?.year ?? ""}
            placeholder="2"
            className={inputClassName}
          />
          {errors.year && (
            <p className="text-xs text-red-600 dark:text-red-400">
              {errors.year}
            </p>
          )}
        </div>

        {/* Department — only for create */}
        {mode === "create" && (
          <div className="flex flex-col gap-1">
            <label
              htmlFor="department"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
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
              <p className="text-xs text-red-600 dark:text-red-400">
                {errors.department}
              </p>
            )}
          </div>
        )}

        {/* Phone */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="phone"
            className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="text"
            defaultValue={student?.phone ?? ""}
            placeholder="+1234567890"
            className={inputClassName}
          />
          {errors.phone && (
            <p className="text-xs text-red-600 dark:text-red-400">
              {errors.phone}
            </p>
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
              ? "Create Student"
              : "Update Student"}
        </button>
      </form>
    </div>
  );
}

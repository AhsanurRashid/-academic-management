import { notFound } from "next/navigation";
import Link from "next/link";
import { getStudentByIdAction } from "@/actions/student-action";
import { studentByIdResponseSchema, type Student } from "@/schemas/student.schema";
import { enrollmentSchema, type Enrollment } from "@/schemas/enrollment.schema";
import UnenrollButton from "@/components/enrollments/unenroll-button";
import UpdateEnrollmentForm from "@/components/enrollments/update-enrollment-form";
import { z } from "zod";

export default async function StudentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = await getStudentByIdAction(id);

  if (!result.success || !result.data) notFound();

  const parsed = studentByIdResponseSchema.safeParse(result.data);
  if (!parsed.success) notFound();

  const s: Student = parsed.data.data;

  const enrollments: Enrollment[] = z
    .array(enrollmentSchema)
    .catch([])
    .parse(s.enrollments);

  const fields: { label: string; value: string | number }[] = [
    { label: "Student ID", value: s.studentId },
    { label: "Name", value: s.name },
    { label: "Email", value: s.email },
    { label: "Department", value: s.department },
    { label: "Year", value: s.year },
    { label: "Phone", value: s.phone || "—" },
    { label: "Address", value: s.address || "—" },
    { label: "GPA", value: s.gpa },
    { label: "Status", value: s.isActive ? "Active" : "Inactive" },
    { label: "Joined", value: new Date(s.createdAt).toLocaleDateString() },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            {s.name}
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {s.studentId} &middot; {s.department}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href={`/dashboard/students/${id}/edit`}
            className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
          >
            Edit
          </Link>
          <Link
            href="/dashboard/students"
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Back
          </Link>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
        <dl className="divide-y divide-zinc-200 dark:divide-zinc-700">
          {fields.map(({ label, value }) => (
            <div
              key={label}
              className="grid grid-cols-3 px-6 py-4"
            >
              <dt className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                {label}
              </dt>
              <dd className="col-span-2 text-sm text-zinc-900 dark:text-zinc-50">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Enrollments */}
      <div className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
        <div className="border-b border-zinc-200 px-6 py-4 dark:border-zinc-700">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            Enrollments
          </h2>
        </div>

        {enrollments.length === 0 ? (
          <p className="px-6 py-4 text-sm text-zinc-500 dark:text-zinc-400">
            No enrollments found.
          </p>
        ) : (
          <ul className="divide-y divide-zinc-200 dark:divide-zinc-700">
            {enrollments.map((e) => {
              const courseName =
                typeof e.course === "object"
                  ? `${e.course.code} — ${e.course.title}`
                  : e.course;
              return (
                <li key={e._id} className="px-6 py-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                        {courseName}
                      </span>
                      <span className="text-xs text-zinc-500 dark:text-zinc-400">
                        {e.semester} &middot;{" "}
                        <span
                          className={`font-medium capitalize ${
                            e.status === "active"
                              ? "text-green-600 dark:text-green-400"
                              : e.status === "completed"
                                ? "text-blue-600 dark:text-blue-400"
                                : "text-zinc-500 dark:text-zinc-400"
                          }`}
                        >
                          {e.status}
                        </span>
                      </span>
                    </div>
                    <UnenrollButton enrollmentId={e._id} />
                  </div>
                  <details className="mt-3">
                    <summary className="cursor-pointer text-xs font-medium text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300">
                      Edit enrollment
                    </summary>
                    <div className="mt-3">
                      <UpdateEnrollmentForm
                        enrollmentId={e._id}
                        defaultStatus={e.status}
                        defaultSemester={e.semester}
                      />
                    </div>
                  </details>
                </li>
              );
            })}
          </ul>
        )}

        <div className="border-t border-zinc-200 px-6 py-4 dark:border-zinc-700">
          <Link
            href="/dashboard/enrollments"
            className="text-sm font-medium text-zinc-500 hover:underline dark:text-zinc-400"
          >
            + Enroll in a course
          </Link>
        </div>
      </div>
    </div>
  );
}

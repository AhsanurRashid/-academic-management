import { notFound } from "next/navigation";
import Link from "next/link";
import { getFacultyByIdAction } from "@/actions/faculty-action";
import { facultyByIdResponseSchema, type Faculty } from "@/schemas/faculty.schema";
import { getCoursesAction } from "@/actions/course-action";
import { coursesResponseSchema, type Course } from "@/schemas/course.schema";
import AssignCourseForm from "@/components/faculty/assign-course-form";

export default async function FacultyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [result, coursesResult] = await Promise.all([
    getFacultyByIdAction(id),
    getCoursesAction(1),
  ]);

  if (!result.success || !result.data) notFound();

  const parsed = facultyByIdResponseSchema.safeParse(result.data);
  if (!parsed.success) notFound();

  const f: Faculty = parsed.data.data;

  const coursesParsed = coursesResponseSchema.safeParse(coursesResult.data);
  const allCourses: Course[] = coursesParsed.success ? coursesParsed.data.data : [];

  const fields: { label: string; value: string | number }[] = [
    { label: "Faculty ID", value: f.facultyId },
    { label: "Name", value: f.name },
    { label: "Email", value: f.email },
    { label: "Department", value: f.department },
    { label: "Designation", value: f.designation },
    { label: "Phone", value: f.phone || "—" },
    { label: "Status", value: f.isActive ? "Active" : "Inactive" },
    { label: "Joined", value: new Date(f.createdAt).toLocaleDateString() },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            {f.name}
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {f.facultyId} &middot; {f.department}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href={`/dashboard/faculty/${id}/edit`}
            className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
          >
            Edit
          </Link>
          <Link
            href="/dashboard/faculty"
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Back
          </Link>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
        <dl className="divide-y divide-zinc-200 dark:divide-zinc-700">
          {fields.map(({ label, value }) => (
            <div key={label} className="grid grid-cols-3 px-6 py-4">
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

      {/* Assigned Courses */}
      <div className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
        <div className="border-b border-zinc-200 px-6 py-4 dark:border-zinc-700">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            Assigned Courses
          </h2>
        </div>

        {f.courses.length === 0 ? (
          <p className="px-6 py-4 text-sm text-zinc-500 dark:text-zinc-400">
            No courses assigned yet.
          </p>
        ) : (
          <ul className="divide-y divide-zinc-200 dark:divide-zinc-700">
            {(f.courses as { _id: string; code?: string; title?: string }[]).map((c) => (
              <li key={c._id} className="flex items-center justify-between px-6 py-4">
                <span className="text-sm text-zinc-900 dark:text-zinc-50">
                  {c.code && c.title ? `${c.code} — ${c.title}` : c._id}
                </span>
                <Link
                  href={`/dashboard/courses/${c._id}`}
                  className="text-sm font-medium text-zinc-500 hover:underline dark:text-zinc-400"
                >
                  View
                </Link>
              </li>
            ))}
          </ul>
        )}

        {allCourses.length > 0 && (
          <div className="border-t border-zinc-200 px-6 py-4 dark:border-zinc-700">
            <AssignCourseForm facultyId={id} courses={allCourses} />
          </div>
        )}
      </div>
    </div>
  );
}

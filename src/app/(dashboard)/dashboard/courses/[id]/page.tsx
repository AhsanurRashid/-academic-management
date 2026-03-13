import { notFound } from "next/navigation";
import Link from "next/link";
import { getCourseByIdAction } from "@/actions/course-action";
import { courseByIdResponseSchema, type Course } from "@/schemas/course.schema";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = await getCourseByIdAction(id);

  if (!result.success || !result.data) notFound();

  const parsed = courseByIdResponseSchema.safeParse(result.data);
  if (!parsed.success) notFound();

  const c: Course = parsed.data.data;

  const fields: { label: string; value: string | number }[] = [
    { label: "Course Code", value: c.code },
    { label: "Title", value: c.title },
    { label: "Department", value: c.department },
    ...(c.semester ? [{ label: "Semester", value: c.semester }] : []),
    { label: "Credits", value: c.credits },
    { label: "Max Capacity", value: c.maxCapacity },
    { label: "Enrolled", value: c.enrollmentCount ?? 0 },
    { label: "Status", value: c.isActive ? "Active" : "Inactive" },
    { label: "Description", value: c.description },
    { label: "Created", value: new Date(c.createdAt).toLocaleDateString() },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            {c.title}
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {c.code} &middot; {c.department}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href={`/dashboard/courses/${id}/edit`}
            className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
          >
            Edit
          </Link>
          <Link
            href="/dashboard/courses"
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
    </div>
  );
}

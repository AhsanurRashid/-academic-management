import Link from "next/link";
import { getCoursesAction } from "@/actions/course-action";
import { coursesResponseSchema, type Course } from "@/schemas/course.schema";
import Pagination from "@/components/pagination";
import DeleteCourseButton from "@/components/courses/delete-course-button";

export default async function CoursesTable({ page = 1 }: { page?: number }) {
  const result = await getCoursesAction(page);

  if (!result.success || !result.data) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
        <p className="text-sm text-red-600 dark:text-red-400">
          {result.message || "Failed to load courses."}
        </p>
      </div>
    );
  }

  const parsed = coursesResponseSchema.safeParse(result.data);

  if (!parsed.success) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
        <p className="text-sm text-red-600 dark:text-red-400">
          Invalid response format.
        </p>
      </div>
    );
  }

  const courses: Course[] = parsed.data.data;
  const currentPage = parsed.data.page;
  const totalPages = parsed.data.pages;

  if (courses.length === 0) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          No courses found.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/50">
            <tr>
              {["Code", "Title", "Department", "Credits", "Max Capacity", "Actions"].map(
                (h) => (
                  <th key={h} className="px-6 py-3 font-medium text-zinc-500 dark:text-zinc-400">
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-700">
            {courses.map((course) => (
              <tr
                key={course._id}
                className="transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
              >
                <td className="whitespace-nowrap px-6 py-4 font-medium text-zinc-900 dark:text-zinc-50">
                  {course.code}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-zinc-700 dark:text-zinc-300">
                  {course.title}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-zinc-700 dark:text-zinc-300">
                  {course.department}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-zinc-700 dark:text-zinc-300">
                  {course.credits}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-zinc-700 dark:text-zinc-300">
                  {course.maxCapacity}
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <div className="flex items-center gap-4">
                    <Link
                      href={`/dashboard/courses/${course._id}`}
                      className="text-sm font-medium text-zinc-900 hover:underline dark:text-zinc-50"
                    >
                      View
                    </Link>
                    <Link
                      href={`/dashboard/courses/${course._id}/edit`}
                      className="text-sm font-medium text-zinc-500 hover:underline dark:text-zinc-400"
                    >
                      Edit
                    </Link>
                    <DeleteCourseButton id={course._id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="border-t border-zinc-200 px-6 py-4 dark:border-zinc-700">
        <Pagination currentPage={currentPage} totalPages={totalPages} />
      </div>
    </div>
  );
}

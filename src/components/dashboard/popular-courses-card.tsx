import type { PopularCourse } from "@/schemas/report.schema";

function getEnrollmentBarWidth(count: number, max: number) {
  if (max === 0) return "0%";
  return `${Math.round((count / max) * 100)}%`;
}

export default function PopularCoursesCard({ courses }: { courses: PopularCourse[] }) {
  if (courses.length === 0) {
    return (
      <p className="py-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
        No course data available.
      </p>
    );
  }

  const max = Math.max(...courses.map((c) => c.enrollmentCount), 1);

  return (
    <div className="flex flex-col gap-4">
      {courses.map((course, i) => (
        <div key={course._id} className="flex items-center gap-4">
          <span className="w-5 shrink-0 text-center text-sm font-semibold text-zinc-400 dark:text-zinc-500">
            {i + 1}
          </span>
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="block truncate text-sm font-medium text-zinc-900 dark:text-zinc-50">
                  {course.title}
                </span>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  {course.code}{course.department ? ` · ${course.department}` : ""}
                </span>
              </div>
              <span className="shrink-0 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                {course.enrollmentCount}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-700">
              <div
                className="h-1.5 rounded-full bg-indigo-500 transition-all"
                style={{ width: getEnrollmentBarWidth(course.enrollmentCount, max) }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

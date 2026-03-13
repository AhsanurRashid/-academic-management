import { Suspense } from "react";
import Link from "next/link";
import GradesTable from "@/components/grades/grades-table";
import GradesTableSkeleton from "@/components/grades/grades-table-skeleton";
import { getStudentsAction } from "@/actions/student-action";
import { getCoursesAction } from "@/actions/course-action";
import { getFacultyAction } from "@/actions/faculty-action";
import { studentsResponseSchema } from "@/schemas/student.schema";
import { coursesResponseSchema } from "@/schemas/course.schema";
import { facultiesResponseSchema } from "@/schemas/faculty.schema";
import AddGradeForm from "@/components/grades/add-grade-form";

async function AddGradeSection() {
  const [studentsResult, coursesResult, facultyResult] = await Promise.all([
    getStudentsAction(1),
    getCoursesAction(1),
    getFacultyAction(1),
  ]);

  const students = studentsResponseSchema.safeParse(studentsResult.data).success
    ? studentsResponseSchema.parse(studentsResult.data).data.map((s) => ({
        _id: s._id,
        name: s.name,
        studentId: s.studentId,
      }))
    : [];

  const courses = coursesResponseSchema.safeParse(coursesResult.data).success
    ? coursesResponseSchema.parse(coursesResult.data).data.map((c) => ({
        _id: c._id,
        title: c.title,
        code: c.code,
      }))
    : [];

  const faculty = facultiesResponseSchema.safeParse(facultyResult.data).success
    ? facultiesResponseSchema.parse(facultyResult.data).data.map((f) => ({
        _id: f._id,
        name: f.name,
        facultyId: f.facultyId,
      }))
    : [];

  return <AddGradeForm students={students} courses={courses} faculty={faculty} />;
}

export default async function GradesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const currentPage = Number(page) || 1;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            Grades
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            View and manage student grades across all courses.
          </p>
        </div>
        <Link
          href="/dashboard/grades/bulk"
          className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
        >
          Bulk Update
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Grades table — takes 2/3 width on large screens */}
        <div className="lg:col-span-2">
          <Suspense key={currentPage} fallback={<GradesTableSkeleton />}>
            <GradesTable page={currentPage} />
          </Suspense>
        </div>

        {/* Add grade form — takes 1/3 width on large screens */}
        <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
          <h2 className="mb-1 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            Add Grade
          </h2>
          <p className="mb-6 text-sm text-zinc-500 dark:text-zinc-400">
            Record a grade for a student in a course.
          </p>
          <Suspense
            fallback={
              <div className="flex flex-col gap-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="h-10 animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-700" />
                ))}
              </div>
            }
          >
            <AddGradeSection />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

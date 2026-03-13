import Link from "next/link";
import { getStudentsAction } from "@/actions/student-action";
import { getCoursesAction } from "@/actions/course-action";
import { getFacultyAction } from "@/actions/faculty-action";
import { studentsResponseSchema } from "@/schemas/student.schema";
import { coursesResponseSchema } from "@/schemas/course.schema";
import { facultiesResponseSchema } from "@/schemas/faculty.schema";
import BulkGradesForm from "@/components/grades/bulk-grades-form";

export default async function BulkGradesPage() {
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

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            Bulk Grade Update
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Submit multiple grade records in a single operation.
          </p>
        </div>
        <Link
          href="/dashboard/grades"
          className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
        >
          ← Back to Grades
        </Link>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
        <BulkGradesForm students={students} courses={courses} faculty={faculty} />
      </div>
    </div>
  );
}

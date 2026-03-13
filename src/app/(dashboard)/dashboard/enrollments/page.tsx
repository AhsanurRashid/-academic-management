import { Suspense } from "react";
import Link from "next/link";
import { getStudentsAction } from "@/actions/student-action";
import { getCoursesAction } from "@/actions/course-action";
import { studentsResponseSchema } from "@/schemas/student.schema";
import { coursesResponseSchema } from "@/schemas/course.schema";
import EnrollStudentForm from "@/components/enrollments/enroll-student-form";

async function EnrollSection() {
  const [studentsResult, coursesResult] = await Promise.all([
    getStudentsAction(1),
    getCoursesAction(1),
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

  return <EnrollStudentForm students={students} courses={courses} />;
}

export default function EnrollmentsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            Enrollments
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Enroll students into courses for a semester.
          </p>
        </div>
        <Link
          href="/dashboard/enrollments/bulk"
          className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
        >
          Bulk Enroll
        </Link>
      </div>

      <div className="mx-auto w-full max-w-xl rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
        <h2 className="mb-1 text-base font-semibold text-zinc-900 dark:text-zinc-50">
          Enroll a Student
        </h2>
        <p className="mb-6 text-sm text-zinc-500 dark:text-zinc-400">
          Select a student, course, and semester to create a single enrollment.
        </p>
        <Suspense
          fallback={
            <div className="flex flex-col gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-10 animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-700" />
              ))}
            </div>
          }
        >
          <EnrollSection />
        </Suspense>
      </div>
    </div>
  );
}

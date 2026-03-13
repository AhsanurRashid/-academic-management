import { Suspense } from "react";
import Link from "next/link";
import StudentsTable from "@/components/students/students-table";
import StudentsTableSkeleton from "@/components/students/students-table-skeleton";

export default async function StudentsPage({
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
            Students
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Manage all students enrolled in the system.
          </p>
        </div>
        <Link
          href="/dashboard/students/create"
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-50 dark:text-zinc-900"
        >
          Add Student
        </Link>
      </div>

      <Suspense key={currentPage} fallback={<StudentsTableSkeleton />}>
        <StudentsTable page={currentPage} />
      </Suspense>
    </div>
  );
}

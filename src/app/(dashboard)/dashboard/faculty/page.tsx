import { Suspense } from "react";
import Link from "next/link";
import FacultyTable from "@/components/faculty/faculty-table";
import FacultyTableSkeleton from "@/components/faculty/faculty-table-skeleton";

export default async function FacultyPage({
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
            Faculty
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Manage all faculty members in the system.
          </p>
        </div>
        <Link
          href="/dashboard/faculty/create"
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-50 dark:text-zinc-900"
        >
          Add Faculty
        </Link>
      </div>

      <Suspense key={currentPage} fallback={<FacultyTableSkeleton />}>
        <FacultyTable page={currentPage} />
      </Suspense>
    </div>
  );
}

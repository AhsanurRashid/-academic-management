export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          Reports
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Analytics, trends, and data exports.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
          <h2 className="mb-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            Enrollments Over Time
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Chart will appear here.
          </p>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
          <h2 className="mb-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            Top Students Per Course
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Data will appear here.
          </p>
        </div>
      </div>

      <div className="flex gap-3">
        <button className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
          Export Students CSV
        </button>
        <button className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
          Export Grades CSV
        </button>
      </div>
    </div>
  );
}

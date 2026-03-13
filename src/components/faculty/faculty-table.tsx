import Link from "next/link";
import { getFacultyAction } from "@/actions/faculty-action";
import { facultiesResponseSchema, type Faculty } from "@/schemas/faculty.schema";
import Pagination from "@/components/pagination";
import DeleteFacultyButton from "@/components/faculty/delete-faculty-button";

export default async function FacultyTable({ page = 1 }: { page?: number }) {
  const result = await getFacultyAction(page);

  if (!result.success || !result.data) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
        <p className="text-sm text-red-600 dark:text-red-400">
          {result.message || "Failed to load faculty."}
        </p>
      </div>
    );
  }

  const parsed = facultiesResponseSchema.safeParse(result.data);

  if (!parsed.success) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
        <p className="text-sm text-red-600 dark:text-red-400">
          Invalid response format.
        </p>
      </div>
    );
  }

  const faculty: Faculty[] = parsed.data.data;
  const currentPage = parsed.data.page;
  const totalPages = parsed.data.pages;

  if (faculty.length === 0) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          No faculty members found.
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
              {["Faculty ID", "Name", "Email", "Department", "Designation", "Actions"].map(
                (h) => (
                  <th key={h} className="px-6 py-3 font-medium text-zinc-500 dark:text-zinc-400">
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-700">
            {faculty.map((member) => (
              <tr
                key={member._id}
                className="transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
              >
                <td className="whitespace-nowrap px-6 py-4 font-medium text-zinc-900 dark:text-zinc-50">
                  {member.facultyId}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-zinc-700 dark:text-zinc-300">
                  {member.name}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-zinc-700 dark:text-zinc-300">
                  {member.email}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-zinc-700 dark:text-zinc-300">
                  {member.department}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-zinc-700 dark:text-zinc-300">
                  {member.designation}
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <div className="flex items-center gap-4">
                    <Link
                      href={`/dashboard/faculty/${member._id}`}
                      className="text-sm font-medium text-zinc-900 hover:underline dark:text-zinc-50"
                    >
                      View
                    </Link>
                    <Link
                      href={`/dashboard/faculty/${member._id}/edit`}
                      className="text-sm font-medium text-zinc-500 hover:underline dark:text-zinc-400"
                    >
                      Edit
                    </Link>
                    <DeleteFacultyButton id={member._id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="border-t border-zinc-200 px-6 py-4 dark:border-zinc-700">
          <Pagination currentPage={currentPage} totalPages={totalPages} />
        </div>
      )}
    </div>
  );
}

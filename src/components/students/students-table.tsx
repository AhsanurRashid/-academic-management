import Link from "next/link";
import { getStudentsAction } from "@/actions/student-action";
import { studentsResponseSchema, type Student } from "@/schemas/student.schema";
import Pagination from "@/components/pagination";
import DeleteStudentButton from "@/components/students/delete-student-button";

export default async function StudentsTable({ page = 1 }: { page?: number }) {
  const result = await getStudentsAction(page);

  if (!result.success || !result.data) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
        <p className="text-sm text-red-600 dark:text-red-400">
          {result.message || "Failed to load students."}
        </p>
      </div>
    );
  }

  const parsed = studentsResponseSchema.safeParse(result.data);

  if (!parsed.success) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
        <p className="text-sm text-red-600 dark:text-red-400">
          Invalid response format.
        </p>
      </div>
    );
  }

  const students: Student[] = parsed.data.data;
  const currentPage = parsed.data.page;
  const totalPages = parsed.data.pages;

  if (students.length === 0) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          No students found.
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
              <th className="px-6 py-3 font-medium text-zinc-500 dark:text-zinc-400">
                Student ID
              </th>
              <th className="px-6 py-3 font-medium text-zinc-500 dark:text-zinc-400">
                Name
              </th>
              <th className="px-6 py-3 font-medium text-zinc-500 dark:text-zinc-400">
                Email
              </th>
              <th className="px-6 py-3 font-medium text-zinc-500 dark:text-zinc-400">
                Department
              </th>
              <th className="px-6 py-3 font-medium text-zinc-500 dark:text-zinc-400">
                Year
              </th>
              <th className="px-6 py-3 font-medium text-zinc-500 dark:text-zinc-400">
                Phone
              </th>
              <th className="px-6 py-3 font-medium text-zinc-500 dark:text-zinc-400">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-700">
            {students.map((student) => (
              <tr
                key={student._id}
                className="transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
              >
                <td className="whitespace-nowrap px-6 py-4 font-medium text-zinc-900 dark:text-zinc-50">
                  {student.studentId}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-zinc-700 dark:text-zinc-300">
                  {student.name}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-zinc-700 dark:text-zinc-300">
                  {student.email}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-zinc-700 dark:text-zinc-300">
                  {student.department}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-zinc-700 dark:text-zinc-300">
                  {student.year}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-zinc-700 dark:text-zinc-300">
                  {student.phone}
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <div className="flex items-center gap-4">
                    <Link
                      href={`/dashboard/students/${student._id}`}
                      className="text-sm font-medium text-zinc-900 hover:underline dark:text-zinc-50"
                    >
                      View
                    </Link>
                    <Link
                      href={`/dashboard/students/${student._id}/edit`}
                      className="text-sm font-medium text-zinc-500 hover:underline dark:text-zinc-400"
                    >
                      Edit
                    </Link>
                    <DeleteStudentButton id={student._id} />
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

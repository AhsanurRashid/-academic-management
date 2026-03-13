import { getGradesAction } from "@/actions/grade-action";
import { gradesResponseSchema, type Grade } from "@/schemas/grade.schema";
import Pagination from "@/components/pagination";
import DeleteGradeButton from "@/components/grades/delete-grade-button";
import UpdateGradeForm from "@/components/grades/update-grade-form";

function getLabel(field: Grade["student"] | Grade["course"] | Grade["faculty"]) {
  if (typeof field === "string") return field;
  if ("studentId" in field) return `${field.studentId} — ${field.name}`;
  if ("code" in field) return `${field.code} — ${field.title}`;
  if ("facultyId" in field) return `${field.facultyId} — ${field.name}`;
  return "—";
}

export default async function GradesTable({ page = 1 }: { page?: number }) {
  const result = await getGradesAction(page);

  if (!result.success || !result.data) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
        <p className="text-sm text-red-600 dark:text-red-400">
          {result.message || "Failed to load grades."}
        </p>
      </div>
    );
  }

  const parsed = gradesResponseSchema.safeParse(result.data);

  if (!parsed.success) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
        <p className="text-sm text-red-600 dark:text-red-400">
          Invalid response format.
        </p>
      </div>
    );
  }

  const grades: Grade[] = parsed.data.data;
  const currentPage = parsed.data.page;
  const totalPages = parsed.data.pages;

  if (grades.length === 0) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">No grades found.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/50">
            <tr>
              {["Student", "Course", "Faculty", "Score", "Grade", "Semester", "Actions"].map(
                (h) => (
                  <th key={h} className="px-6 py-3 font-medium text-zinc-500 dark:text-zinc-400">
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-700">
            {grades.map((g) => (
              <tr key={g._id} className="transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                <td className="whitespace-nowrap px-6 py-4 text-zinc-700 dark:text-zinc-300">
                  {getLabel(g.student)}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-zinc-700 dark:text-zinc-300">
                  {getLabel(g.course)}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-zinc-700 dark:text-zinc-300">
                  {getLabel(g.faculty)}
                </td>
                <td className="whitespace-nowrap px-6 py-4 font-medium text-zinc-900 dark:text-zinc-50">
                  {g.score}
                </td>
                <td className="whitespace-nowrap px-6 py-4 font-medium text-zinc-900 dark:text-zinc-50">
                  {g.grade ?? "—"}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-zinc-700 dark:text-zinc-300">
                  {g.semester}
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <div className="flex items-center gap-4">
                    <details className="relative">
                      <summary className="cursor-pointer text-sm font-medium text-zinc-500 hover:underline dark:text-zinc-400 list-none">
                        Edit
                      </summary>
                      <div className="absolute right-0 z-10 mt-2 w-56 rounded-xl border border-zinc-200 bg-white p-4 shadow-lg dark:border-zinc-700 dark:bg-zinc-800">
                        <UpdateGradeForm
                          gradeId={g._id}
                          defaultScore={g.score}
                          defaultGrade={g.grade ?? ""}
                        />
                      </div>
                    </details>
                    <DeleteGradeButton id={g._id} />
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

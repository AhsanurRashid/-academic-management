import type { TopStudent } from "@/schemas/report.schema";

function getRankBadge(rank: number) {
  if (rank === 1) return "🥇";
  if (rank === 2) return "🥈";
  if (rank === 3) return "🥉";
  return `#${rank}`;
}

function getScoreBadgeClass(score: number) {
  if (score >= 90) return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400";
  if (score >= 75) return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400";
  if (score >= 60) return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400";
  return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";
}

export default function TopStudentsLeaderboard({ students }: { students: TopStudent[] }) {
  if (students.length === 0) {
    return (
      <p className="py-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
        No student data available.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-zinc-200 dark:border-zinc-700">
            {["Rank", "Student", "Department", "Avg Score", "GPA"].map((h) => (
              <th
                key={h}
                className="pb-3 pr-4 font-medium text-zinc-500 dark:text-zinc-400"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {students.map((s, i) => {
            const score = s.averageScore || s.gpa * 25; // fallback calc
            return (
              <tr key={s._id} className="transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                <td className="py-3 pr-4 text-lg font-semibold">{getRankBadge(i + 1)}</td>
                <td className="py-3 pr-4">
                  <p className="font-medium text-zinc-900 dark:text-zinc-50">{s.name}</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">{s.studentId}</p>
                </td>
                <td className="py-3 pr-4 text-zinc-600 dark:text-zinc-400">{s.department || "—"}</td>
                <td className="py-3 pr-4">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${getScoreBadgeClass(score)}`}>
                    {s.averageScore > 0 ? s.averageScore.toFixed(1) : "—"}
                  </span>
                </td>
                <td className="py-3 font-semibold text-zinc-900 dark:text-zinc-50">
                  {s.gpa > 0 ? s.gpa.toFixed(2) : "—"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

import { Suspense } from "react";
import { Users, BookOpen, GraduationCap, ClipboardList } from "lucide-react";
import { getDashboardStatsAction } from "@/actions/report-action";
import { getTopStudentsAction } from "@/actions/student-action";
import { getPopularCoursesAction } from "@/actions/course-action";
import {
  dashboardStatsResponseSchema,
  topStudentsResponseSchema,
  popularCoursesResponseSchema,
  type DashboardStats,
  type TopStudent,
  type PopularCourse,
} from "@/schemas/report.schema";
import TopStudentsLeaderboard from "@/components/dashboard/top-students-leaderboard";
import PopularCoursesCard from "@/components/dashboard/popular-courses-card";
import EnrollmentBarChart from "@/components/dashboard/enrollment-bar-chart";

const STAT_ICONS = {
  students: Users,
  courses: BookOpen,
  faculty: GraduationCap,
  enrollments: ClipboardList,
};

const STAT_LABELS: Record<keyof DashboardStats, string> = {
  students: "Total Students",
  courses: "Total Courses",
  faculty: "Total Faculty",
  enrollments: "Total Enrollments",
};

async function StatCards() {
  const result = await getDashboardStatsAction();
  const parsed = dashboardStatsResponseSchema.safeParse(result.data);
  const stats = parsed.success
    ? parsed.data.data
    : { students: 0, courses: 0, faculty: 0, enrollments: 0 };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {(Object.keys(STAT_LABELS) as (keyof DashboardStats)[]).map((key) => {
        const Icon = STAT_ICONS[key];
        return (
          <div
            key={key}
            className="flex items-center gap-4 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-700 dark:bg-zinc-800"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-900/20">
              <Icon className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">{STAT_LABELS[key]}</p>
              <p className="mt-0.5 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
                {stats[key].toLocaleString()}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

async function LeaderboardSection() {
  const result = await getTopStudentsAction();
  const parsed = topStudentsResponseSchema.safeParse(result.data);
  const students: TopStudent[] = parsed.success ? parsed.data.data : [];
  return <TopStudentsLeaderboard students={students} />;
}

async function PopularCoursesSection() {
  const result = await getPopularCoursesAction();
  const parsed = popularCoursesResponseSchema.safeParse(result.data);
  const courses: PopularCourse[] = parsed.success ? parsed.data.data : [];
  return <PopularCoursesCard courses={courses} />;
}

async function EnrollmentChartSection() {
  const result = await getPopularCoursesAction();
  const parsed = popularCoursesResponseSchema.safeParse(result.data);
  const courses: PopularCourse[] = parsed.success ? parsed.data.data : [];
  return <EnrollmentBarChart courses={courses} />;
}

function CardSkeleton({ rows = 4, compact = false }: { rows?: number; compact?: boolean }) {
  return (
    <div className="flex flex-col gap-3 p-1">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className={`animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-700 ${compact ? "h-6" : "h-10"}`}
        />
      ))}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Welcome back! Here&apos;s an overview of your academic data.
        </p>
      </div>

      {/* Stat cards */}
      <Suspense
        fallback={
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-24 animate-pulse rounded-xl border border-zinc-200 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800"
              />
            ))}
          </div>
        }
      >
        <StatCards />
      </Suspense>

      {/* Charts row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Bar chart: enrollments per course */}
        <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
          <h2 className="mb-1 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            Course Enrollments
          </h2>
          <p className="mb-4 text-sm text-zinc-500 dark:text-zinc-400">
            Top courses ranked by number of enrolled students.
          </p>
          <Suspense fallback={<div className="h-64 animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-700" />}>
            <EnrollmentChartSection />
          </Suspense>
        </div>

        {/* Popular courses list */}
        <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
          <h2 className="mb-1 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            Most Popular Courses
          </h2>
          <p className="mb-4 text-sm text-zinc-500 dark:text-zinc-400">
            Courses sorted by total enrollment count.
          </p>
          <Suspense fallback={<CardSkeleton rows={5} compact />}>
            <PopularCoursesSection />
          </Suspense>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
        <h2 className="mb-1 text-base font-semibold text-zinc-900 dark:text-zinc-50">
          Top Students Leaderboard
        </h2>
        <p className="mb-4 text-sm text-zinc-500 dark:text-zinc-400">
          Students ranked by highest GPA and average score.
        </p>
        <Suspense fallback={<CardSkeleton rows={5} />}>
          <LeaderboardSection />
        </Suspense>
      </div>
    </div>
  );
}

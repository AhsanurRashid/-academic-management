"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  GraduationCap,
  BookOpen,
  UsersRound,
  ClipboardList,
  BarChart3,
  UserCircle,
  LogOut,
  BookMarked,
} from "lucide-react";
import { useSidebarStore } from "@/store/sidebar-store";
import { logoutAction } from "@/actions/logout-action";
import { LucideIcon } from "lucide-react";

const navItems: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Students", href: "/dashboard/students", icon: GraduationCap },
  { label: "Courses", href: "/dashboard/courses", icon: BookOpen },
  { label: "Faculty", href: "/dashboard/faculty", icon: UsersRound },
  { label: "Enrollments", href: "/dashboard/enrollments", icon: BookMarked },
  { label: "Grades", href: "/dashboard/grades", icon: ClipboardList },
  { label: "Reports", href: "/dashboard/reports", icon: BarChart3 },
  { label: "Profile", href: "/dashboard/profile", icon: UserCircle },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { isOpen } = useSidebarStore();

  return (
    <aside
      className={`flex h-screen flex-col overflow-hidden border-r border-zinc-200 bg-white transition-[width] duration-300 ease-in-out dark:border-zinc-800 dark:bg-zinc-900 ${
        isOpen ? "w-64" : "w-0"
      }`}
    >
      <div className="flex w-64 flex-col px-4 py-6 h-full">
        <span className="mb-8 px-2 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Academia
        </span>

        <nav className="flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50"
                    : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
                }`}
              >
                <item.icon size={17} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto w-full">
          <form action={logoutAction}>
            <button
              type="submit"
              className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
            >
              <LogOut size={17} />
              Sign out
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
}

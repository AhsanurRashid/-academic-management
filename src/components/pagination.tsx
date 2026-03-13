"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
};

export default function Pagination({ currentPage, totalPages }: PaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (totalPages <= 1) return null;

  function createPageURL(page: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page.toString());
    return `${pathname}?${params.toString()}`;
  }

  const pages: (number | "...")[] = [];

  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (currentPage > 3) pages.push("...");
    for (
      let i = Math.max(2, currentPage - 1);
      i <= Math.min(totalPages - 1, currentPage + 1);
      i++
    ) {
      pages.push(i);
    }
    if (currentPage < totalPages - 2) pages.push("...");
    pages.push(totalPages);
  }

  const baseBtn =
    "flex h-9 min-w-9 items-center justify-center rounded-lg px-3 text-sm font-medium transition-colors";
  const activeBtn =
    "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900";
  const inactiveBtn =
    "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800";
  const disabledBtn =
    "pointer-events-none text-zinc-300 dark:text-zinc-600";

  return (
    <nav className="flex items-center justify-center gap-1">
      <Link
        href={createPageURL(currentPage - 1)}
        className={`${baseBtn} ${currentPage <= 1 ? disabledBtn : inactiveBtn}`}
        aria-disabled={currentPage <= 1}
        tabIndex={currentPage <= 1 ? -1 : undefined}
      >
        Previous
      </Link>

      {pages.map((page, i) =>
        page === "..." ? (
          <span
            key={`ellipsis-${i}`}
            className="flex h-9 min-w-9 items-center justify-center text-sm text-zinc-400"
          >
            ...
          </span>
        ) : (
          <Link
            key={page}
            href={createPageURL(page)}
            className={`${baseBtn} ${page === currentPage ? activeBtn : inactiveBtn}`}
          >
            {page}
          </Link>
        )
      )}

      <Link
        href={createPageURL(currentPage + 1)}
        className={`${baseBtn} ${currentPage >= totalPages ? disabledBtn : inactiveBtn}`}
        aria-disabled={currentPage >= totalPages}
        tabIndex={currentPage >= totalPages ? -1 : undefined}
      >
        Next
      </Link>
    </nav>
  );
}

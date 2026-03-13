"use client";

import { useTransition } from "react";
import { unenrollStudentAction } from "@/actions/enrollment-action";
import { toast } from "@/store/toast-store";

export default function UnenrollButton({ enrollmentId }: { enrollmentId: string }) {
  const [isPending, startTransition] = useTransition();

  function handleUnenroll() {
    if (!confirm("Are you sure you want to unenroll this student?")) return;
    startTransition(async () => {
      const result = await unenrollStudentAction(enrollmentId);
      if (result.success) {
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    });
  }

  return (
    <button
      onClick={handleUnenroll}
      disabled={isPending}
      className="text-sm font-medium text-red-500 hover:underline disabled:opacity-50 dark:text-red-400"
    >
      {isPending ? "Removing…" : "Unenroll"}
    </button>
  );
}

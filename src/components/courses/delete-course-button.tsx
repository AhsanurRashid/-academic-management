"use client";

import { useTransition } from "react";
import { deleteCourseAction } from "@/actions/course-action";
import { toast } from "@/store/toast-store";

export default function DeleteCourseButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (!confirm("Are you sure you want to delete this course?")) return;
    startTransition(async () => {
      const result = await deleteCourseAction(id);
      if (result.success) {
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    });
  }

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="text-sm font-medium text-red-500 hover:underline disabled:opacity-50 dark:text-red-400"
    >
      {isPending ? "Deleting..." : "Delete"}
    </button>
  );
}

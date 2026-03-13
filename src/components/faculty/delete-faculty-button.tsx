"use client";

import { useTransition } from "react";
import { deleteFacultyAction } from "@/actions/faculty-action";
import { toast } from "@/store/toast-store";

export default function DeleteFacultyButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (!confirm("Are you sure you want to delete this faculty member?")) return;
    startTransition(async () => {
      const result = await deleteFacultyAction(id);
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

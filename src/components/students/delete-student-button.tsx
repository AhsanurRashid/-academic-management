"use client";

import { useTransition } from "react";
import { deleteStudentAction } from "@/actions/student-action";
import { toast } from "@/store/toast-store";

export default function DeleteStudentButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (!confirm("Are you sure you want to delete this student?")) return;
    startTransition(async () => {
      const result = await deleteStudentAction(id);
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

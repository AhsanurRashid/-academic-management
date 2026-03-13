import { notFound } from "next/navigation";
import { getStudentByIdAction } from "@/actions/student-action";
import { studentByIdResponseSchema } from "@/schemas/student.schema";
import CreateEditStudentForm from "@/components/students/cretae-edit-student-form";

export default async function EditStudentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = await getStudentByIdAction(id);

  if (!result.success || !result.data) {
    notFound();
  }

  const parsed = studentByIdResponseSchema.safeParse(result.data);

  if (!parsed.success) {
    notFound();
  }

  const student = parsed.data.data;

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <CreateEditStudentForm mode="edit" student={student} />
    </div>
  );
}

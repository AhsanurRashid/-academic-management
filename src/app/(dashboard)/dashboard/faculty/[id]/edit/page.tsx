import { notFound } from "next/navigation";
import { getFacultyByIdAction } from "@/actions/faculty-action";
import { facultyByIdResponseSchema } from "@/schemas/faculty.schema";
import CreateEditFacultyForm from "@/components/faculty/create-edit-faculty-form";

export default async function EditFacultyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = await getFacultyByIdAction(id);

  if (!result.success || !result.data) notFound();

  const parsed = facultyByIdResponseSchema.safeParse(result.data);
  if (!parsed.success) notFound();

  const faculty = parsed.data.data;

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <CreateEditFacultyForm mode="edit" faculty={faculty} />
    </div>
  );
}

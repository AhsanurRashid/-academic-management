import { notFound } from "next/navigation";
import { getCourseByIdAction } from "@/actions/course-action";
import { courseByIdResponseSchema } from "@/schemas/course.schema";
import CreateEditCourseForm from "@/components/courses/create-edit-course-form";

export default async function EditCoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = await getCourseByIdAction(id);

  if (!result.success || !result.data) notFound();

  const parsed = courseByIdResponseSchema.safeParse(result.data);
  if (!parsed.success) notFound();

  const course = parsed.data.data;

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <CreateEditCourseForm mode="edit" course={course} />
    </div>
  );
}

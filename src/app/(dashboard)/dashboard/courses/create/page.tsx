import CreateEditCourseForm from "@/components/courses/create-edit-course-form";

export default function CreateCoursePage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <CreateEditCourseForm mode="create" />
    </div>
  );
}

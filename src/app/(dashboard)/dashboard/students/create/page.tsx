import CreateEditStudentForm from "@/components/students/cretae-edit-student-form";

export default function CreateStudentPage() {
  return (
    <div className="flex flex-col gap-6 mx-auto max-w-3xl">
      <CreateEditStudentForm mode="create" />
    </div>
  );
}

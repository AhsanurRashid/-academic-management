import CreateEditFacultyForm from "@/components/faculty/create-edit-faculty-form";

export default function CreateFacultyPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <CreateEditFacultyForm mode="create" />
    </div>
  );
}

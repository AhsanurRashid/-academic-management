"use server";

import { cookies } from "next/headers";
import { revalidateTag } from "next/cache";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export async function getGradesAction(page: number = 1) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated.", data: null };
  }

  try {
    const res = await fetch(`${BASE_URL}/api/grades?page=${page}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      next: { tags: ["grades"] },
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: data.message || "Failed to fetch grades.",
        data: null,
      };
    }

    return { success: true, message: "", data };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
      data: null,
    };
  }
}

export type AddGradeState = {
  success: boolean;
  message: string;
};

export async function addGradeAction(
  _prevState: AddGradeState,
  formData: FormData
): Promise<AddGradeState> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated." };
  }

  const body: Record<string, unknown> = {
    student: formData.get("student"),
    course: formData.get("course"),
    faculty: formData.get("faculty"),
    score: Number(formData.get("score")),
    semester: formData.get("semester"),
  };

  const grade = formData.get("grade");
  if (grade) body.grade = grade;

  try {
    const res = await fetch(`${BASE_URL}/api/grades`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: data.message || "Failed to add grade.",
      };
    }

    revalidateTag("grades", "max");
    return { success: true, message: "Grade added successfully." };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

export type BulkGradesState = {
  success: boolean;
  message: string;
};

export async function bulkUpdateGradesAction(
  _prevState: BulkGradesState,
  formData: FormData
): Promise<BulkGradesState> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated." };
  }

  const raw = formData.get("gradesJson") as string;

  let grades: unknown;
  try {
    grades = JSON.parse(raw);
  } catch {
    return { success: false, message: "Invalid grades data." };
  }

  try {
    const res = await fetch(`${BASE_URL}/api/grades/bulk`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ grades }),
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: data.message || "Failed to bulk update grades.",
      };
    }

    revalidateTag("grades", "max");
    return { success: true, message: "Grades updated successfully." };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

export type UpdateGradeState = {
  success: boolean;
  message: string;
};

export async function updateGradeAction(
  _prevState: UpdateGradeState,
  formData: FormData
): Promise<UpdateGradeState> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated." };
  }

  const id = formData.get("id") as string;

  const body: Record<string, unknown> = {
    score: Number(formData.get("score")),
  };

  const grade = formData.get("grade");
  if (grade) body.grade = grade;

  try {
    const res = await fetch(`${BASE_URL}/api/grades/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: data.message || "Failed to update grade.",
      };
    }

    revalidateTag("grades", "max");
    return { success: true, message: "Grade updated successfully." };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

export async function deleteGradeAction(id: string) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated." };
  }

  try {
    const res = await fetch(`${BASE_URL}/api/grades/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: data.message || "Failed to delete grade.",
      };
    }

    revalidateTag("grades", "max");
    return { success: true, message: "Grade deleted successfully." };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

"use server";

import { cookies } from "next/headers";
import { revalidateTag } from "next/cache";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export type EnrollStudentState = {
  success: boolean;
  message: string;
};

export async function enrollStudentAction(
  _prevState: EnrollStudentState,
  formData: FormData
): Promise<EnrollStudentState> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated." };
  }

  const body = {
    studentId: formData.get("studentId"),
    courseId: formData.get("courseId"),
    semester: formData.get("semester"),
  };

  try {
    const res = await fetch(`${BASE_URL}/api/enrollments`, {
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
        message: data.message || "Failed to enroll student.",
      };
    }

    revalidateTag("students", "max");
    return { success: true, message: "Student enrolled successfully." };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

export type BulkEnrollState = {
  success: boolean;
  message: string;
};

export async function bulkEnrollStudentsAction(
  _prevState: BulkEnrollState,
  formData: FormData
): Promise<BulkEnrollState> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated." };
  }

  const raw = formData.get("enrollmentsJson") as string;

  let enrollments: unknown;
  try {
    enrollments = JSON.parse(raw);
  } catch {
    return { success: false, message: "Invalid enrollment data." };
  }

  try {
    const res = await fetch(`${BASE_URL}/api/enrollments/bulk`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ enrollments }),
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: data.message || "Failed to bulk enroll students.",
      };
    }

    revalidateTag("students", "max");
    return { success: true, message: "Students enrolled successfully." };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

export type UpdateEnrollmentState = {
  success: boolean;
  message: string;
};

export async function updateEnrollmentAction(
  _prevState: UpdateEnrollmentState,
  formData: FormData
): Promise<UpdateEnrollmentState> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated." };
  }

  const id = formData.get("id") as string;

  const body = {
    status: formData.get("status"),
    semester: formData.get("semester"),
  };

  try {
    const res = await fetch(`${BASE_URL}/api/enrollments/${id}`, {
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
        message: data.message || "Failed to update enrollment.",
      };
    }

    revalidateTag("students", "max");
    return { success: true, message: "Enrollment updated successfully." };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

export async function unenrollStudentAction(id: string) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated." };
  }

  try {
    const res = await fetch(`${BASE_URL}/api/enrollments/${id}`, {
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
        message: data.message || "Failed to unenroll student.",
      };
    }

    revalidateTag("students", "max");
    return { success: true, message: "Student unenrolled successfully." };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

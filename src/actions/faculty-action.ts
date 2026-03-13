"use server";

import { cookies } from "next/headers";
import { revalidateTag } from "next/cache";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export async function getFacultyAction(page: number = 1) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated.", data: null };
  }

  try {
    const res = await fetch(`${BASE_URL}/api/faculty?page=${page}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      next: { tags: ["faculty"] },
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: data.message || "Failed to fetch faculty.",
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

export async function getFacultyByIdAction(id: string) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated.", data: null };
  }

  try {
    const res = await fetch(`${BASE_URL}/api/faculty/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      next: { tags: [`faculty-${id}`] },
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: data.message || "Failed to fetch faculty member.",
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

export type CreateFacultyState = {
  success: boolean;
  message: string;
};

export async function createFacultyAction(
  _prevState: CreateFacultyState,
  formData: FormData
): Promise<CreateFacultyState> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated." };
  }

  const body = {
    name: formData.get("name"),
    email: formData.get("email"),
    facultyId: formData.get("facultyId"),
    department: formData.get("department"),
    designation: formData.get("designation"),
    phone: formData.get("phone"),
  };

  try {
    const res = await fetch(`${BASE_URL}/api/faculty`, {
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
        message: data.message || "Failed to create faculty member.",
      };
    }

    revalidateTag("faculty", "max");
    return { success: true, message: "Faculty member created successfully." };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

export type UpdateFacultyState = {
  success: boolean;
  message: string;
};

export async function updateFacultyAction(
  _prevState: UpdateFacultyState,
  formData: FormData
): Promise<UpdateFacultyState> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated." };
  }

  const id = formData.get("id");

  const body = {
    designation: formData.get("designation"),
    phone: formData.get("phone"),
  };

  try {
    const res = await fetch(`${BASE_URL}/api/faculty/${id}`, {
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
        message: data.message || "Failed to update faculty member.",
      };
    }

    revalidateTag("faculty", "max");
    revalidateTag(`faculty-${id}`, "max");
    return { success: true, message: "Faculty member updated successfully." };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

export async function deleteFacultyAction(id: string) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated." };
  }

  try {
    const res = await fetch(`${BASE_URL}/api/faculty/${id}`, {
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
        message: data.message || "Failed to delete faculty member.",
      };
    }

    revalidateTag("faculty", "max");
    return { success: true, message: "Faculty member deleted successfully." };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

export type AssignCourseState = {
  success: boolean;
  message: string;
};

export async function assignCourseToFacultyAction(
  _prevState: AssignCourseState,
  formData: FormData
): Promise<AssignCourseState> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated." };
  }

  const facultyId = formData.get("facultyId") as string;
  const courseId = formData.get("courseId") as string;

  if (!courseId) {
    return { success: false, message: "Please select a course." };
  }

  try {
    const res = await fetch(`${BASE_URL}/api/faculty/${facultyId}/assign-course`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ courseId }),
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: data.message || "Failed to assign course.",
      };
    }

    revalidateTag(`faculty-${facultyId}`, "max");
    return { success: true, message: "Course assigned successfully." };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

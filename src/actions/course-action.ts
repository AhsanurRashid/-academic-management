"use server";

import { cookies } from "next/headers";
import { revalidateTag } from "next/cache";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export async function getCoursesAction(page: number = 1) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated.", data: null };
  }

  try {
    const res = await fetch(`${BASE_URL}/api/courses?page=${page}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      next: { tags: ["courses"] },
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: data.message || "Failed to fetch courses.",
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

export async function getCourseByIdAction(id: string) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated.", data: null };
  }

  try {
    const res = await fetch(`${BASE_URL}/api/courses/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      next: { tags: [`course-${id}`] },
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: data.message || "Failed to fetch course.",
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

export type CreateCourseState = {
  success: boolean;
  message: string;
};

export async function createCourseAction(
  _prevState: CreateCourseState,
  formData: FormData
): Promise<CreateCourseState> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated." };
  }

  const body = {
    title: formData.get("title"),
    code: formData.get("code"),
    credits: Number(formData.get("credits")),
    description: formData.get("description"),
    department: formData.get("department"),
    maxCapacity: Number(formData.get("maxCapacity")),
  };

  try {
    const res = await fetch(`${BASE_URL}/api/courses`, {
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
        message: data.message || "Failed to create course.",
      };
    }

    revalidateTag("courses", "max");
    return { success: true, message: "Course created successfully." };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

export type UpdateCourseState = {
  success: boolean;
  message: string;
};

export async function updateCourseAction(
  _prevState: UpdateCourseState,
  formData: FormData
): Promise<UpdateCourseState> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated." };
  }

  const id = formData.get("id");

  const body = {
    title: formData.get("title"),
    credits: Number(formData.get("credits")),
    maxCapacity: Number(formData.get("maxCapacity")),
  };

  try {
    const res = await fetch(`${BASE_URL}/api/courses/${id}`, {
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
        message: data.message || "Failed to update course.",
      };
    }

    revalidateTag("courses", "max");
    return { success: true, message: "Course updated successfully." };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

export async function deleteCourseAction(id: string) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated." };
  }

  try {
    const res = await fetch(`${BASE_URL}/api/courses/${id}`, {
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
        message: data.message || "Failed to delete course.",
      };
    }

    revalidateTag("courses", "max");
    return { success: true, message: "Course deleted successfully." };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

export async function getPopularCoursesAction() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated.", data: null };
  }

  try {
    const res = await fetch(`${BASE_URL}/api/courses/popular`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      next: { tags: ["courses"] },
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: data.message || "Failed to fetch popular courses.",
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

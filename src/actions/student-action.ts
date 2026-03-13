"use server";

import { cookies } from "next/headers";
import { revalidateTag } from "next/cache";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export async function getStudentsAction(page: number = 1) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated.", data: null };
  }

  try {
    const res = await fetch(`${BASE_URL}/api/students?page=${page}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      next: { tags: ["students"] },
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: data.message || "Failed to fetch students.",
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

export async function getStudentByIdAction(id: string) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated.", data: null };
  }

  try {
    const res = await fetch(`${BASE_URL}/api/students/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      next: { tags: [`student-${id}`] },
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: data.message || "Failed to fetch student.",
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

export type CreateStudentState = {
  success: boolean;
  message: string;
};

export async function createStudentAction(
  _prevState: CreateStudentState,
  formData: FormData
): Promise<CreateStudentState> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated." };
  }

  const body = {
    name: formData.get("name"),
    email: formData.get("email"),
    studentId: formData.get("studentId"),
    year: Number(formData.get("year")),
    department: formData.get("department"),
    phone: formData.get("phone"),
  };

  try {
    const res = await fetch(`${BASE_URL}/api/students`, {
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
        message: data.message || "Failed to create student.",
      };
    }

    revalidateTag("students", "max");
    return { success: true, message: "Student created successfully." };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

export type UpdateStudentState = {
  success: boolean;
  message: string;
};

export async function updateStudentAction(
  _prevState: UpdateStudentState,
  formData: FormData
): Promise<UpdateStudentState> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated." };
  }

  const id = formData.get("id");

  const body = {
    name: formData.get("name"),
    year: Number(formData.get("year")),
    phone: formData.get("phone"),
  };

  try {
    const res = await fetch(`${BASE_URL}/api/students/${id}`, {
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
        message: data.message || "Failed to update student.",
      };
    }

    revalidateTag("students", "max");
    return { success: true, message: "Student updated successfully." };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

export async function deleteStudentAction(id: string) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated." };
  }

  try {
    const res = await fetch(`${BASE_URL}/api/students/${id}`, {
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
        message: data.message || "Failed to delete student.",
      };
    }

    revalidateTag("students", "max");
    return { success: true, message: "Student deleted successfully." };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

export async function getTopStudentsAction() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated.", data: null };
  }

  try {
    const res = await fetch(`${BASE_URL}/api/students/top`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      next: { tags: ["students"] },
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: data.message || "Failed to fetch top students.",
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



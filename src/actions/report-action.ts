"use server";

import { cookies } from "next/headers";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export async function getDashboardStatsAction() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return { success: false, message: "Not authenticated.", data: null };
  }

  try {
    const res = await fetch(`${BASE_URL}/api/reports/dashboard`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      next: { tags: ["dashboard-stats"] },
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: data.message || "Failed to fetch dashboard stats.",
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

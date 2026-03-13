"use server";

import { cookies } from "next/headers";
import { revalidateTag } from "next/cache";
import { loginSchema } from "@/schemas/auth.schema";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export type LoginState = {
  success: boolean;
  message: string;
};

export async function loginAction(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0].message,
    };
  }

  const { email, password } = parsed.data;

  try {
    const res = await fetch(`${BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: data.message || "Login failed. Please try again.",
      };
    }

    if (data.token) {
      const cookieStore = await cookies();
      cookieStore.set("token", data.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
      });
    }

    revalidateTag("profile", "max");

    return { success: true, message: "Login successful." };
  } catch {
    return { success: false, message: "Something went wrong. Please try again." };
  }
}

"use server";

import { registrationSchema } from "@/schemas/auth.schema";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export type RegistrationState = {
  success: boolean;
  message: string;
};

export async function registrationAction(
  _prevState: RegistrationState,
  formData: FormData
): Promise<RegistrationState> {
  const parsed = registrationSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    role: formData.get("role"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0].message,
    };
  }

  const { name, email, password, role } = parsed.data;

  try {
    const res = await fetch(`${BASE_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role }),
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: data.message || "Registration failed. Please try again.",
      };
    }

    return { success: true, message: "Account created successfully." };
  } catch {
    return { success: false, message: "Something went wrong. Please try again." };
  }
}

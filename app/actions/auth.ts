"use server";

import { signIn, signOut } from "@/auth";

export async function login(_prev: unknown, formData: FormData) {
  try {
    await signIn("credentials", {
      username: formData.get("username"),
      password: formData.get("password"),
      redirectTo: "/dashboard",
    });
  } catch {
    return { error: "Invalid username or password." };
  }
}

export async function logout() {
  await signOut({ redirectTo: "/login" });
}

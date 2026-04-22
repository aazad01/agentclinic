"use server";

import { signIn, signOut } from "@/auth";

export async function login(_prev: unknown, formData: FormData) {
  try {
    await signIn("credentials", {
      username: formData.get("username"),
      password: formData.get("password"),
      redirectTo: "/dashboard",
    });
  } catch (e) {
    // NextAuth v5 throws a NEXT_REDIRECT on success — re-throw it so the redirect lands
    if (e instanceof Error && e.message === "NEXT_REDIRECT") throw e;
    return { error: "Invalid username or password." };
  }
}

export async function logout() {
  await signOut({ redirectTo: "/login" });
}

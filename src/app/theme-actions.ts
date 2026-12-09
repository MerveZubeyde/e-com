"use server";

import { cookies } from "next/headers";

export async function toggleTheme(): Promise<void> {
  const cookieStore = await cookies();
  const currentTheme = cookieStore.get("theme")?.value;

  cookieStore.set("theme", currentTheme === "dark" ? "light" : "dark", {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  });
}

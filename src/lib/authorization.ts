import { redirect } from "next/navigation";
import { auth0 } from "@/lib/auth0";

export const ROLES_CLAIM = "https://e-com.example.com/roles";

const ADMIN_ROLES = ["Admin", "SuperAdmin"];

export function isAdmin(roles: unknown): boolean {
  return (
    Array.isArray(roles) &&
    roles.some((role) => typeof role === "string" && ADMIN_ROLES.includes(role))
  );
}

export async function requireUser() {
  const session = await auth0.getSession();

  if (!session?.user.sub) {
    redirect("/auth/login");
  }

  return session.user;
}

export async function requireAdmin() {
  const user = await requireUser();

  if (!isAdmin(user[ROLES_CLAIM])) {
    redirect("/user/dashboard");
  }

  return user;
}

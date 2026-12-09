import Link from "next/link";
import { auth0 } from "@/lib/auth0";
import { isAdmin, ROLES_CLAIM } from "@/lib/authorization";
import { buttonVariants } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";

export default async function Navbar() {
  const session = await auth0.getSession();
  const user = session?.user;
  const canAccessAdmin = isAdmin(user?.[ROLES_CLAIM]);

  return (
    <header className="border-b border-border bg-background">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6"
      >
        <Link href="/" className="text-xl font-bold tracking-tight">
          E-Com
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <Link href="/" className={buttonVariants({ variant: "ghost" })}>
            Home
          </Link>

          {user ? (
            <>
              <Link
                href="/user/dashboard"
                className={buttonVariants({ variant: "ghost" })}
              >
                Dashboard
              </Link>

              <Link
                href="/user/profile"
                className={buttonVariants({ variant: "ghost" })}
              >
                Profile
              </Link>

              {canAccessAdmin && (
                <Link
                  href="/admin/dashboard"
                  className={buttonVariants({ variant: "ghost" })}
                >
                  Admin
                </Link>
              )}

              <a
                href="/auth/logout"
                className={buttonVariants({ variant: "outline" })}
              >
                Logout
              </a>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className={buttonVariants({ variant: "ghost" })}
              >
                Login
              </Link>

              <Link href="/signup" className={buttonVariants()}>
                Sign Up
              </Link>
            </>
          )}

          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

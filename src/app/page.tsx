import Link from "next/link";
import { auth0 } from "@/lib/auth0";
import { buttonVariants } from "@/components/ui/button";

export default async function HomePage() {
  const session = await auth0.getSession();

  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center gap-6 px-4 py-12 text-center">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Welcome to E-Com
      </h1>

      <p className="max-w-md text-lg text-muted-foreground">
        Your modern shopping experience starts here.
      </p>

      {session ? (
        <Link href="/user/dashboard" className={buttonVariants({ size: "lg" })}>
          Go to Dashboard
        </Link>
      ) : (
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/login" className={buttonVariants({ size: "lg" })}>
            Login
          </Link>

          <Link
            href="/signup"
            className={buttonVariants({
              variant: "secondary",
              size: "lg",
            })}
          >
            Sign Up
          </Link>
        </div>
      )}
    </section>
  );
}

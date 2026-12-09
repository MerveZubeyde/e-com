import Link from "next/link";
import { redirect } from "next/navigation";
import { auth0 } from "@/lib/auth0";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

export default async function SignupPage() {
  const session = await auth0.getSession();

  if (session) {
    redirect("/user/dashboard");
  }

  return (
    <section className="flex min-h-[80vh] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">
            Create an Account
          </CardTitle>

          <CardDescription>
            Join E-Com and start shopping today.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <a
            href="/auth/login?screen_hint=signup"
            className={buttonVariants({
              size: "lg",
              className: "w-full",
            })}
          >
            Sign Up with Auth0
          </a>
        </CardContent>

        <CardFooter className="justify-center">
          <p className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-primary hover:underline"
            >
              Login
            </Link>
          </p>
        </CardFooter>
      </Card>
    </section>
  );
}

import Link from "next/link";
import { redirect } from "next/navigation";
import { auth0 } from "@/lib/auth0";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";

export default async function UserDashboardPage() {
  const session = await auth0.getSession();

  if (!session) {
    redirect("/auth/login");
  }

  const { user } = session;

  return (
    <section className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">My Dashboard</h1>

        <p className="text-muted-foreground">
          Welcome, {user.name ?? user.email}!
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">My Account</CardTitle>

          <CardDescription>
            Manage your personal information and account settings.
          </CardDescription>
        </CardHeader>

        <CardFooter>
          <Link href="/user/profile" className={buttonVariants({ size: "lg" })}>
            View Profile
          </Link>
        </CardFooter>
      </Card>
    </section>
  );
}

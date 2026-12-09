import { requireAdmin } from "@/lib/authorization";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export default async function AdminDashboardPage() {
  const user = await requireAdmin();

  return (
    <section className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>

        <p className="text-muted-foreground">
          Welcome, {user.name ?? user.email}.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Administration</CardTitle>

          <CardDescription>Manage your e-commerce store.</CardDescription>
        </CardHeader>
      </Card>
    </section>
  );
}

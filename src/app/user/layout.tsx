import { requireUser } from "@/lib/authorization";

export default async function UserLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await requireUser();

  return <>{children}</>;
}

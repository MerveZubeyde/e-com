import { redirect } from "next/navigation";
import { auth0 } from "@/lib/auth0";
import { createUserProfile, getUserProfile } from "@/lib/user-profile";
import ProfileForm from "@/components/ProfileForm";

export default async function ProfilePage() {
  const session = await auth0.getSession();

  if (!session?.user.sub) {
    redirect("/auth/login");
  }

  const { sub, name, email } = session.user;

  const profile =
    (await getUserProfile(sub)) ??
    (await createUserProfile({
      auth0Id: sub,
      name: name ?? "",
      email: email ?? "",
    }));

  return (
    <section className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="mb-2 text-3xl font-bold">My Profile</h1>

      <p className="mb-8 text-muted-foreground">
        Manage your personal information and account settings.
      </p>

      <ProfileForm
        profile={{
          name: profile.name,
          email: profile.email,
          address: profile.address,
        }}
        loginEmail={email ?? ""}
      />
    </section>
  );
}

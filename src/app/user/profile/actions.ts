"use server";

import { revalidatePath } from "next/cache";
import { auth0 } from "@/lib/auth0";
import { updateUserProfile } from "@/lib/user-profile";
import type { UserProfile } from "@/types/user";

type ProfileData = Pick<UserProfile, "name" | "email" | "address">;

export type ProfileActionState = {
  status: "idle" | "success" | "error";
  message: string;
  data?: ProfileData;
};

export async function saveProfile(
  _previousState: ProfileActionState,
  formData: FormData,
): Promise<ProfileActionState> {
  const session = await auth0.getSession();

  if (!session?.user.sub) {
    return {
      status: "error",
      message: "Please sign in again.",
    };
  }

  const getValue = (key: string) => String(formData.get(key) ?? "").trim();

  const data: ProfileData = {
    name: getValue("name"),
    email: getValue("email"),
    address: {
      line1: getValue("line1"),
      line2: getValue("line2"),
      city: getValue("city"),
      postalCode: getValue("postalCode"),
      country: getValue("country"),
    },
  };

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (
    !data.name ||
    data.name.length > 100 ||
    data.email.length > 254 ||
    !emailPattern.test(data.email) ||
    Object.values(data.address ?? {}).some((value) => value.length > 200)
  ) {
    return {
      status: "error",
      message: "Please check your information.",
    };
  }

  try {
    await updateUserProfile(session.user.sub, data);
  } catch (error) {
    console.error("Profile update failed:", error);

    return {
      status: "error",
      message: "Unable to update profile. Please try again.",
    };
  }

  revalidatePath("/user/profile");

  return {
    status: "success",
    message: "Profile updated successfully.",
    data,
  };
}

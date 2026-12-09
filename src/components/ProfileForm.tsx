"use client";

import { useActionState, useState } from "react";
import {
  saveProfile,
  type ProfileActionState,
} from "@/app/user/profile/actions";
import type { UserProfile } from "@/types/user";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

type ProfileFormProps = {
  profile: Pick<UserProfile, "name" | "email" | "address">;
  loginEmail: string;
};

const initialState: ProfileActionState = {
  status: "idle",
  message: "",
};

export default function ProfileForm({ profile, loginEmail }: ProfileFormProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [savedProfile, setSavedProfile] = useState(profile);

  const [state, formAction, isPending] = useActionState(
    async (previousState: ProfileActionState, formData: FormData) => {
      const result = await saveProfile(previousState, formData);

      if (result.status === "success" && result.data) {
        setSavedProfile(result.data);
        setIsEditing(false);
      }

      return result;
    },
    initialState,
  );

  const fields = [
    {
      name: "name",
      label: "Full Name",
      value: savedProfile.name,
      required: true,
      maxLength: 100,
    },
    {
      name: "email",
      label: "Contact Email",
      type: "email",
      value: savedProfile.email,
      required: true,
      maxLength: 254,
    },
    {
      name: "line1",
      label: "Address Line 1",
      value: savedProfile.address?.line1,
    },
    {
      name: "line2",
      label: "Address Line 2",
      value: savedProfile.address?.line2,
    },
    {
      name: "city",
      label: "City",
      value: savedProfile.address?.city,
    },
    {
      name: "postalCode",
      label: "Postal Code",
      value: savedProfile.address?.postalCode,
    },
    {
      name: "country",
      label: "Country",
      value: savedProfile.address?.country,
    },
  ];

  return (
    <Card>
      <CardContent className="space-y-6">
        <div>
          <p className="text-sm text-muted-foreground">Login Email</p>

          <p className="mt-1 break-all font-medium">{loginEmail}</p>
        </div>

        {isEditing ? (
          <form action={formAction} className="space-y-6">
            <fieldset disabled={isPending} className="space-y-6">
              {fields.map((field) => (
                <div key={field.name} className="space-y-2">
                  <Label htmlFor={field.name}>{field.label}</Label>

                  <Input
                    id={field.name}
                    name={field.name}
                    type={field.type ?? "text"}
                    defaultValue={field.value ?? ""}
                    required={field.required ?? false}
                    maxLength={field.maxLength ?? 200}
                  />
                </div>
              ))}
            </fieldset>

            {state.status === "error" && (
              <p role="alert" className="text-sm text-destructive">
                {state.message}
              </p>
            )}

            <div className="flex flex-wrap gap-3 border-t border-border pt-6">
              <Button type="submit" size="lg" disabled={isPending}>
                {isPending ? "Saving..." : "Save Changes"}
              </Button>

              <Button
                type="button"
                variant="outline"
                size="lg"
                disabled={isPending}
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        ) : (
          <>
            <dl className="space-y-6">
              {fields.map((field) => (
                <div key={field.name}>
                  <dt className="text-sm text-muted-foreground">
                    {field.label}
                  </dt>

                  <dd className="mt-1 wrap-break-word font-medium">
                    {field.value || "Not provided"}
                  </dd>
                </div>
              ))}
            </dl>

            {state.status === "success" && (
              <p role="status" className="text-sm text-foreground">
                {state.message}
              </p>
            )}

            <div className="border-t border-border pt-6">
              <Button
                type="button"
                size="lg"
                onClick={() => setIsEditing(true)}
              >
                Edit Profile
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

import { getDb } from "@/lib/mongodb";
import type { UserProfile } from "@/types/user";

const COLLECTION_NAME = "users";

export async function getUserProfile(
  auth0Id: string,
): Promise<UserProfile | null> {
  const db = await getDb();

  return db
    .collection<UserProfile>(COLLECTION_NAME)
    .findOne({ auth0Id }, { projection: { _id: 0 } });
}

export async function createUserProfile(
  user: Pick<UserProfile, "auth0Id" | "name" | "email">,
): Promise<UserProfile> {
  const db = await getDb();
  const now = new Date();

  await db.collection<UserProfile>(COLLECTION_NAME).updateOne(
    { auth0Id: user.auth0Id },
    {
      $setOnInsert: {
        ...user,
        theme: "light",
        createdAt: now,
        updatedAt: now,
      },
    },
    { upsert: true },
  );

  const profile = await getUserProfile(user.auth0Id);

  if (!profile) {
    throw new Error("Failed to create user profile");
  }

  return profile;
}

export async function updateUserProfile(
  auth0Id: string,
  data: Pick<UserProfile, "name" | "email" | "address">,
): Promise<void> {
  const db = await getDb();

  const result = await db.collection<UserProfile>(COLLECTION_NAME).updateOne(
    { auth0Id },
    {
      $set: {
        ...data,
        updatedAt: new Date(),
      },
    },
  );

  if (result.matchedCount === 0) {
    throw new Error("User profile not found");
  }
}

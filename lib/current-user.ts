import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "./db";

/**
 * Ensures there is a corresponding Prisma User record for the authenticated Clerk user.
 * Throws an error if there is no active session.
 */
export async function getCurrentUserOrThrow() {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("UNAUTHORIZED");
  }

  const clerkUser = await currentUser();

  if (!clerkUser) {
    throw new Error("UNAUTHORIZED");
  }

  const primaryEmail = clerkUser.emailAddresses[0]?.emailAddress ?? null;

  const user = await prisma.user.upsert({
    where: { id: userId },
    update: {
      email: primaryEmail,
      username: clerkUser.username ?? undefined,
      displayName: clerkUser.fullName ?? clerkUser.username ?? undefined,
      imageUrl: clerkUser.imageUrl ?? undefined,
    },
    create: {
      id: userId,
      email: primaryEmail,
      username: clerkUser.username ?? undefined,
      displayName: clerkUser.fullName ?? clerkUser.username ?? "Anonymous",
      imageUrl: clerkUser.imageUrl ?? undefined,
    },
  });

  return user;
}

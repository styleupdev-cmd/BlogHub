"use client";

import { SignIn } from "@clerk/nextjs";

/**
 * Auth page for signing in via Clerk.
 */
export default function SignInPage() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="card-surface w-full max-w-md p-4 sm:p-6">
        <SignIn
          appearance={{
            elements: {
              card: "shadow-none border-0 bg-transparent", // surface is provided by outer card
            },
          }}
          signUpUrl="/sign-up"
        />
      </div>
    </div>
  );
}

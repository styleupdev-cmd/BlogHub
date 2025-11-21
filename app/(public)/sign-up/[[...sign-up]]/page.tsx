"use client";

import { SignUp } from "@clerk/nextjs";

/**
 * Auth page for creating an account via Clerk.
 */
export default function SignUpPage() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="card-surface w-full max-w-md p-4 sm:p-6">
        <SignUp
          appearance={{
            elements: {
              card: "shadow-none border-0 bg-transparent", // surface is provided by outer card
            },
          }}
          signInUrl="/sign-in"
        />
      </div>
    </div>
  );
}

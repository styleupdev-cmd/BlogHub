import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

/**
 * Route matcher for authenticated areas of the app.
 * These paths will require a signed-in Clerk session.
 */
const isProtectedRoute = createRouteMatcher([
  "/discover(.*)",
  "/create(.*)",
  "/dashboard(.*)",
  "/profile(.*)",
  "/api/blogs(.*)",
  "/api/profile(.*)",
]);

export default clerkMiddleware((auth, req) => {
  if (isProtectedRoute(req)) {
    // protect() will redirect to the Clerk sign-in page when needed.
    auth.protect();
  }
});

export const config = {
  matcher: [
    "/((?!.+\\.[\\w]+$|_next).*)",
    "/(api|trpc)(.*)",
  ],
};
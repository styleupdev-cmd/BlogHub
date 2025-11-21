import PublicHomePage from "./(public)/page";

// Delegate the root route to the public route group implementation.
export default function Home() {
  return <PublicHomePage />;
}

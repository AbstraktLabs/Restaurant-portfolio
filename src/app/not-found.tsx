import { Logo } from "@/components/Logo";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <Logo className="h-32 w-32" />
      <h1 className="font-display mt-8 text-4xl">This table is empty.</h1>
      <p className="mt-3 text-cream/70">The page you wanted isn&apos;t here.</p>
      {/* A plain anchor keeps the link working on any static host. */}
      <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`} className="btn btn-primary mt-8">
        Back to the courtyard
      </a>
    </main>
  );
}

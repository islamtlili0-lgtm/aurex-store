import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <p className="font-serif text-7xl font-bold gold-gradient-text">404</p>
      <p className="mt-4 text-muted-foreground">This page does not exist.</p>
      <Link
        href="/"
        className="mt-8 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Return to AUREX
      </Link>
    </main>
  );
}

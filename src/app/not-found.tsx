import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-display text-5xl font-extrabold">Page not found</h1>
      <p className="mt-3 text-muted">That store or page doesn’t exist.</p>
      <Link href="/" className="mt-6 inline-block rounded-full bg-accent px-6 py-3 font-semibold text-white">Back home</Link>
    </main>
  );
}

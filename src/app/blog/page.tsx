import type { Metadata } from 'next';
import Link from 'next/link';
import { getPosts } from '@/content/blog';
import { formatPostDate } from '@/components/blog/formatDate';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Blog: WordPress & Website Tool Guides',
  description: 'Honest comparisons and pricing guides for WordPress themes, page builders, hosting and website tools — based on official pricing.',
  path: '/blog',
});

export default function BlogIndex() {
  const posts = getPosts();
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink">Blog</h1>
      <p className="mt-3 text-lg text-muted">
        Comparisons and pricing guides for WordPress and website tools. Prices come from official pricing pages, with
        the date we checked them.
      </p>
      <div className="mt-10 space-y-5">
        {posts.map(({ meta }) => (
          <Link
            key={meta.slug}
            href={`/blog/${meta.slug}`}
            className="block rounded-3xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:border-accent"
          >
            <div className="flex flex-wrap gap-2 text-xs font-semibold text-accent">
              {meta.tags.map((t) => (
                <span key={t} className="rounded-full bg-accent/10 px-2.5 py-0.5">{t}</span>
              ))}
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold text-ink">{meta.title}</h2>
            <p className="mt-2 text-muted">{meta.description}</p>
            <p className="mt-4 text-sm text-muted">
              Updated {formatPostDate(meta.updated)} · {meta.readingMinutes} min read
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}

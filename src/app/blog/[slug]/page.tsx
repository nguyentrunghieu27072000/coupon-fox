import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPost, getPosts } from '@/content/blog';
import { formatPostDate } from '@/components/blog/formatDate';
import { OG_IMAGE, pageMeta } from '@/lib/seo';
import { SITE } from '@/config/site';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.meta.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return { title: 'Post not found' };
  const { meta } = post;
  const base = pageMeta({ title: meta.title, description: meta.description, path: `/blog/${meta.slug}` });
  return {
    ...base,
    openGraph: { ...base.openGraph, type: 'article', publishedTime: meta.published, modifiedTime: meta.updated, tags: meta.tags, images: [OG_IMAGE] },
  };
}

export default async function BlogPost({ params }: Params) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const { meta, Content } = post;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: meta.title,
    description: meta.description,
    datePublished: meta.published,
    dateModified: meta.updated,
    mainEntityOfPage: `${SITE.url}/blog/${meta.slug}`,
    image: `${SITE.url}${OG_IMAGE.url}`,
    author: { '@type': 'Organization', name: SITE.name, url: SITE.url },
    publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url },
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="mb-6 text-sm text-muted">
        <Link href="/" className="hover:text-ink">Home</Link> / <Link href="/blog" className="hover:text-ink">Blog</Link>
      </nav>
      <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-ink md:text-5xl">{meta.title}</h1>
      <p className="mt-4 text-sm text-muted">
        By the {SITE.name} team · Updated {formatPostDate(meta.updated)} · {meta.readingMinutes} min read
      </p>
      <p className="mt-6 rounded-2xl border border-line bg-white px-4 py-3 text-sm text-muted">
        <strong className="text-ink">Commissions earned:</strong> some links in this article are affiliate links, so we
        may earn a commission at no extra cost to you.{' '}
        <Link href="/affiliate-disclosure" className="text-accent underline underline-offset-2">Learn more</Link>.
        {meta.aiAssisted && (
          <>
            {' '}
            <strong className="text-ink">AI disclosure:</strong> this article was drafted with AI assistance; prices and
            facts were checked against the vendors’ official pages on the date shown.
          </>
        )}
      </p>
      <article className="prose-blog mt-10">
        <Content />
      </article>
    </main>
  );
}

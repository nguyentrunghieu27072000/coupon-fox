import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CouponList from '@/components/coupon/CouponList';
import { eventHasOffers, eventStatus, getCouponsByEvent, getEventBySlug, getEvents } from '@/lib/data';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/config/site';

type Params = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => getEvents().map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const ev = getEventBySlug((await params).slug);
  if (!ev) return { title: 'Event not found' };
  const meta = pageMeta({
    title: `${ev.name} Coupons & Deals`,
    description: `${ev.name} deals and offers on ${SITE.name}, collected from official store pages.`,
    path: `/event/${ev.slug}`,
  });
  // Sự kiện chưa có ưu đãi nào → không cho index (trang rỗng)
  return eventHasOffers(ev) ? meta : { ...meta, robots: { index: false, follow: true } };
}

const fmt = (iso: string) => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default async function EventPage({ params }: Params) {
  const ev = getEventBySlug((await params).slug);
  if (!ev) notFound();

  const status = eventStatus(ev);
  const coupons = getCouponsByEvent(ev.id);
  const live = coupons.filter((c) => !c.expired);
  const statusLabel = { live: 'Live now', upcoming: 'Coming soon', ended: 'Ended' }[status];

  return (
    <main>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
              status === 'live' ? 'bg-accent text-white' : 'bg-white/10 text-white/70'
            }`}
          >
            {statusLabel}
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            {ev.icon} {ev.name} Coupons & Deals
          </h1>
          <p className="mt-3 text-white/70">
            {fmt(ev.startsAt)} – {fmt(ev.endsAt)} · {live.length} active offers
          </p>
          <nav className="mt-6 flex flex-wrap gap-2">
            {getEvents().map((e) => (
              <Link
                key={e.id}
                href={`/event/${e.slug}`}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
                  e.id === ev.id ? 'bg-white text-ink' : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                {e.icon} {e.name}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-10">
        {status === 'ended' && (
          <p className="mb-6 rounded-2xl border border-line bg-white p-5 text-muted">
            This event has ended. The offers below have expired — check each store for current coupons.
          </p>
        )}
        {status === 'upcoming' && (
          <p className="mb-6 rounded-2xl border border-line bg-white p-5 text-muted">
            {ev.name} starts {fmt(ev.startsAt)}. Early offers are listed below.
          </p>
        )}
        <CouponList coupons={coupons} />
      </div>
    </main>
  );
}

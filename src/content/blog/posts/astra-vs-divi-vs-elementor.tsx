import Link from 'next/link';
import type { PostMeta } from '../types';
import { AffiliateLink, OutLink } from '@/components/blog/PostLinks';

// Giá lấy từ trang chính thức ngày 2026-12-25 (Elementor kiểm tra lại 2026-12-28):
// - https://www.elegantthemes.com/pricing/  - https://elementor.com/pricing/  - https://wpastra.com/pricing/
// Khi cập nhật giá: sửa bảng bên dưới + đổi meta.updated.
export const meta: PostMeta = {
  slug: 'astra-vs-divi-vs-elementor',
  title: 'Astra vs Divi vs Elementor (2026): Pricing, Licenses and Which to Choose',
  description:
    'Astra, Divi and Elementor compared on real 2026 pricing, site limits, free versions, refunds and lock-in — plus which one fits a single site, a small business or a freelancer.',
  published: '2026-12-25',
  updated: '2026-12-28',
  readingMinutes: 9,
  tags: ['WordPress', 'Divi', 'Elementor', 'Astra'],
  stores: ['elegant-themes', 'elementor'],
  aiAssisted: true,
};

export default function Content() {
  return (
    <>
      <p>
        Astra, Divi and Elementor are three of the most popular ways to design a WordPress site — but they are not
        the same kind of product, and their pricing works very differently. This guide compares them on what you
        actually pay, how many sites you can use them on, what you get for free and how hard it is to switch later.
      </p>

      <p className="callout">
        <strong>How we wrote this:</strong> every price below was taken from the official pricing pages of{' '}
        <OutLink href="https://wpastra.com/pricing/">Astra</OutLink>,{' '}
        <OutLink href="https://www.elegantthemes.com/pricing/">Divi</OutLink> and{' '}
        <AffiliateLink store="elementor">Elementor</AffiliateLink> on December 25, 2026. We have not run our
        own speed benchmarks, so we don’t make performance claims. Prices change often — always confirm the final
        price at checkout.
      </p>

      <h2 id="short-answer">The short answer</h2>
      <ul>
        <li>
          <strong>Building one simple site on a tight budget?</strong> Start with the free Astra theme, or the free
          Elementor plugin. You may never need to pay.
        </li>
        <li>
          <strong>Building many sites (freelancer or agency)?</strong> Divi is the best value: one license covers
          unlimited websites, and there is a one-time lifetime option.
        </li>
        <li>
          <strong>Want the largest ecosystem of add-ons, templates and tutorials?</strong> Elementor, usually paired
          with a lightweight theme such as Astra or Hello Elementor.
        </li>
      </ul>

      <h2 id="what-they-are">First: they are different types of tools</h2>
      <p>This is the most common source of confusion, so it’s worth getting clear before comparing prices.</p>
      <ul>
        <li>
          <strong>Astra is a theme.</strong> It controls your site’s overall layout — header, footer, blog and shop
          pages. It is free, and Astra Pro adds advanced options such as a header/footer builder and WooCommerce
          layouts. You design individual pages with the WordPress block editor, or with a page builder.
        </li>
        <li>
          <strong>Elementor is a page builder plugin.</strong> It adds a drag-and-drop editor and works with almost
          any theme. The core plugin is free; Elementor Pro adds the Theme Builder, more widgets, forms, popups and
          WooCommerce building on higher plans.
        </li>
        <li>
          <strong>Divi is a theme and builder in one.</strong> Elegant Themes sells Divi as a complete package: the
          Divi theme, its visual builder and hundreds of pre-made layouts. There is no free version.
        </li>
      </ul>
      <p>
        That means <strong>Astra and Elementor are often used together</strong> (Astra as the theme, Elementor as the
        builder), while Divi usually replaces both.
      </p>

      <h2 id="pricing">Pricing compared (December 2026)</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Plan</th>
              <th>Price</th>
              <th>Sites</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Astra (theme)</td>
              <td>Free</td>
              <td>Unlimited</td>
              <td>Free on WordPress.org</td>
            </tr>
            <tr>
              <td>Astra Pro + AI</td>
              <td>$99 first year, renews at $149/yr · or $279 lifetime</td>
              <td>3</td>
              <td>Includes Spectra Pro and Ultimate Addons for Elementor</td>
            </tr>
            <tr>
              <td>Astra Essential Toolkit + AI</td>
              <td>$199 first year, renews at $299/yr · or $549 lifetime</td>
              <td>10</td>
              <td>Same toolkit for more sites, plus extra perks listed on Astra’s page</td>
            </tr>
            <tr>
              <td>Astra Business Toolkit + AI</td>
              <td>$279 first year, renews at $429/yr · or $799 lifetime</td>
              <td>1,000</td>
              <td>Aimed at agencies</td>
            </tr>
            <tr>
              <td>Elementor (plugin)</td>
              <td>Free</td>
              <td>Unlimited</td>
              <td>Core drag-and-drop editor and basic widgets</td>
            </tr>
            <tr>
              <td>Elementor Pro Essential</td>
              <td>$60/yr</td>
              <td>1</td>
              <td>Theme Builder included; no popups, custom CSS or WooCommerce builder</td>
            </tr>
            <tr>
              <td>Elementor Pro Advanced Solo</td>
              <td>$84/yr</td>
              <td>1</td>
              <td>Adds popups, custom code/CSS and eCommerce features</td>
            </tr>
            <tr>
              <td>Elementor Pro Advanced</td>
              <td>$108/yr</td>
              <td>3</td>
              <td>Same features as Advanced Solo, for 3 sites</td>
            </tr>
            <tr>
              <td>Elementor One</td>
              <td>$180/yr</td>
              <td>1</td>
              <td>All Pro features plus AI credits, image optimization and accessibility tools</td>
            </tr>
            <tr>
              <td>Divi</td>
              <td>$89/yr</td>
              <td>Unlimited</td>
              <td>Divi theme and builder</td>
            </tr>
            <tr>
              <td>Divi Lifetime</td>
              <td>$249 one-time</td>
              <td>Unlimited</td>
              <td>Lifetime updates and support</td>
            </tr>
            <tr>
              <td>Divi Pro</td>
              <td>$277/yr</td>
              <td>Unlimited</td>
              <td>Adds Divi AI, Divi Cloud, VIP support and a $50 Divi Marketplace credit</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Two details matter more than the headline numbers. First, <strong>Astra’s first-year prices are
        discounted</strong> and renew at a higher rate, and Elementor notes that discounted plans renew at list
        price — so look at the renewal price, not just the first payment. Second, <strong>the site limits are very
        different</strong>: Elementor Pro plans are priced per site, Astra by tiers of 3, 10 or 1,000 sites, and
        every Divi plan covers unlimited sites.
      </p>
      <p>
        You can see all current offers on our <Link href="/store/elegant-themes">Elegant Themes (Divi) deals
        page</Link> and our <Link href="/store/elementor">Elementor deals page</Link>.
      </p>

      <h2 id="three-year-cost">What it costs over three years</h2>
      <p>
        Because of renewals, a three-year view is fairer than comparing first-year prices. These totals assume
        today’s listed prices stay the same.
      </p>
      <h3>One website</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Option</th>
              <th>3-year total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Free Astra + free Elementor</td>
              <td>$0</td>
            </tr>
            <tr>
              <td>Elementor Pro Essential</td>
              <td>$180 ($60 × 3)</td>
            </tr>
            <tr>
              <td>Elementor Pro Advanced Solo</td>
              <td>$252 ($84 × 3)</td>
            </tr>
            <tr>
              <td>Divi Lifetime</td>
              <td>$249 (one payment)</td>
            </tr>
            <tr>
              <td>Divi yearly</td>
              <td>$267 ($89 × 3)</td>
            </tr>
            <tr>
              <td>Astra Pro + AI lifetime</td>
              <td>$279 (one payment)</td>
            </tr>
            <tr>
              <td>Astra Pro + AI yearly</td>
              <td>$397 ($99 + $149 + $149)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>Ten client websites</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Option</th>
              <th>3-year total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Divi Lifetime</td>
              <td>$249 (one payment, unlimited sites)</td>
            </tr>
            <tr>
              <td>Divi yearly</td>
              <td>$267</td>
            </tr>
            <tr>
              <td>Astra Essential Toolkit lifetime</td>
              <td>$549 (one payment)</td>
            </tr>
            <tr>
              <td>Astra Essential Toolkit yearly</td>
              <td>$797 ($199 + $299 + $299)</td>
            </tr>
            <tr>
              <td>Elementor Pro</td>
              <td>Depends on the multi-site plan — check Elementor’s pricing page for current agency tiers</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        For one site, the cheapest paid option is Elementor Pro Essential — if you can live without popups, custom CSS
        and the WooCommerce builder. Once you build several sites, Divi’s unlimited-site license is hard to beat on
        price.
      </p>

      <h2 id="free">Free versions and refunds</h2>
      <ul>
        <li>
          <strong>Astra:</strong> the theme is free. Paid plans come with a 14-day money-back guarantee.
        </li>
        <li>
          <strong>Elementor:</strong> the core plugin is free. Paid annual plans come with a 30-day money-back
          guarantee; Elementor states the guarantee applies only to annual plans.
        </li>
        <li>
          <strong>Divi:</strong> no free version, but every plan has a 30-day, no-questions-asked refund — which
          works as a free trial if you decide quickly.
        </li>
      </ul>

      <h2 id="lock-in">Switching later: the lock-in question</h2>
      <p>
        Every page builder stores your layouts in its own format, so <strong>moving away from Elementor or Divi
        later usually means rebuilding your pages</strong>. Your text and images stay in WordPress, but the design does
        not carry over cleanly. Switching themes is much easier: if you use Astra with the standard WordPress block
        editor, you can change themes later with far less rework.
      </p>
      <p>
        If you expect to change tools in a year or two, the block editor (optionally with Astra) is the safest choice.
        If you plan to stay with one system long-term, the lock-in matters less than the workflow you enjoy.
      </p>

      <h2 id="who-should-choose">Who should choose which?</h2>
      <h3>Choose Astra if…</h3>
      <ul>
        <li>you want a fast, lightweight base theme and are happy with the WordPress block editor;</li>
        <li>you want to start for free and only pay when you need advanced header, footer or WooCommerce options;</li>
        <li>you want the lowest lock-in.</li>
      </ul>
      <h3>Choose Elementor if…</h3>
      <ul>
        <li>you want the most popular drag-and-drop builder with the largest library of add-ons and tutorials;</li>
        <li>you run one or a few sites, where per-site pricing stays affordable;</li>
        <li>you like the option of a free start and upgrading later.</li>
      </ul>
      <h3>Choose Divi if…</h3>
      <ul>
        <li>you build many sites for clients and want one price for all of them;</li>
        <li>you prefer paying once (Divi Lifetime) instead of yearly renewals;</li>
        <li>you want a theme, builder and large layout library in one package.</li>
      </ul>

      <h2 id="faq">FAQ</h2>
      <h3>Can I use Astra and Elementor together?</h3>
      <p>
        Yes. It’s one of the most common WordPress setups: Astra handles the theme and site-wide layout, Elementor
        builds the individual pages. Astra’s paid plans even include Ultimate Addons for Elementor.
      </p>
      <h3>Is Divi a one-time purchase?</h3>
      <p>
        It can be. Divi is $89 per year, or $249 once for Divi Lifetime, which includes lifetime updates and support
        on unlimited sites. Divi Pro services (AI, cloud storage, VIP support) are billed yearly on top.
      </p>
      <h3>Which is cheapest?</h3>
      <p>
        Free Astra plus free Elementor costs nothing. Among paid options, Elementor Pro Essential ($60/yr) is cheapest
        for a single site, and Divi Lifetime ($249 once) is cheapest for many sites over time.
      </p>
      <h3>Do any of them have coupon codes?</h3>
      <p>
        We only list official offers. At the time of writing, the savings come from the vendors’ own plan discounts
        (such as Astra’s first-year price and Divi’s lifetime and Pro bundles) rather than public coupon codes. We
        check the <Link href="/store/elegant-themes">Divi offers</Link> against Elegant Themes’ pricing page and
        update them when they change.
      </p>

      <h2 id="disclosure">Disclosure</h2>
      <p>
        CouponFox earns a commission if you buy through{' '}
        <AffiliateLink store="elegant-themes">our Elegant Themes (Divi) link</AffiliateLink> or{' '}
        <AffiliateLink store="elementor">our Elementor link</AffiliateLink>, at no extra cost to you. We do not
        currently earn commissions from Brainstorm Force (Astra); links to Astra go straight to its official site.
        Commissions never change the prices or facts in this guide. Read our full{' '}
        <Link href="/affiliate-disclosure">affiliate disclosure</Link>.
      </p>
    </>
  );
}

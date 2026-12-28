import Link from 'next/link';
import type { StoreGuide } from './types';

// Nguồn: https://elementor.com/pricing/ (kiểm tra 2026-12-28). Khi giá đổi: sửa bảng + checkedAt + partners.json.
function Content() {
  return (
    <>
      <h2 id="pricing">Elementor pricing at a glance</h2>
      <p>
        Elementor has a free plugin and four paid annual plans. All prices are billed yearly, exclude taxes (added at
        checkout) and come with a 30-day money-back guarantee on annual plans.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Plan</th>
              <th>Price</th>
              <th>Sites</th>
              <th>Best for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Elementor (free)</td>
              <td>$0</td>
              <td>Any</td>
              <td>Trying the editor, simple pages</td>
            </tr>
            <tr>
              <td>Pro Essential</td>
              <td>$60/yr ($5/mo)</td>
              <td>1</td>
              <td>One site that needs the Theme Builder and forms, without popups or WooCommerce</td>
            </tr>
            <tr>
              <td>Pro Advanced Solo</td>
              <td>$84/yr ($7/mo)</td>
              <td>1</td>
              <td>One site that needs popups, custom CSS or a WooCommerce store</td>
            </tr>
            <tr>
              <td>Pro Advanced</td>
              <td>$108/yr ($9/mo)</td>
              <td>3</td>
              <td>Freelancers with up to 3 sites ($36 per site per year)</td>
            </tr>
            <tr>
              <td>Elementor One</td>
              <td>$180/yr ($15/mo)</td>
              <td>1</td>
              <td>All Pro features plus AI credits, image optimization, accessibility and email tools</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="how-to-save">How to pay less for Elementor</h2>
      <ol>
        <li>
          <strong>Start with the free plugin.</strong> Many simple sites never need Pro. Upgrade when you need the Theme
          Builder (custom headers, footers and templates), Pro forms or popups.
        </li>
        <li>
          <strong>Don’t overbuy features.</strong> If you don’t need popups, custom CSS or WooCommerce building, Pro
          Essential at $60/yr is the cheapest way to get Pro.
        </li>
        <li>
          <strong>Building three sites? Take Advanced.</strong> Advanced covers 3 sites for $108/yr, while three Advanced
          Solo licenses would cost $252.
        </li>
        <li>
          <strong>Only choose Elementor One if you’d use the extras.</strong> Elementor lists its image optimization at
          $60/yr, accessibility tools at $120/yr and email deliverability at $60/yr. If you’d pay for those tools anyway,
          One is the better deal. If not, a Pro plan is cheaper.
        </li>
        <li>
          <strong>Use the 30-day refund window.</strong> Annual plans can be refunded within 30 days, so you can test Pro
          on a real project. Monthly plans aren’t covered.
        </li>
        <li>
          <strong>Check the renewal price.</strong> Elementor notes that discounted plans renew at the regular list price,
          and taxes are added at checkout.
        </li>
      </ol>

      <h2 id="faq">Elementor FAQ</h2>
      <h3>Is there an Elementor coupon code?</h3>
      <p>
        When we last checked, elementor.com did not offer a public promo code. The savings come from choosing the right
        plan (see above) and from any official sales Elementor runs. We don’t list codes we can’t verify on Elementor’s
        own site.
      </p>
      <h3>Is Elementor free?</h3>
      <p>
        Yes. The core Elementor plugin is free on WordPress.org and includes the drag-and-drop editor and basic widgets.
        Pro plans add the Theme Builder, more widgets, forms, popups and eCommerce features.
      </p>
      <h3>What’s the difference between Elementor Pro and Elementor One?</h3>
      <p>
        Pro plans give you the Pro editor features. Elementor One includes all Pro features plus a monthly pool of
        credits for AI, image optimization, accessibility fixes and email deliverability, on one site.
      </p>
      <h3>Does Elementor offer refunds?</h3>
      <p>Yes: a 30-day money-back guarantee on annual plans.</p>
      <h3>Should I choose Elementor, Divi or Astra?</h3>
      <p>
        It depends on how many sites you build and whether you want a free start. We compared prices, site limits and
        lock-in in <Link href="/blog/astra-vs-divi-vs-elementor">Astra vs Divi vs Elementor</Link>.
      </p>
    </>
  );
}

const guide: StoreGuide = {
  seoTitle: 'Elementor Deals & Pricing ({month}): Pro from $60/yr',
  seoDescription:
    'Current Elementor plans and official offers: free plugin, Pro from $60/year, Elementor One at $180/year, 30-day refund. Tips to pick the cheapest plan, checked against elementor.com.',
  checkedAt: '2026-12-28',
  aiAssisted: true,
  Content,
};

export default guide;

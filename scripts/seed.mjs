// Sinh dữ liệu MẪU (cửa hàng hư cấu, domain .example) vào src/data/sample/*.json.
// Chạy: node scripts/seed.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '../src/data/sample');

// Danh mục & sự kiện là file cấu hình sửa tay (src/data/*.json) — seed chỉ ĐỌC, không ghi đè.
const DATA = path.join(path.dirname(fileURLToPath(import.meta.url)), '../src/data');
const events = JSON.parse(fs.readFileSync(path.join(DATA, 'events.json'), 'utf8'));

// commission: percent = % mỗi đơn; recurring = % định kỳ hàng tháng; flat = USD mỗi đơn/lead
const P = (v) => ({ type: 'percent', value: v });
const R = (v) => ({ type: 'recurring', value: v });
const F = (v) => ({ type: 'flat', value: v });
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const S = (name, domain, color, cats, featured, commission, description) => ({
  id: slugify(name), slug: slugify(name), name, domain, logoColor: color,
  categoryIds: cats, featured, commission, description,
});

const stores = [
  // Beauty
  S('Lumen Skin', 'lumenskin.example', '#c2410c', ['beauty'], true, P(12), 'Clean skincare with dermatologist-tested formulas.'),
  S('Glow Theory', 'glowtheory.example', '#9d174d', ['beauty'], false, P(10), 'Makeup and haircare from indie brands.'),
  S('Dewdrop Lab', 'dewdroplab.example', '#db2777', ['beauty'], false, P(15), 'K-beauty body care sets and sheet masks.'),
  // Electronics
  S('Pixel Forge', 'pixelforge.example', '#5b21b6', ['electronics'], true, P(4), 'Laptops, monitors and accessories for gamers and creators.'),
  S('Circuit Hub', 'circuithub.example', '#0f766e', ['electronics', 'home'], false, P(6), 'Smart home devices, doorbells and security cameras.'),
  S('Wavelength Audio', 'wavelength.example', '#1d4ed8', ['electronics'], false, P(5), 'Earbuds, headphones and portable speakers.'),
  S('Console Corner', 'consolecorner.example', '#111827', ['electronics', 'toys'], false, P(3), 'Consoles, controllers and gaming bundles.'),
  // Fashion
  S('Northwind Apparel', 'northwind-apparel.example', '#1f3a5f', ['fashion'], true, P(8), 'Everyday basics and outerwear built to last.'),
  S('Velvet Lane', 'velvetlane.example', '#831843', ['fashion', 'beauty'], false, P(10), 'Occasion dresses, jewelry and accessories.'),
  S('Stride Shoes', 'strideshoes.example', '#374151', ['fashion', 'sports'], false, P(7), 'Running and lifestyle sneakers for every stride.'),
  // Home
  S('Hearth Living', 'hearthliving.example', '#92400e', ['home'], true, P(8), 'Furniture and decor with a warm, modern feel.'),
  S('Bloom & Root', 'bloomandroot.example', '#2f6b3a', ['home'], false, P(10), 'Indoor plants, planters and garden tools.'),
  S('Tidy Nest', 'tidynest.example', '#0e7490', ['home'], false, P(9), 'Storage, organization and kitchen gadgets.'),
  // Toys
  S('Brickyard Toys', 'brickyard.example', '#dc2626', ['toys'], true, P(5), 'Building sets, plush and collectibles for all ages.'),
  S('Spin Arena', 'spinarena.example', '#7c3aed', ['toys'], false, P(6), 'Battle tops, trading cards and collectible figures.'),
  // Grocery
  S('Crumb Kitchen', 'crumbkitchen.example', '#b45309', ['grocery'], true, F(25), 'Meal kits and pantry staples from local farms.'),
  S('Peak Fuel', 'peakfuel.example', '#15803d', ['grocery', 'sports'], false, P(12), 'Protein snacks and sports nutrition.'),
  // Software
  S('Cloudpeak Hosting', 'cloudpeak.example', '#2563eb', ['software'], true, F(100), 'Managed WordPress and cloud hosting with free migration.'),
  S('Draftly AI', 'draftly.example', '#4f46e5', ['software'], false, R(30), 'AI writing and design assistant for teams.'),
  S('ShieldLine VPN', 'shieldline.example', '#065f46', ['software'], false, R(35), 'Fast, no-logs VPN for every device.'),
  // Sports
  S('Trailhead Gear', 'trailheadgear.example', '#3f6212', ['sports'], false, P(8), 'Tents, packs and apparel for every season outdoors.'),
  // Travel
  S('Skyhop Travel', 'skyhop.example', '#0369a1', ['travel'], true, P(4), 'Flights, hotels and bundle deals across 120 countries.'),
  S('Harbor Stays', 'harborstays.example', '#1e40af', ['travel'], false, P(6), 'Boutique hotels and vacation rentals by the sea.'),
  // Pets
  S('Pawsome Supply', 'pawsome.example', '#be185d', ['pets'], false, P(8), 'Food, toys and vet-approved care for dogs and cats.'),
  S('Tailwag Treats', 'tailwag.example', '#a16207', ['pets', 'grocery'], false, P(10), 'Small-batch treats for picky pets.'),
];

// PRNG cố định để dữ liệu ổn định giữa các lần chạy
let seed = 42;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const pick = (a) => a[Math.floor(rnd() * a.length)];

const retail = [
  (p) => ({ type: 'code', discount: `${p}% OFF`, title: `${p}% off sitewide`, description: `Take ${p}% off your entire order. Some exclusions apply.` }),
  (p) => ({ type: 'code', discount: `${p}% OFF`, title: `${p}% off your first order`, description: `New customers save ${p}% when they sign up.` }),
  (p) => ({ type: 'code', discount: `$${p} OFF`, title: `$${p} off orders over $${p * 5}`, description: `Spend $${p * 5} or more and save $${p}.` }),
  () => ({ type: 'deal', discount: 'FREE SHIPPING', title: 'Free shipping on all orders', description: 'No minimum spend required for standard delivery.' }),
  (p) => ({ type: 'deal', discount: `UP TO ${p + 20}% OFF`, title: `Up to ${p + 20}% off clearance`, description: 'Shop end-of-season items at their lowest prices.' }),
  () => ({ type: 'code', discount: 'BOGO', title: 'Buy one, get one 50% off', description: 'Add two eligible items to your cart to unlock the offer.' }),
  (p) => ({ type: 'deal', discount: 'GIFT', title: 'Free gift with purchase', description: `Get a free gift on orders over $${p * 3}.` }),
];
const software = [
  (p) => ({ type: 'code', discount: `${p + 20}% OFF`, title: `${p + 20}% off annual plans`, description: 'Applies to the first year of any annual subscription.' }),
  () => ({ type: 'deal', discount: 'FREE TRIAL', title: '30-day free trial', description: 'Full access to every feature. Cancel anytime.' }),
  () => ({ type: 'code', discount: '$1', title: 'First month for $1', description: 'New accounts only. Renews at the standard monthly price.' }),
  (p) => ({ type: 'deal', discount: `${p + 30}% OFF`, title: `Save ${p + 30}% on 2-year plans`, description: 'Best value when you commit for two years.' }),
];
const grocery = [
  (p) => ({ type: 'code', discount: `${p + 30}% OFF`, title: `${p + 30}% off your first box`, description: 'New subscribers only. Applies to the first delivery.' }),
  () => ({ type: 'deal', discount: 'FREE DESSERT', title: 'Free dessert for life', description: 'Add a free dessert to every box while your subscription is active.' }),
  (p) => ({ type: 'code', discount: `$${p} OFF`, title: `$${p} off orders over $${p * 4}`, description: `Spend $${p * 4} on pantry items and save $${p}.` }),
];
const templatesFor = (s) =>
  s.categoryIds.includes('software') ? software : s.categoryIds[0] === 'grocery' ? grocery : retail;

// Gán sự kiện: ưu tiên Holiday (đang diễn ra), một phần BF/CM (đã qua), ít Back to School
const eventFor = () => {
  const r = rnd();
  return r < 0.3 ? 'holiday' : r < 0.4 ? 'cyber-monday' : r < 0.5 ? 'black-friday' : r < 0.53 ? 'back-to-school' : null;
};

const pct = [10, 15, 20, 25, 30, 35, 40];
const now = new Date('2026-12-09T00:00:00Z').getTime();
const DAY = 86400000;
const coupons = [];
let n = 1;
for (const s of stores) {
  const count = 4 + Math.floor(rnd() * 5);
  for (let i = 0; i < count; i++) {
    const p = pick(pct);
    const t = pick(templatesFor(s))(p);
    const event = eventFor();
    const ev = events.find((e) => e.id === event);
    const prefix = s.name.split(/\s|&/)[0].toUpperCase().slice(0, 5);
    coupons.push({
      id: `c${String(n++).padStart(4, '0')}`,
      storeId: s.id,
      ...t,
      code: t.type === 'code' ? `${prefix}${p}${pick(['', 'NOW', 'SAVE', 'NEW', 'VIP'])}` : null,
      event,
      verified: rnd() > 0.3,
      exclusive: i === 0 && rnd() > 0.4,
      usedCount: Math.floor(rnd() * 5000),
      lastSaving: t.type === 'code' ? `$${(5 + rnd() * 60).toFixed(2)}` : null,
      createdAt: new Date(now - Math.floor(rnd() * 30) * DAY - Math.floor(rnd() * 23) * 3600000).toISOString(),
      // Coupon gắn với sự kiện hết hạn khi sự kiện kết thúc (BF/CM đã hết hạn — dùng để test hiển thị "Expired")
      expiresAt: ev
        ? ev.endsAt
        : rnd() > 0.25 ? new Date(now + Math.floor(3 + rnd() * 60) * DAY).toISOString() : null,
    });
  }
}

const write = (f, d) => fs.writeFileSync(path.join(OUT, f), JSON.stringify(d, null, 2) + '\n');
write('stores.json', stores);
write('coupons.json', coupons);
console.log(`${stores.length} sample stores, ${coupons.length} sample coupons → ${OUT}`);

import Image from 'next/image';
import type { IStore } from '@/types/coupon';

const SIZES = {
  sm: { box: 'w-12 h-12 text-sm', px: 48 },
  md: { box: 'w-16 h-16 text-base', px: 64 },
  lg: { box: 'w-24 h-24 text-2xl', px: 96 },
};

// Có logoUrl → hiện logo thật trên nền trắng; không có → ô màu với chữ viết tắt.
export default function StoreLogo({ store, size = 'md' }: { store: IStore; size?: keyof typeof SIZES }) {
  const { box, px } = SIZES[size];

  if (store.logoUrl) {
    return (
      <div className={`${box} shrink-0 overflow-hidden rounded-xl border border-line bg-white p-1.5`}>
        <Image
          src={store.logoUrl}
          alt={`${store.name} logo`}
          width={px}
          height={px}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  const initials = store.name
    .split(/\s|&/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('');
  return (
    <div
      className={`${box} shrink-0 rounded-xl grid place-items-center font-display font-bold text-white tracking-tight shadow-inner`}
      style={{ backgroundColor: store.logoColor }}
      aria-hidden
    >
      {initials}
    </div>
  );
}

// Logo đầu cáo dạng hình học, dùng màu accent của theme.
export default function FoxMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="10" className="fill-accent" />
      {/* tai + mặt */}
      <path d="M8 9 L16 17 L24 17 L32 9 L31 24 L20 33 L9 24 Z" fill="#fff" />
      {/* lòng tai */}
      <path d="M11 13 L15 17.5 L11.5 19 Z M29 13 L25 17.5 L28.5 19 Z" className="fill-accent" />
      {/* má trắng / mặt cam */}
      <path d="M13 20 L20 25 L27 20 L26 24 L20 29 L14 24 Z" className="fill-accent" opacity="0.35" />
      {/* mắt + mũi */}
      <circle cx="15.5" cy="21" r="1.6" className="fill-ink" />
      <circle cx="24.5" cy="21" r="1.6" className="fill-ink" />
      <path d="M18.3 28 L21.7 28 L20 30.2 Z" className="fill-ink" />
    </svg>
  );
}

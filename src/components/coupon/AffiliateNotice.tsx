import Link from 'next/link';

// Công khai affiliate hiển thị NGAY cạnh nút "Get Deal" — bắt buộc theo FTC và điều khoản đối tác
// (vd Elementor: cấm dẫn người dùng sang trang của họ khi không có disclaimer hiển thị rõ).
export default function AffiliateNotice({ className = '' }: { className?: string }) {
  return (
    <p className={`text-xs text-muted ${className}`}>
      <strong className="font-semibold text-ink">Commissions earned:</strong> we may earn a commission when you buy
      through links on this page, at no extra cost to you.{' '}
      <Link href="/affiliate-disclosure" className="underline underline-offset-2 hover:text-ink">How this works</Link>
    </p>
  );
}

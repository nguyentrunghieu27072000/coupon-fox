import Footer from './Footer';
import Header from './Header';

// Khung chung của mọi trang: Header + nội dung + Footer
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

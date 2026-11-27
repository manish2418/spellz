import SiteHeader from '@/components/SiteHeader';
import Footer from '@/components/Footer';

export default function SiteShell({
  children,
  tone = 'cream',
}: {
  children: React.ReactNode;
  tone?: 'cream' | 'lilac';
}) {
  const background = tone === 'lilac' ? 'bg-[#F6F4FB]' : 'bg-[#FFFBF5]';

  return (
    <div className={`min-h-screen flex flex-col ${background} text-[#171153]`}>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

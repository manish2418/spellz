import Link from 'next/link';

interface CTASectionProps {
  title?: string;
  subtitle?: string;
}

export default function CTASection({
  title = 'Ready, set, spell!',
  subtitle = 'Start their first spelling adventure today.',
}: CTASectionProps) {
  return (
    <section className="relative w-full overflow-hidden bg-[#5B4CFF]">
      <div className="absolute inset-y-0 left-0 w-[22%] bg-[#4A3CF0]" aria-hidden />
      <div className="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-14 lg:py-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="text-4xl lg:text-[44px] font-bold text-white leading-tight">
              {title}
            </h2>
            <p className="mt-2 text-white/90 text-base lg:text-lg">{subtitle}</p>
          </div>

          <div className="flex flex-col items-start lg:items-end shrink-0">
            <Link
              href="/play"
              className="inline-flex items-center justify-center bg-[#F5A524] hover:bg-[#E89410] text-white font-semibold px-8 py-3 rounded-full transition-colors shadow-md"
            >
              Start Free
            </Link>
            <p className="mt-2 text-sm text-white/85">No signup needed.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

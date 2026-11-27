import Link from 'next/link';

export default function PricingCTA() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 pb-16">
      <div className="max-w-3xl mx-auto">
        <div className="bg-[#4F46E5] rounded-[28px] px-6 py-12 sm:px-12 text-center shadow-lg shadow-indigo-200/60">
          <h2 className="text-2xl sm:text-[32px] font-bold text-white leading-tight">
            Ready for joyful spelling progress?
          </h2>
          <p className="text-white/85 mt-3 mb-7 text-sm sm:text-base">
            Start your 7-day adventure today. 100% kid-safe and risk-free.
          </p>
          <Link
            href="/play"
            className="inline-flex items-center justify-center bg-[#F5A524] hover:bg-[#E89410] text-white font-semibold px-8 py-3 rounded-full transition-colors shadow-md"
          >
            Start Free
          </Link>
        </div>
      </div>
    </section>
  );
}

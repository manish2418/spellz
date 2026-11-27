import Link from 'next/link';

const plans = [
  {
    name: 'Monthly',
    price: '$9.40',
    period: '/ month',
    billingNote: 'Billed monthly',
    description: 'Flexible learning pace with freedom to pause anytime.',
    featured: false,
  },
  {
    name: 'Annual',
    price: '$5.64',
    period: '/ month',
    billingNote: 'Billed $67.68 yearly',
    description: 'Full year of story quests, diagnostic insights, and all 5 levels.',
    badge: 'Save 40% • Best Value',
    featured: true,
  },
];

export default function PricingCards() {
  return (
    <section className="w-full pt-8 pb-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl lg:text-[40px] font-bold text-[#171153] leading-tight mb-4">
            Little lessons. Big spelling wins.
          </h1>
          <p className="text-[#6B6578] max-w-md mx-auto">
            One simple plan. Unlimited spelling adventures. Choose what works best for your family.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 mb-6 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-[24px] bg-white p-6 sm:p-7 flex flex-col ${
                plan.featured
                  ? 'border-2 border-[#6D5EF5] shadow-[0_12px_40px_rgba(79,70,229,0.12)]'
                  : 'border border-[#E7E4F2] shadow-sm'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-[#F5A524] text-white text-xs font-semibold px-3.5 py-1 rounded-full whitespace-nowrap shadow-sm">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-bold text-[#171153]">{plan.name}</h3>
                {plan.featured ? (
                  <span className="w-7 h-7 rounded-full border border-[#E7E4F2] text-[#A39BB8] text-sm flex items-center justify-center">
                    i
                  </span>
                ) : (
                  <span className="w-7 h-7 rounded-md border border-[#E7E4F2] text-[#C4BED4]" aria-hidden>
                    ▢
                  </span>
                )}
              </div>

              <p className="text-sm text-[#6B6578] leading-relaxed min-h-[44px]">{plan.description}</p>

              <div className="mt-6 mb-1">
                <span className="text-[40px] leading-none font-bold text-[#2A1F8F]">{plan.price}</span>
                <span className="text-[#8B849C] ml-1">{plan.period}</span>
              </div>

              <p className={`text-sm mb-6 ${plan.featured ? 'text-[#22A06B] font-medium' : 'text-[#8B849C]'}`}>
                {plan.billingNote}
              </p>

              <Link
                href="/play"
                className={`mt-auto w-full py-3.5 rounded-full font-semibold text-center inline-flex items-center justify-center gap-2 transition-colors ${
                  plan.featured
                    ? 'bg-[#4F46E5] hover:bg-[#4338CA] text-white shadow-md shadow-indigo-200'
                    : 'bg-[#EEEAFE] hover:bg-[#E4DEFC] text-[#5B4CDB]'
                }`}
              >
                Choose {plan.name}
                <span aria-hidden>→</span>
              </Link>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <p className="text-sm text-[#6B6578] bg-white border border-[#EEEAF6] rounded-full px-5 py-2 shadow-sm">
            <span className="font-medium text-[#171153]">Both plans include:</span> Fun spelling adventures • Progress tracking • Multiple child profiles
          </p>
        </div>
      </div>
    </section>
  );
}

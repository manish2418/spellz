import Link from 'next/link';

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: 'Learn the trick',
    description: 'Discover spelling patterns.',
    bgColor: 'bg-green-50',
    iconColor: 'text-green-500',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
      </svg>
    ),
    title: 'Play with words',
    description: 'Listen. Tap. Spell.',
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-500',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: 'Show what you know',
    description: 'Complete fun spelling challenges.',
    bgColor: 'bg-amber-50',
    iconColor: 'text-amber-500',
  },
];

export default function Features() {
  return (
    <section className="w-full py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-16">
          {/* Left Content */}
          <div className="flex-1">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">
              Little lessons.
              <br />
              <span className="text-primary">Big spelling wins.</span>
            </h2>
            <p className="text-text-muted mb-8 max-w-sm">
              Just five minutes a day to discover spelling patterns, play with words, and build confidence—one little win at a time.
            </p>
            <Link
              href="/play"
              className="inline-flex items-center gap-2 bg-[#4F46E5] hover:bg-[#4338CA] text-white font-semibold px-6 py-3 rounded-full transition-colors shadow-md shadow-indigo-200"
            >
              Start Free
              <span aria-hidden>→</span>
            </Link>
          </div>

          {/* Feature Cards */}
          <div className="flex-1 w-full">
            <div className="bg-white rounded-[28px] border border-[#F0EBE3] shadow-sm p-4 sm:p-5 grid sm:grid-cols-3 gap-3">
              {features.map((feature) => (
                <div key={feature.title} className="rounded-2xl bg-[#FBF8F4] px-4 py-6 text-center">
                  <div className={`w-11 h-11 ${feature.bgColor} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                    <span className={feature.iconColor}>{feature.icon}</span>
                  </div>
                  <h3 className="font-semibold text-[#171153] mb-1">{feature.title}</h3>
                  <p className="text-sm text-[#6B6578] leading-snug">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

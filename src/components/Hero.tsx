import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="w-full pt-4 pb-12 lg:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Hero Image */}
          <div className="flex-1 relative">
            <div className="relative bg-cream rounded-3xl p-4 shadow-lg border-4 border-amber-100">
              {/* Level Badge */}
              <div className="absolute -top-3 right-4 bg-white rounded-full px-4 py-1.5 shadow-md flex items-center gap-2">
                <span className="text-accent-yellow">⭐</span>
                <span className="text-sm font-semibold text-foreground">Level 1 Adventure</span>
              </div>
              
              {/* Main Image */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src="/images/hero-vowels.png"
                  alt="Meet the Vowel Pals - Cute E and O characters holding hands"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              
              {/* Bottom Badge */}
              <div className="absolute -bottom-3 left-4 bg-white rounded-full px-4 py-2 shadow-md flex items-center gap-2">
                <span className="text-accent-yellow text-lg">✨</span>
                <span className="text-sm font-semibold text-foreground">Meet the Vowel Pals</span>
              </div>
            </div>
            
            {/* Decorative dot */}
            <div className="absolute -top-4 right-1/3 w-3 h-3 bg-accent-yellow rounded-full"></div>
          </div>

          {/* Hero Content */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
              Spelling is hard.
              <br />
              We made it <span className="text-primary">fun.</span>
            </h1>
            <p className="text-lg text-text-muted mb-8 max-w-md mx-auto lg:mx-0">
              Fun, five-minute adventures that help kids become confident spellers.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <Link
                href="/play"
                className="inline-flex items-center gap-2 bg-[#4F46E5] hover:bg-[#4338CA] text-white font-semibold px-7 py-3 rounded-full transition-colors shadow-md shadow-indigo-200"
              >
                Start Free
                <span aria-hidden>→</span>
              </Link>
            </div>
            
            <p className="mt-4 text-sm text-text-muted flex items-center gap-2 justify-center lg:justify-start">
              <svg className="w-4 h-4 text-accent-green" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              No signup needed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

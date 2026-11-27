'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/components/Logo';

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="w-full bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 items-center h-20">
          <Link href="/" className="justify-self-start" aria-label="Spellzy home">
            <Logo size={40} />
          </Link>

          <nav className="justify-self-center flex items-center gap-2">
            <Link
              href="/"
              className={`text-sm font-medium px-4 py-1.5 rounded-full transition-colors ${
                pathname === '/'
                  ? 'text-[#1B1533]'
                  : 'text-[#6B6578] hover:text-[#1B1533]'
              }`}
            >
              Home
            </Link>
            <Link
              href="/pricing"
              className={`text-sm font-semibold px-4 py-1.5 rounded-full transition-colors ${
                pathname === '/pricing'
                  ? 'bg-[#EEF0FF] text-[#4F46E5]'
                  : 'text-[#6B6578] hover:text-[#1B1533]'
              }`}
            >
              Pricing
            </Link>
          </nav>

          <Link
            href="/play"
            className="justify-self-end bg-[#F5A524] hover:bg-[#E89410] text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors shadow-sm"
          >
            Sign up
          </Link>
        </div>
      </div>
    </header>
  );
}

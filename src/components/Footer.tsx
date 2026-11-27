import Link from 'next/link';
import Logo from '@/components/Logo';

export default function Footer() {
  return (
    <footer className="w-full bg-transparent py-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-3">
          <Link href="/" className="justify-self-center sm:justify-self-start" aria-label="Spellzy home">
            <Logo size={32} wordClassName="font-display font-bold text-lg text-[#171153]" />
          </Link>
          <p className="text-sm text-[#8B849C] text-center">
            Copyright © 2025 Spellzy. All Rights Reserved.
          </p>
          <div className="flex items-center justify-center sm:justify-end gap-6">
            <Link href="/privacy" className="text-sm text-[#8B849C] hover:text-[#171153] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-sm text-[#8B849C] hover:text-[#171153] transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

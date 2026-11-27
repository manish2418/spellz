import { useId } from 'react';

interface LogoProps {
  size?: number;
  word?: boolean;
  wordClassName?: string;
  className?: string;
}

export function LogoMark({ size = 36, className = '' }: { size?: number; className?: string }) {
  const gradientId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={`shrink-0 ${className}`}
      aria-hidden
    >
      <defs>
        <linearGradient id={gradientId} x1="10" y1="6" x2="54" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6D5EF5" />
          <stop offset="1" stopColor="#3D35C4" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="58" height="58" rx="16" fill={`url(#${gradientId})`} />
      <rect x="3" y="3" width="58" height="58" rx="16" fill="none" stroke="white" strokeOpacity="0.18" />
      <path
        d="M43 21.5c0-5.2-4.6-8.5-11-8.5-6.6 0-11 3.4-11 8.2 0 8.6 22 5.2 22 14.2 0 5.2-4.8 8.6-11.2 8.6-6.2 0-11-3.2-11-8"
        fill="none"
        stroke="white"
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M48.5 11.2l1.15 2.7 2.85.35-2.15 1.9.65 2.8-2.5-1.5-2.5 1.5.65-2.8-2.15-1.9 2.85-.35 1.15-2.7z"
        fill="#F6C453"
      />
    </svg>
  );
}

export default function Logo({
  size = 36,
  word = true,
  wordClassName = 'font-display text-[22px] font-bold tracking-tight text-[#171153]',
  className = '',
}: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark size={size} />
      {word && (
        <span className={wordClassName}>
          Spell<span className="text-[#4F46E5]">zy</span>
        </span>
      )}
    </span>
  );
}

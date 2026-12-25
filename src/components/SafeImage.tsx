import { useState } from 'react';
import { Anchor } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
}

export function SafeImage({ src, alt, fallbackLabel, className = '' }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  // Automatically fix root-relative paths for GitHub Pages
  const fixedSrc = src.startsWith('/src/') ? `.${src}` : src;

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#E2E8F0] via-[#F1F5F9] to-[#CBD5E1] text-[#0C1B2A] p-6 text-center ${className}`}
      >
        <Anchor className="w-7 h-7 text-[#0C4A6E]" aria-hidden="true" />
        <span className="font-display text-lg font-semibold tracking-tight">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={fixedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

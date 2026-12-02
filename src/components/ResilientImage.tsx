import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'JejakHijau.eco',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EDF2EE] via-[#F4EFE6] to-[#E6DFD1] p-6 text-center text-[#3A5A46] ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C3D4C7] bg-white/80">
          <Leaf className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="font-display text-sm font-medium text-[#1F2C24]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

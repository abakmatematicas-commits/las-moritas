import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface SafeFoodImageProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeFoodImage({
  src,
  alt,
  aspectClassName = 'aspect-[4/3]',
  className = '',
  loading = 'lazy',
}: SafeFoodImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${aspectClassName} w-full rounded-2xl bg-lilac-surface border border-lilac-border flex flex-col items-center justify-center gap-3 p-6 text-center text-morita-muted ${className}`}
        role="img"
        aria-label={alt}
      >
        <Utensils className="w-8 h-8 text-morita" aria-hidden="true" />
        <span className="font-display text-lg font-semibold text-morita-ink">
          Las Moritas
        </span>
      </div>
    );
  }

  return (
    <div
      className={`${aspectClassName} w-full overflow-hidden rounded-2xl bg-lilac-surface ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
}

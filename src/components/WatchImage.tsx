import { useEffect, useState } from 'react';
import { Watch } from 'lucide-react';

interface WatchImageProps {
  src?: string;
  alt: string;
  brand: string;
  reference: string;
  sku: string;
  className?: string;
  compact?: boolean;
}

export function WatchImage({
  src,
  alt,
  brand,
  reference,
  sku,
  className = 'h-full w-full object-cover',
  compact = false,
}: WatchImageProps) {
  const [failed, setFailed] = useState(!src);

  useEffect(() => {
    setFailed(!src);
  }, [src]);

  if (failed || !src) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_35%,rgba(15,110,67,0.22),rgba(11,14,12,0.98)_75%)] p-4 text-center">
        <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4B886]/30 bg-[#121714]/90 text-[#D4B886]">
          <Watch className={compact ? 'h-5 w-5' : 'h-6 w-6'} />
        </div>
        {!compact && (
          <>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4B886]">
              {brand}
            </p>
            <p className="mt-1 line-clamp-1 font-display text-sm text-[#F2EFE7]">{reference}</p>
            <p className="mt-1 font-mono text-[9px] text-[#98A29C]">{sku}</p>
          </>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

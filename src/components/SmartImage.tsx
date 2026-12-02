import React, { useEffect, useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface SmartImageProps {
  src?: string;
  alt: string;
  className?: string;
  objectFit?: 'object-cover' | 'object-contain' | 'none';
  objectPosition?: 'object-top' | 'object-center' | 'object-bottom';
  fallbackLabel?: string;
  fallbackSublabel?: string;
  compact?: boolean;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  objectFit = 'object-cover',
  objectPosition = 'object-top',
  fallbackLabel,
  fallbackSublabel,
  compact = false,
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center text-center bg-gradient-to-br from-zinc-100 to-zinc-200/70 dark:from-zinc-800/70 dark:to-zinc-900/90 border border-dashed border-zinc-300 dark:border-zinc-700/80 text-zinc-400 dark:text-zinc-500 select-none ${className}`}
      >
        <ImageIcon className={compact ? 'w-5 h-5 mb-1 opacity-70' : 'w-6 h-6 mb-2 opacity-70'} />
        {fallbackLabel && (
          <span className={compact ? 'text-[11px] font-medium px-2' : 'text-xs font-medium px-3'}>
            {fallbackLabel}
          </span>
        )}
        {fallbackSublabel && !compact && (
          <span className="text-[11px] opacity-75 mt-0.5 px-3 font-mono">{fallbackSublabel}</span>
        )}
      </div>
    );
  }

  const fitClass = objectFit === 'none' ? '' : `${objectFit} ${objectPosition}`;

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${fitClass} ${className}`.trim()}
    />
  );
};
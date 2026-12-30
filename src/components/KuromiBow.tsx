import { useState } from 'react';
import { KUROMI_BOW_SRC } from '../data/emoticons';

interface KuromiBowProps {
  width?: number;
  className?: string;
}

/**
 * Renders the user's attached Kuromi skull bow image cropped tightly to the bow.
 * `mix-blend-multiply` sits directly on the outer span (without an isolated
 * drop-shadow wrapper) so the brightened neutral background turns completely
 * transparent over lilac, white, or pastel backdrops.
 */
export function KuromiBow({ width = 132, className = '' }: KuromiBowProps) {
  const [failed, setFailed] = useState(false);
  const height = Math.round(width * 0.56);

  if (failed) {
    return (
      <span
        className={`inline-block rounded-full bg-[#2E2638] px-4 py-1.5 text-xs font-medium text-[#F5B0D6] ${className}`}
      >
        ♡
      </span>
    );
  }

  return (
    <span
      className={`relative inline-block overflow-hidden select-none mix-blend-multiply ${className}`}
      style={{ width, height }}
    >
      <img
        src={KUROMI_BOW_SRC}
        alt="Kuromi black bow with pink skull"
        referrerPolicy="no-referrer"
        draggable={false}
        onError={() => setFailed(true)}
        className="pointer-events-none absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2"
        style={{
          width: `${Math.round(width * 1.15)}px`,
          height: 'auto',
          filter: 'brightness(1.16) contrast(1.08)',
        }}
      />
    </span>
  );
}

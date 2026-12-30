import { useState } from 'react';
import { Heart } from 'lucide-react';
import type { KuromiEmoticon } from '../data/emoticons';

interface KuromiStickerProps {
  emoticon: KuromiEmoticon;
  size?: number;
  interactive?: boolean;
  stickerBadge?: boolean;
  onCelebrate?: (emoticon: KuromiEmoticon) => void;
  className?: string;
}

export function KuromiSticker({
  emoticon,
  size = 64,
  interactive = true,
  stickerBadge = false,
  onCelebrate,
  className = '',
}: KuromiStickerProps) {
  const [failed, setFailed] = useState(false);
  const [bursting, setBursting] = useState(false);

  const imgWidthPct = emoticon.zoom * 100;
  const imgHeightPct = (emoticon.zoom / emoticon.aspectRatio) * 100;
  const leftPct = 50 - (emoticon.cx / 100) * imgWidthPct;
  const topPct = 50 - (emoticon.cy / 100) * imgHeightPct;

  const handleClick = () => {
    if (!interactive) return;
    setBursting(false);
    window.requestAnimationFrame(() => {
      setBursting(true);
      onCelebrate?.(emoticon);
    });
    window.setTimeout(() => setBursting(false), 680);
  };

  const danceClass = bursting ? 'dance-burst' : `dance-${emoticon.dance}`;

  const visual = (
    <span
      className={`relative block overflow-hidden transition-transform duration-200 ${
        stickerBadge
          ? 'rounded-full border-2 border-white bg-white shadow-[0_10px_22px_-10px_rgba(46,38,56,0.28)] ring-1 ring-[#DDD0EE]'
          : 'rounded-2xl'
      } ${interactive ? 'group-hover:scale-110 group-active:scale-95' : ''}`}
      style={{
        width: size,
        height: size,
      }}
    >
      {failed ? (
        <span className="flex h-full w-full items-center justify-center rounded-full bg-[#F3E9FA] text-[#DF6FAE]">
          <Heart className="h-1/2 w-1/2 fill-current" />
        </span>
      ) : (
        <img
          src={emoticon.src}
          alt={emoticon.label}
          referrerPolicy="no-referrer"
          draggable={false}
          onError={() => setFailed(true)}
          className={`pointer-events-none absolute max-w-none select-none ${
            stickerBadge ? '' : 'mix-blend-multiply'
          }`}
          style={{
            width: `${imgWidthPct}%`,
            height: `${imgHeightPct}%`,
            left: `${leftPct}%`,
            top: `${topPct}%`,
            filter: 'contrast(1.04) brightness(1.03)',
          }}
        />
      )}
    </span>
  );

  if (!interactive) {
    return (
      <span
        className={`inline-flex items-center justify-center ${danceClass} ${className}`}
        style={{ animationDelay: `${emoticon.delaySec}s` }}
        title={emoticon.label}
      >
        {visual}
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Make ${emoticon.label} Kuromi dance`}
      title={`${emoticon.label}: ${emoticon.moodNote}`}
      className={`group relative inline-flex items-center justify-center rounded-2xl p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2638] ${className}`}
    >
      <span
        className={danceClass}
        style={{
          animationDelay: bursting ? '0s' : `${emoticon.delaySec}s`,
        }}
      >
        {visual}
      </span>
    </button>
  );
}

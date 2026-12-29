import { useState } from 'react';
import { Heart } from 'lucide-react';
import type { LoopyEmoticon } from '../data/emoticons';

interface LoopyStickerProps {
  emoticon: LoopyEmoticon;
  size?: number;
  interactive?: boolean;
  animated?: boolean;
  showLabel?: boolean;
  onCelebrate?: (emoticon: LoopyEmoticon) => void;
  className?: string;
}

export function LoopySticker({
  emoticon,
  size = 76,
  interactive = true,
  animated = true,
  showLabel = false,
  onCelebrate,
  className = '',
}: LoopyStickerProps) {
  const [failed, setFailed] = useState(false);
  const [bursting, setBursting] = useState(false);

  const imgWidthPct = emoticon.zoom * 100;
  const imgHeightPct = (emoticon.zoom / emoticon.aspectRatio) * 100;
  const leftPct = 50 - (emoticon.cx / 100) * imgWidthPct;
  const topPct = 50 - (emoticon.cy / 100) * imgHeightPct;

  const handleClick = () => {
    if (!interactive) return;
    setBursting(false);
    // Allow CSS pop-spin keyframe to restart on repeated taps
    window.requestAnimationFrame(() => {
      setBursting(true);
      onCelebrate?.(emoticon);
    });
    window.setTimeout(() => setBursting(false), 680);
  };

  const danceClass = bursting ? 'dance-burst' : animated ? `dance-${emoticon.dance}` : '';

  const frame = (
    <span
      className={`relative block overflow-hidden rounded-full border-[3px] border-white shadow-[0_10px_24px_-10px_rgba(120,38,76,0.34)] transition-transform duration-200 ${
        interactive ? 'group-hover:scale-105 group-active:scale-95' : ''
      }`}
      style={{
        width: size,
        height: size,
        backgroundColor: emoticon.bgTint,
        boxShadow: `0 0 0 2px ${emoticon.ringColor}40, 0 10px 22px -10px rgba(120,38,76,0.32)`,
      }}
    >
      {failed ? (
        <span className="flex h-full w-full items-center justify-center text-[#A62C5C]">
          <Heart className="h-1/2 w-1/2 fill-current opacity-80" />
        </span>
      ) : (
        <img
          src={emoticon.src}
          alt={emoticon.label}
          referrerPolicy="no-referrer"
          draggable={false}
          onError={() => setFailed(true)}
          className="pointer-events-none absolute max-w-none select-none"
          style={{
            width: `${imgWidthPct}%`,
            height: `${imgHeightPct}%`,
            left: `${leftPct}%`,
            top: `${topPct}%`,
            transformOrigin: `${emoticon.cx}% ${emoticon.cy}%`,
            transform: `rotate(${emoticon.rotateDeg}deg)`,
          }}
        />
      )}
    </span>
  );

  if (!interactive) {
    return (
      <span
        className={`inline-flex flex-col items-center ${danceClass} ${className}`}
        style={{ animationDelay: `${emoticon.delaySec}s` }}
        title={emoticon.label}
      >
        {frame}
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Make ${emoticon.label} Loopy dance — ${emoticon.moodNote}`}
      title={`${emoticon.label}: ${emoticon.moodNote}`}
      className={`group relative inline-flex flex-col items-center gap-1.5 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A62C5C] ${className}`}
    >
      <span
        className={danceClass}
        style={{
          animationDelay: bursting ? '0s' : `${emoticon.delaySec}s`,
        }}
      >
        {frame}
      </span>
      {showLabel && (
        <span className="whitespace-nowrap text-[11px] font-medium tracking-tight text-[#5E2D43]">
          {emoticon.label}
        </span>
      )}
    </button>
  );
}

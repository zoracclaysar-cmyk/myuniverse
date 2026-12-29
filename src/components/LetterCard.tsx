import { useState } from 'react';
import {
  Check,
  Heart,
  Image as ImageIcon,
  Mail,
  Pill,
  RefreshCw,
} from 'lucide-react';
import {
  LOOPY_EMOTICONS,
  LOOPY_PORTRAIT_SRC,
  MAIN_MESSAGE,
  type LoopyEmoticon,
} from '../data/emoticons';
import type { LoopPatternDefinition } from '../utils/patterns';
import { LoopySticker } from './LoopySticker';

interface LetterCardProps {
  pattern: LoopPatternDefinition;
  openCount: number;
  takenToday: boolean;
  careStreak: number;
  onToggleMedicine: () => void;
  onSealAndReopen: () => void;
  onNextPattern: () => void;
  onOpenGallery: () => void;
  onEmoticonCelebrate: (emoticon: LoopyEmoticon) => void;
}

export function LetterCard({
  pattern,
  openCount,
  takenToday,
  careStreak,
  onToggleMedicine,
  onSealAndReopen,
  onNextPattern,
  onOpenGallery,
  onEmoticonCelebrate,
}: LetterCardProps) {
  const [whisper, setWhisper] = useState<string>(
    'Tap any dancing Loopy for a little cheer!'
  );
  const [portraitFailed, setPortraitFailed] = useState(false);

  const handleEmoticonClick = (emoticon: LoopyEmoticon) => {
    setWhisper(`${emoticon.label}: “${emoticon.moodNote}”`);
    onEmoticonCelebrate(emoticon);
  };

  // Every single Loopy emoticon (all 8) dances prominently around the stationery card:
  // 4 crowning the top edge + 4 cheering along the bottom edge with crisp labels!
  const topEmoticons = LOOPY_EMOTICONS.slice(0, 4);
  const bottomEmoticons = LOOPY_EMOTICONS.slice(4, 8);

  return (
    <article
      aria-label="Opened Loopy love letter"
      data-testid="letter-card"
      className="animate-letter-emerge relative z-10 w-full max-w-[800px] px-4 py-2"
    >
      {/* Top Dancing Loopy Parade (Emoticons 1–4) */}
      <div
        aria-label="Top dancing Loopy emoticons"
        data-testid="top-emoticon-parade"
        className="mb-[-26px] grid grid-cols-4 justify-items-center gap-1.5 px-1 sm:mb-[-34px] sm:flex sm:items-end sm:justify-center sm:gap-9 sm:px-2"
      >
        {topEmoticons.map((emoticon) => (
          <div key={emoticon.id} className="relative z-20 scale-[0.82] sm:scale-100">
            <LoopySticker
              emoticon={emoticon}
              size={72}
              onCelebrate={handleEmoticonClick}
            />
          </div>
        ))}
      </div>

      {/* Main Cotton Stationery Card */}
      <div
        className="relative overflow-hidden rounded-[28px] border bg-[#FFFCFD]/96 px-6 pb-12 pt-13 shadow-[0_28px_64px_-28px_rgba(120,38,76,0.28)] sm:px-11 sm:pb-14 sm:pt-14"
        style={{
          borderColor: `${pattern.palette.strokePrimary}58`,
        }}
      >
        {/* Subtle decorative looping divider at top of stationery */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 28"
          className="mx-auto mb-3 h-4 w-48 sm:w-60"
          fill="none"
        >
          <path
            d="M12,14 C55,2 95,26 140,14 C185,2 225,26 270,14 C315,2 355,26 400,14 C445,2 485,26 530,14 C555,8 575,18 588,14"
            stroke={pattern.palette.strokePrimary}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="10 6"
          />
        </svg>

        {/* Quiet unboxed metadata line */}
        <p className="text-center text-xs font-medium text-[#7A495F]">
          <span>Pattern {String(pattern.index).padStart(2, '0')} · {pattern.name}</span>
          <span aria-hidden="true" className="mx-2 text-[#C893AA]">·</span>
          <span className="tabular-nums">Open #{openCount}</span>
        </p>

        {/* Primary Love Message + Inline Keepsake Portrait */}
        <div className="mt-5 flex flex-col items-center gap-6 md:flex-row md:items-center md:justify-center md:gap-9">
          {/* Winking Heart Loopy Keepsake Frame */}
          <button
            type="button"
            onClick={onOpenGallery}
            aria-label="View full Loopy keepsake photos"
            className="group relative shrink-0 -rotate-2 rounded-2xl border border-[#F0CCD9] bg-white p-2 shadow-[0_14px_30px_-16px_rgba(120,38,76,0.34)] transition-transform duration-300 hover:rotate-0 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A62C5C]"
          >
            <div className="relative h-36 w-28 overflow-hidden rounded-xl bg-[#FFE3EE] sm:h-44 sm:w-32">
              {portraitFailed ? (
                <div className="flex h-full w-full items-center justify-center text-[#A62C5C]">
                  <Heart className="h-8 w-8 fill-current" />
                </div>
              ) : (
                <img
                  src={LOOPY_PORTRAIT_SRC}
                  alt="Winking Loopy making a finger heart"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              )}
            </div>
            <span className="mt-1.5 flex items-center justify-center gap-1 text-[11px] font-medium text-[#6B3A50]">
              <ImageIcon className="h-3 w-3 shrink-0" />
              <span>View photos</span>
            </span>
          </button>

          {/* Main Heartfelt Message */}
          <div className="flex max-w-[460px] flex-col items-center text-center md:items-start md:text-left">
            <h1 className="font-display text-balance text-[clamp(1.7rem,3.1vw,2.45rem)] font-semibold leading-[1.22] tracking-tight text-[#4A1D32]">
              “{MAIN_MESSAGE}”
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-[#6E3D53]">
              Every single Loopy showed up to dance for you today.
              Drink water, smile wide, and always remember how loved you are.
            </p>

            {/* Interactive mood whisper from clicked Loopy */}
            <p
              aria-live="polite"
              className="mt-2.5 text-xs font-medium text-[#9A2E5A]"
            >
              {whisper}
            </p>

            {/* Daily Medicine Keepsake Check */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <button
                type="button"
                onClick={onToggleMedicine}
                aria-pressed={takenToday}
                className={`inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full px-5 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62C5C] ${
                  takenToday
                    ? 'bg-[#2E7D5E] text-white shadow-sm hover:bg-[#25674D]'
                    : 'bg-[#FBE4EE] text-[#8D224C] hover:bg-[#F7CFE0]'
                }`}
              >
                {takenToday ? (
                  <>
                    <Check className="h-4 w-4 shrink-0" />
                    <span>Medicine Taken Today</span>
                  </>
                ) : (
                  <>
                    <Pill className="h-4 w-4 shrink-0" />
                    <span>I Took My Medicine</span>
                  </>
                )}
              </button>

              {careStreak > 0 && (
                <span className="animate-stamp-pop text-xs font-medium text-[#5A3244] tabular-nums">
                  {careStreak} {careStreak === 1 ? 'day' : 'days'} cared for
                </span>
              )}
            </div>
          </div>
        </div>

        {/* All 8 emoticon name whisper row */}
        <p className="mt-6 border-t border-[#F4D9E4] pt-4 text-center text-[11px] font-medium text-[#7A495F]">
          {LOOPY_EMOTICONS.map((e, i) => (
            <span key={e.id}>
              {e.label}
              {i < LOOPY_EMOTICONS.length - 1 && (
                <span aria-hidden="true" className="mx-1.5 text-[#D19BB2]">·</span>
              )}
            </span>
          ))}
        </p>
      </div>

      {/* Bottom Dancing Loopy Parade (Emoticons 5–8) */}
      <div
        aria-label="Bottom dancing Loopy emoticons"
        data-testid="bottom-emoticon-parade"
        className="mt-[-30px] grid grid-cols-4 justify-items-center gap-1.5 px-1 sm:mt-[-34px] sm:flex sm:items-start sm:justify-center sm:gap-9 sm:px-2"
      >
        {bottomEmoticons.map((emoticon) => (
          <div key={`bot-${emoticon.id}`} className="relative z-20 scale-[0.82] sm:scale-100">
            <LoopySticker
              emoticon={emoticon}
              size={72}
              onCelebrate={handleEmoticonClick}
            />
          </div>
        ))}
      </div>

      {/* Bottom Actions */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onSealAndReopen}
          className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-[#A62C5C] px-6 text-sm font-medium text-white shadow-[0_12px_24px_-10px_rgba(166,44,92,0.52)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#8D224C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62C5C]"
        >
          <Mail className="h-4 w-4 shrink-0" />
          <span>Seal &amp; Reopen</span>
        </button>

        <button
          type="button"
          onClick={onNextPattern}
          className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full border border-[#E5B8CB] bg-[#FFFCFD]/95 px-5 text-sm font-medium text-[#5A263D] shadow-sm transition-all duration-200 hover:border-[#D48EA9] hover:bg-[#FFF0F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62C5C]"
        >
          <RefreshCw className="h-4 w-4 shrink-0" />
          <span>New Swirl Pattern</span>
        </button>
      </div>
    </article>
  );
}

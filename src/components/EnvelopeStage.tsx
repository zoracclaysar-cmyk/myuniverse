import { Heart, MailOpen } from 'lucide-react';
import {
  LOOPY_EMOTICONS,
  LOOPY_MOON_COLLAGE_SRC,
} from '../data/emoticons';
import type { LoopPatternDefinition } from '../utils/patterns';
import { LoopySticker } from './LoopySticker';

interface EnvelopeStageProps {
  isOpening: boolean;
  pattern: LoopPatternDefinition;
  nextPatternName: string;
  openCount: number;
  onOpen: () => void;
}

export function EnvelopeStage({
  isOpening,
  pattern,
  nextPatternName,
  openCount,
  onOpen,
}: EnvelopeStageProps) {
  const winkingLoopy = LOOPY_EMOTICONS[0];
  const orbitingPreviews = LOOPY_EMOTICONS.slice(1, 5);

  return (
    <section
      aria-label="Sealed Loopy love envelope"
      className="relative flex w-full max-w-[680px] flex-col items-center px-4 py-6 sm:py-10"
    >
      {/* Delicate floating mini Loopy companions peeking around the envelope */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block"
      >
        <div className="absolute -left-2 top-12 md:-left-8">
          <LoopySticker emoticon={orbitingPreviews[0]} size={62} interactive={false} />
        </div>
        <div className="absolute -right-2 top-10 md:-right-8">
          <LoopySticker emoticon={orbitingPreviews[1]} size={60} interactive={false} />
        </div>
        <div className="absolute -left-1 bottom-28 md:-left-6">
          <LoopySticker emoticon={orbitingPreviews[2]} size={58} interactive={false} />
        </div>
        <div className="absolute -right-1 bottom-28 md:-right-6">
          <LoopySticker emoticon={orbitingPreviews[3]} size={62} interactive={false} />
        </div>
      </div>

      {/* Main 3D Envelope */}
      <button
        type="button"
        onClick={onOpen}
        disabled={isOpening}
        aria-label="Open Envelope to read message and reveal a new looping pattern"
        className={`perspective-stage group relative block w-full max-w-[490px] rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#A62C5C] ${
          isOpening ? '' : 'envelope-float'
        }`}
      >
        <span className="relative block aspect-[1.52/1] w-full overflow-visible rounded-2xl shadow-[0_28px_60px_-24px_rgba(125,38,76,0.34)] transition-transform duration-300 group-hover:scale-[1.018] group-active:scale-[0.99]">
          {/* Envelope Back Interior */}
          <span
            className="absolute inset-0 rounded-2xl border border-[#F0C2D3]"
            style={{
              background:
                'linear-gradient(155deg, #FBE2EC 0%, #F7CEDE 55%, #F2BCD2 100%)',
            }}
          />

          {/* Subtle Inner Stationery Card Peeking Up While Opening */}
          <span
            className={`absolute inset-x-[6%] bottom-[8%] top-[10%] flex flex-col items-center justify-center rounded-xl border border-[#F1D5DF] bg-[#FFFCFD] px-6 text-center shadow-sm transition-transform duration-700 ${
              isOpening
                ? '-translate-y-16 scale-[1.02] opacity-100'
                : 'translate-y-2 opacity-90'
            }`}
          >
            <span className="font-display text-lg text-[#4A1D32] sm:text-xl">
              Hi Love,
            </span>
            <span className="mt-1 text-xs text-[#75445A]">
              a little note with dancing Loopys…
            </span>
          </span>

          {/* Envelope Front Left, Right, and Bottom Folds */}
          <span className="absolute inset-0 overflow-hidden rounded-2xl">
            <svg
              viewBox="0 0 490 322"
              className="h-full w-full"
              preserveAspectRatio="none"
            >
              {/* Left side fold */}
              <polygon
                points="0,0 245,168 0,322"
                fill="#FCE7EF"
                stroke="#ECC0D1"
                strokeWidth="1"
              />
              {/* Right side fold */}
              <polygon
                points="490,0 245,168 490,322"
                fill="#FADEE9"
                stroke="#ECC0D1"
                strokeWidth="1"
              />
              {/* Bottom triangle pocket */}
              <polygon
                points="0,322 245,148 490,322"
                fill="#FFF4F8"
                stroke="#EAB9CC"
                strokeWidth="1.2"
              />
              {/* Subtle swirling ribbon embroidery hugging the very bottom edge */}
              <path
                d="M30,308 C110,296 175,316 245,308 C315,300 380,316 460,308"
                fill="none"
                stroke={pattern.palette.strokePrimary}
                strokeWidth="1.8"
                strokeDasharray="6 6"
                strokeLinecap="round"
                opacity="0.55"
              />
            </svg>
          </span>

          {/* Postage Stamp on Bottom-Right Pocket Corner (unobstructed pink moon collage) */}
          <span
            aria-hidden="true"
            className={`absolute bottom-4 right-4 z-30 flex h-12 w-9 rotate-3 flex-col items-center justify-center rounded-[4px] border-2 border-dashed border-[#E49AB6] bg-[#FFFCFD] p-0.5 shadow-md transition-opacity duration-300 sm:bottom-5 sm:right-5 sm:h-[74px] sm:w-[56px] sm:p-1 ${
              isOpening ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <img
              src={LOOPY_MOON_COLLAGE_SRC}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full rounded-[2px] object-cover object-right"
            />
          </span>

          {/* Top Triangular Flap (rotates open on click) */}
          <span
            className="envelope-flap-transition preserve-3d absolute inset-x-0 top-0 z-20 h-[59%] w-full origin-top"
            style={{
              transform: isOpening ? 'rotateX(176deg)' : 'rotateX(0deg)',
              opacity: isOpening ? 0.3 : 1,
            }}
          >
            <svg
              viewBox="0 0 490 190"
              className="h-full w-full drop-shadow-[0_10px_14px_rgba(148,58,95,0.12)]"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="flapGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFF7FA" />
                  <stop offset="100%" stopColor="#FADCE8" />
                </linearGradient>
              </defs>
              <path
                d="M0,12 Q0,0 12,0 L478,0 Q490,0 490,12 L259,180 Q245,190 231,180 Z"
                fill="url(#flapGrad)"
                stroke="#EAB9CC"
                strokeWidth="1.2"
              />
              <path
                d="M42,20 L245,165 L448,20"
                fill="none"
                stroke={pattern.palette.strokeSecondary}
                strokeWidth="1.4"
                strokeDasharray="6 6"
                opacity="0.55"
              />
            </svg>
          </span>

          {/* Center Wax Seal Medallion featuring Winking Heart Loopy */}
          <span
            className={`absolute left-1/2 top-[43%] z-30 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 sm:top-[51%] ${
              isOpening
                ? 'scale-75 -translate-y-14 opacity-0'
                : 'scale-100 opacity-100'
            }`}
          >
            <span className="relative flex h-[76px] w-[76px] items-center justify-center rounded-full bg-[#A62C5C] shadow-[0_12px_28px_-6px_rgba(128,28,67,0.52)] ring-4 ring-white/95 sm:h-[106px] sm:w-[106px]">
              <span className="flex scale-[0.78] sm:scale-100">
                <LoopySticker
                  emoticon={winkingLoopy}
                  size={88}
                  interactive={false}
                  animated={false}
                />
              </span>
              <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#A62C5C] shadow-md sm:h-7 sm:w-7">
                <Heart className="h-3 w-3 fill-current sm:h-3.5 sm:w-3.5" />
              </span>
            </span>
          </span>

          {/* Subtle Address Label */}
          <span
            className={`absolute inset-x-0 bottom-5 z-20 flex flex-col items-center justify-center text-center transition-opacity duration-300 sm:bottom-7 ${
              isOpening ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <span className="font-display text-base font-medium tracking-tight text-[#4A1D32] sm:text-xl">
              For My Love
            </span>
            <span className="mt-0.5 text-[11px] text-[#6B3A50] sm:text-xs">
              Tap the seal to open
            </span>
          </span>
        </span>
      </button>

      {/* Primary Action & Quiet Pattern Note */}
      <div className="mt-8 flex flex-col items-center gap-3 text-center">
        <button
          type="button"
          onClick={onOpen}
          disabled={isOpening}
          className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-[#A62C5C] px-7 text-sm font-medium text-white shadow-[0_12px_24px_-10px_rgba(166,44,92,0.58)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#8D224C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A62C5C] disabled:opacity-70"
        >
          <MailOpen className="h-4 w-4 shrink-0" />
          <span>{isOpening ? 'Opening...' : 'Open Envelope'}</span>
        </button>

        <p className="text-xs text-[#6B3A50]">
          <span>{openCount === 0 ? 'First swirl ready' : `Opened ${openCount} ${openCount === 1 ? 'time' : 'times'}`}</span>
          <span aria-hidden="true" className="mx-2 text-[#B87D96]">·</span>
          <span>Next pattern: {nextPatternName}</span>
        </p>
      </div>
    </section>
  );
}

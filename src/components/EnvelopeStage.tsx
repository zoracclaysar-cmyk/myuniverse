import { MailOpen } from 'lucide-react';
import { KUROMI_EMOTICONS } from '../data/emoticons';
import type { LoopPatternDefinition } from '../utils/patterns';
import { KuromiBow } from './KuromiBow';
import { KuromiSticker } from './KuromiSticker';

interface EnvelopeStageProps {
  isOpening: boolean;
  pattern: LoopPatternDefinition;
  openCount: number;
  onOpen: () => void;
}

export function EnvelopeStage({
  isOpening,
  pattern,
  openCount,
  onOpen,
}: EnvelopeStageProps) {
  const cornerPeekers = [
    KUROMI_EMOTICONS[0],
    KUROMI_EMOTICONS[2],
    KUROMI_EMOTICONS[4],
    KUROMI_EMOTICONS[8],
  ];

  return (
    <section
      aria-label="Sealed Kuromi envelope"
      className="relative flex w-full max-w-[680px] flex-col items-center px-4 py-6 sm:py-10"
    >
      {/* Subtle floating Kuromi peekers on desktop */}
      <div aria-hidden="true" className="pointer-events-none hidden sm:block">
        <div className="absolute -left-2 top-12 md:-left-9">
          <KuromiSticker emoticon={cornerPeekers[0]} size={66} interactive={false} stickerBadge={true} />
        </div>
        <div className="absolute -right-2 top-10 md:-right-9">
          <KuromiSticker emoticon={cornerPeekers[1]} size={68} interactive={false} stickerBadge={true} />
        </div>
        <div className="absolute -left-2 bottom-28 md:-left-8">
          <KuromiSticker emoticon={cornerPeekers[2]} size={66} interactive={false} stickerBadge={true} />
        </div>
        <div className="absolute -right-2 bottom-28 md:-right-8">
          <KuromiSticker emoticon={cornerPeekers[3]} size={66} interactive={false} stickerBadge={true} />
        </div>
      </div>

      {/* Main 3D Kuromi Envelope */}
      <button
        type="button"
        onClick={onOpen}
        disabled={isOpening}
        aria-label="Open Envelope"
        className={`perspective-stage group relative block w-full max-w-[490px] rounded-[20px] text-left focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#2E2638] ${
          isOpening ? '' : 'envelope-float'
        }`}
      >
        <span className="relative block aspect-[1.52/1] w-full overflow-visible rounded-[20px] shadow-[0_28px_60px_-24px_rgba(46,38,56,0.38)] transition-transform duration-300 group-hover:scale-[1.018] group-active:scale-[0.99]">
          {/* Envelope Back Interior */}
          <span
            className="absolute inset-0 rounded-[20px] border border-[#2E2638]/25"
            style={{
              background:
                'linear-gradient(155deg, #3A3147 0%, #2B2335 100%)',
            }}
          />

          {/* Inner Crisp White Letter Card Peeking Up While Opening */}
          <span
            className={`absolute inset-x-[6%] bottom-[8%] top-[10%] flex flex-col items-center justify-center rounded-xl border border-[#DFD2EE] bg-white px-6 text-center shadow-sm transition-transform duration-700 ${
              isOpening
                ? '-translate-y-16 scale-[1.02] opacity-100'
                : 'translate-y-2 opacity-90'
            }`}
          >
            <span className="font-display text-lg text-[#2B2333] sm:text-xl">
              Hi My Love Ruemi,
            </span>
          </span>

          {/* Envelope Front Left, Right, and Bottom Folds */}
          <span className="absolute inset-0 overflow-hidden rounded-[20px]">
            <svg
              viewBox="0 0 490 322"
              className="h-full w-full"
              preserveAspectRatio="none"
            >
              {/* Left side fold */}
              <polygon
                points="0,0 245,168 0,322"
                fill="#EAE1F5"
                stroke="#C9B7DF"
                strokeWidth="1.2"
              />
              {/* Right side fold */}
              <polygon
                points="490,0 245,168 490,322"
                fill="#E3D7F1"
                stroke="#C9B7DF"
                strokeWidth="1.2"
              />
              {/* Bottom triangle pocket */}
              <polygon
                points="0,322 245,148 490,322"
                fill="#F7F2FC"
                stroke="#C7B4DE"
                strokeWidth="1.3"
              />
              {/* Crisp charcoal & pink Kuromi edge trim */}
              <path
                d="M12,312 L478,312"
                fill="none"
                stroke="#2E2638"
                strokeWidth="2.5"
                opacity="0.16"
              />
              <path
                d="M36,304 C120,294 180,312 245,304 C310,296 370,312 454,304"
                fill="none"
                stroke={pattern.palette.strokeSecondary}
                strokeWidth="1.8"
                strokeDasharray="6 6"
                strokeLinecap="round"
                opacity="0.58"
              />
            </svg>
          </span>

          {/* Top Triangular Flap (rotates open on click) */}
          <span
            className="envelope-flap-transition preserve-3d absolute inset-x-0 top-0 z-20 h-[59%] w-full origin-top"
            style={{
              transform: isOpening ? 'rotateX(176deg)' : 'rotateX(0deg)',
              opacity: isOpening ? 0.28 : 1,
            }}
          >
            <svg
              viewBox="0 0 490 190"
              className="h-full w-full drop-shadow-[0_10px_14px_rgba(46,38,56,0.14)]"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="kuromiFlapGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#EDE4F7" />
                </linearGradient>
              </defs>
              <path
                d="M0,14 Q0,0 14,0 L476,0 Q490,0 490,14 L259,180 Q245,190 231,180 Z"
                fill="url(#kuromiFlapGrad)"
                stroke="#2E2638"
                strokeWidth="1.6"
                strokeOpacity="0.24"
              />
              {/* Delicate pink dashed stitching inside flap */}
              <path
                d="M38,16 L245,166 L452,16"
                fill="none"
                stroke="#DF6FAE"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                opacity="0.55"
              />
            </svg>
          </span>

          {/* Center Kuromi Skull Bow Seal (blends cleanly onto flap) */}
          <span
            className={`absolute left-1/2 top-[47%] z-30 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 mix-blend-multiply ${
              isOpening
                ? 'scale-75 -translate-y-14 opacity-0'
                : 'scale-100 opacity-100'
            }`}
          >
            <KuromiBow width={136} />
          </span>

          {/* Minimal Address Label */}
          <span
            className={`absolute inset-x-0 bottom-5 z-20 flex flex-col items-center justify-center text-center transition-opacity duration-300 sm:bottom-7 ${
              isOpening ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <span className="font-display text-base font-medium tracking-tight text-[#2B2333] sm:text-xl">
              For My Love
            </span>
          </span>
        </span>
      </button>

      {/* Clean Single Primary Action */}
      <div className="mt-8 flex flex-col items-center gap-2.5 text-center">
        <button
          type="button"
          onClick={onOpen}
          disabled={isOpening}
          className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-[#2E2638] px-7 text-sm font-medium text-white shadow-[0_12px_26px_-10px_rgba(46,38,56,0.48)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E1826] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E2638] disabled:opacity-70"
        >
          <MailOpen className="h-4 w-4 shrink-0 text-[#F29BC9]" />
          <span>{isOpening ? 'Opening...' : 'Open Envelope'}</span>
        </button>

        {openCount > 0 && (
          <p className="text-xs text-[#6B5B7A] tabular-nums">
            Opened {openCount} {openCount === 1 ? 'time' : 'times'}
          </p>
        )}
      </div>
    </section>
  );
}

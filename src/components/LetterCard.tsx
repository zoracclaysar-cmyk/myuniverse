import { useState } from 'react';
import { Mail, RefreshCw } from 'lucide-react';
import {
  KUROMI_EMOTICONS,
  MESSAGE_BODY,
  MESSAGE_GREETING,
  MESSAGE_SIGN_OFF,
  type KuromiEmoticon,
} from '../data/emoticons';
import type { LoopPatternDefinition } from '../utils/patterns';
import { KuromiBow } from './KuromiBow';
import { KuromiSticker } from './KuromiSticker';

interface LetterCardProps {
  pattern: LoopPatternDefinition;
  onSealAndReopen: () => void;
  onNextPattern: () => void;
  onEmoticonCelebrate: (emoticon: KuromiEmoticon) => void;
}

export function LetterCard({
  pattern,
  onSealAndReopen,
  onNextPattern,
  onEmoticonCelebrate,
}: LetterCardProps) {
  const [whisper, setWhisper] = useState<string>('');

  const handleEmoticonClick = (emoticon: KuromiEmoticon) => {
    setWhisper(emoticon.moodNote);
    onEmoticonCelebrate(emoticon);
  };

  return (
    <article
      aria-label="Kuromi love letter"
      data-testid="letter-card"
      className="animate-letter-emerge relative z-10 flex w-full max-w-[840px] flex-col items-center px-4 py-4"
    >
      {/* Clean Kuromi Stationery Card */}
      <div
        className="relative w-full rounded-[28px] border bg-white px-6 pb-9 pt-7 text-center shadow-[0_28px_64px_-28px_rgba(46,38,56,0.22)] sm:px-12 sm:pb-10 sm:pt-9"
        style={{
          borderColor: `${pattern.palette.strokePrimary}66`,
        }}
      >
        {/* Signature Kuromi Skull Bow centered cleanly on the white stationery header */}
        <div aria-hidden="true" className="mb-3 flex justify-center">
          <KuromiBow width={126} />
        </div>

        {/* Exact Love Message */}
        <div className="mx-auto max-w-[580px] space-y-4">
          <h1 className="font-display text-balance text-[clamp(1.6rem,3vw,2.2rem)] font-semibold leading-tight tracking-tight text-[#2B2333]">
            {MESSAGE_GREETING}
          </h1>

          <p className="text-[15.5px] leading-[1.78] text-[#3B3047] sm:text-[17px]">
            {MESSAGE_BODY}
          </p>

          <p className="font-display pt-1 text-[17px] font-medium text-[#B54B88] sm:text-[19px]">
            {MESSAGE_SIGN_OFF}
          </p>
        </div>

        {/* Subtle interactive mood whisper when tapping a dancing Kuromi */}
        <p
          aria-live="polite"
          className={`mt-3 min-h-[18px] text-xs font-medium transition-opacity duration-200 ${
            whisper ? 'text-[#B54B88] opacity-100' : 'opacity-0'
          }`}
        >
          {whisper || ' '}
        </p>

        {/* Subtle dashed divider */}
        <div
          aria-hidden="true"
          className="mx-auto my-5 h-px w-28 border-t border-dashed border-[#D7C6EB]"
        />

        {/* All 9 New Kuromi Emoticons Dancing Together (1 row of 9 on desktop, 3×3 on mobile) */}
        <div
          aria-label="Nine dancing Kuromi emoticons"
          data-testid="kuromi-emoticon-parade"
          className="grid grid-cols-3 justify-items-center gap-x-2 gap-y-4 sm:grid-cols-9 sm:gap-x-1"
        >
          {KUROMI_EMOTICONS.map((emoticon) => (
            <KuromiSticker
              key={emoticon.id}
              emoticon={emoticon}
              size={64}
              onCelebrate={handleEmoticonClick}
            />
          ))}
        </div>
      </div>

      {/* Minimal Actions Below Card */}
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onSealAndReopen}
          className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-[#2E2638] px-6 text-sm font-medium text-white shadow-[0_12px_24px_-10px_rgba(46,38,56,0.44)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E1826] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2638]"
        >
          <Mail className="h-4 w-4 shrink-0 text-[#F29BC9]" />
          <span>Seal &amp; Reopen</span>
        </button>

        <button
          type="button"
          onClick={onNextPattern}
          className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full border border-[#D4C3E8] bg-white px-5 text-sm font-medium text-[#2E2638] shadow-sm transition-all duration-200 hover:border-[#B196D1] hover:bg-[#F8F3FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2638]"
        >
          <RefreshCw className="h-4 w-4 shrink-0 text-[#9B7BC8]" />
          <span>New Swirl</span>
        </button>
      </div>
    </article>
  );
}

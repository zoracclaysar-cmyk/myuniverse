import { useEffect, useMemo, useRef, useState } from 'react';
import { EnvelopeStage } from './components/EnvelopeStage';
import { HeartBurst, type BurstEvent } from './components/HeartBurst';
import { LetterCard } from './components/LetterCard';
import { SwirlingPatternBg } from './components/SwirlingPatternBg';
import type { KuromiEmoticon } from './data/emoticons';
import {
  LOOP_PATTERNS,
  getPatternById,
  selectNextPattern,
  type PatternId,
} from './utils/patterns';

const STORAGE_KEY_PATTERN = 'kuromi_envelope_last_pattern';
const STORAGE_KEY_OPENS = 'kuromi_envelope_open_count';

function readInitialPattern(): PatternId {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY_PATTERN) as PatternId | null;
    if (saved && LOOP_PATTERNS.some((p) => p.id === saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return LOOP_PATTERNS[0].id;
}

function readInitialOpenCount(): number {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_OPENS);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export default function App() {
  const [phase, setPhase] = useState<'sealed' | 'opening' | 'opened'>('sealed');
  const [patternId, setPatternId] = useState<PatternId>(() => readInitialPattern());
  const [openCount, setOpenCount] = useState<number>(() => readInitialOpenCount());
  const [transitionKey, setTransitionKey] = useState(1);
  const [burst, setBurst] = useState<BurstEvent | null>(null);
  const burstSeq = useRef(1);
  const openTimerRef = useRef<number | null>(null);

  const currentPattern = useMemo(() => getPatternById(patternId), [patternId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_PATTERN, patternId);
    } catch {
      // Ignore storage access errors
    }
  }, [patternId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_OPENS, String(openCount));
    } catch {
      // Ignore storage access errors
    }
  }, [openCount]);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const triggerBurst = (colorSet?: string[]) => {
    burstSeq.current += 1;
    setBurst({ id: burstSeq.current, colorSet });
  };

  const handleOpenEnvelope = () => {
    if (phase !== 'sealed') return;

    const nextPattern = selectNextPattern(patternId, 1);
    setPatternId(nextPattern.id);
    setOpenCount((prev) => prev + 1);
    setTransitionKey((k) => k + 1);
    setPhase('opening');
    triggerBurst([
      '#DF6FAE',
      '#9B7BC8',
      '#2E2638',
      '#F3C3DE',
    ]);

    openTimerRef.current = window.setTimeout(() => {
      setPhase('opened');
      openTimerRef.current = null;
    }, 640);
  };

  const handleSealAndReopen = () => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    setPhase('sealed');
  };

  const handleNextPattern = () => {
    const nextPattern = selectNextPattern(patternId, 1);
    setPatternId(nextPattern.id);
    setTransitionKey((k) => k + 1);
    triggerBurst([
      nextPattern.palette.strokePrimary,
      nextPattern.palette.strokeSecondary,
      '#2E2638',
    ]);
  };

  const handleEmoticonCelebrate = (emoticon: KuromiEmoticon) => {
    triggerBurst([emoticon.accentColor, '#F2A3CE', '#B49ADF', '#2E2638']);
  };

  return (
    <div
      className="relative flex min-h-screen w-full items-center justify-center overflow-x-hidden text-[#2B2333]"
      data-envelope-state={phase}
    >
      {/* Swirling pastel Kuromi looping SVG backdrop */}
      <SwirlingPatternBg
        pattern={currentPattern}
        transitionKey={transitionKey}
        isOpen={phase !== 'sealed'}
      />

      {/* Clean Centered Stage — Only Envelope, Message & 9 Dancing Emoticons */}
      <main className="relative z-10 flex w-full flex-col items-center justify-center px-2 py-8">
        {phase === 'opened' ? (
          <LetterCard
            pattern={currentPattern}
            onSealAndReopen={handleSealAndReopen}
            onNextPattern={handleNextPattern}
            onEmoticonCelebrate={handleEmoticonCelebrate}
          />
        ) : (
          <EnvelopeStage
            isOpening={phase === 'opening'}
            pattern={currentPattern}
            openCount={openCount}
            onOpen={handleOpenEnvelope}
          />
        )}
      </main>

      {/* Heart & Star Burst Feedback */}
      <HeartBurst trigger={burst} />
    </div>
  );
}

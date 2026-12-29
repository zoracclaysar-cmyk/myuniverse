import { useEffect, useMemo, useRef, useState } from 'react';
import { Image as ImageIcon, Pause, Play } from 'lucide-react';
import { EnvelopeStage } from './components/EnvelopeStage';
import { GalleryModal } from './components/GalleryModal';
import { HeartBurst, type BurstEvent } from './components/HeartBurst';
import { LetterCard } from './components/LetterCard';
import { SwirlingPatternBg } from './components/SwirlingPatternBg';
import type { LoopyEmoticon } from './data/emoticons';
import {
  LOOP_PATTERNS,
  calculateCareStreak,
  formatDateKey,
  getPatternById,
  selectNextPattern,
  toggleCareDate,
  type PatternId,
} from './utils/patterns';

const STORAGE_KEY_PATTERN = 'loopy_envelope_last_pattern';
const STORAGE_KEY_OPENS = 'loopy_envelope_open_count';
const STORAGE_KEY_CARE_DATES = 'loopy_envelope_care_dates';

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

function readInitialCareDates(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_CARE_DATES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [phase, setPhase] = useState<'sealed' | 'opening' | 'opened'>('sealed');
  const [patternId, setPatternId] = useState<PatternId>(() => readInitialPattern());
  const [openCount, setOpenCount] = useState<number>(() => readInitialOpenCount());
  const [careDates, setCareDates] = useState<string[]>(() => readInitialCareDates());
  const [transitionKey, setTransitionKey] = useState(1);
  const [motionPaused, setMotionPaused] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [burst, setBurst] = useState<BurstEvent | null>(null);
  const burstSeq = useRef(1);
  const openTimerRef = useRef<number | null>(null);

  const todayKey = useMemo(() => formatDateKey(new Date()), []);
  const takenToday = careDates.includes(todayKey);
  const careStreak = useMemo(
    () => calculateCareStreak(careDates, todayKey),
    [careDates, todayKey]
  );

  const currentPattern = useMemo(() => getPatternById(patternId), [patternId]);
  const upcomingPattern = useMemo(
    () => selectNextPattern(patternId, 1),
    [patternId]
  );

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
    try {
      window.localStorage.setItem(STORAGE_KEY_CARE_DATES, JSON.stringify(careDates));
    } catch {
      // Ignore storage access errors
    }
  }, [careDates]);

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

    // Pick a brand-new looping pattern guaranteed different from the previous open
    const nextPattern = selectNextPattern(patternId, 1);
    setPatternId(nextPattern.id);
    setOpenCount((prev) => prev + 1);
    setTransitionKey((k) => k + 1);
    setPhase('opening');
    triggerBurst([
      nextPattern.palette.strokePrimary,
      nextPattern.palette.strokeSecondary,
      nextPattern.palette.accentDot,
      '#F5C469',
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
      nextPattern.palette.accentDot,
    ]);
  };

  const handleToggleMedicine = () => {
    const wasTaken = careDates.includes(todayKey);
    setCareDates((prev) => toggleCareDate(prev, todayKey));
    if (!wasTaken) {
      triggerBurst(['#4CB58F', '#E96F9D', '#F5C469', '#BFA8F0']);
    }
  };

  const handleEmoticonCelebrate = (emoticon: LoopyEmoticon) => {
    triggerBurst([emoticon.ringColor, '#F29CBE', '#F5C469', '#C6B0F2']);
  };

  return (
    <div
      className={`relative min-h-screen w-full overflow-x-hidden text-[#4A1D32] ${
        motionPaused ? 'motion-paused' : ''
      }`}
      data-envelope-state={phase}
    >
      {/* Dynamic swirling pastel looping SVG backdrop */}
      <SwirlingPatternBg
        pattern={currentPattern}
        transitionKey={transitionKey}
        isOpen={phase !== 'sealed'}
      />

      {/* Top minimal 3-zone header */}
      <header className="relative z-20 mx-auto flex w-full max-w-[1160px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleSealAndReopen();
          }}
          className="font-display whitespace-nowrap shrink-0 text-lg font-semibold tracking-tight text-[#4A1D32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A62C5C]"
        >
          Loopy Love Note
        </a>

        <nav
          aria-label="Keepsake actions"
          className="flex items-center gap-4 text-sm font-medium text-[#6B3A50] sm:gap-6"
        >
          <button
            type="button"
            onClick={() => setGalleryOpen(true)}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors hover:text-[#A62C5C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A62C5C]"
          >
            <ImageIcon className="h-4 w-4 shrink-0" />
            <span>Photos</span>
          </button>
          <button
            type="button"
            onClick={() => setMotionPaused((prev) => !prev)}
            aria-pressed={motionPaused}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors hover:text-[#A62C5C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A62C5C]"
          >
            {motionPaused ? (
              <>
                <Play className="h-4 w-4 shrink-0" />
                <span>Play Swirl</span>
              </>
            ) : (
              <>
                <Pause className="h-4 w-4 shrink-0" />
                <span>Pause Swirl</span>
              </>
            )}
          </button>
        </nav>

        <div className="hidden shrink-0 sm:block">
          <button
            type="button"
            onClick={phase === 'opened' ? handleSealAndReopen : handleOpenEnvelope}
            className="whitespace-nowrap rounded-full border border-[#E5B8CB] bg-[#FFFCFD]/90 px-4 py-1.5 text-xs font-medium text-[#5A263D] transition-colors hover:bg-[#FFF0F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62C5C]"
          >
            {phase === 'opened' ? 'Seal Envelope' : 'Open Envelope'}
          </button>
        </div>
      </header>

      {/* Main Centered Stage */}
      <main
        id="top"
        className="relative z-10 flex min-h-[calc(100vh-110px)] w-full flex-col items-center justify-center px-2 pb-4 pt-1"
      >
        {phase === 'opened' ? (
          <LetterCard
            pattern={currentPattern}
            openCount={openCount}
            takenToday={takenToday}
            careStreak={careStreak}
            onToggleMedicine={handleToggleMedicine}
            onSealAndReopen={handleSealAndReopen}
            onNextPattern={handleNextPattern}
            onOpenGallery={() => setGalleryOpen(true)}
            onEmoticonCelebrate={handleEmoticonCelebrate}
          />
        ) : (
          <EnvelopeStage
            isOpening={phase === 'opening'}
            pattern={currentPattern}
            nextPatternName={upcomingPattern.name}
            openCount={openCount}
            onOpen={handleOpenEnvelope}
          />
        )}
      </main>

      {/* Quiet footer */}
      <footer className="relative z-10 pb-4 pt-1 text-center text-xs text-[#7A495F]">
        Made with love to make you smile every day
      </footer>

      {/* Confetti / Hearts Burst Layer */}
      <HeartBurst trigger={burst} />

      {/* Full Photo Keepsake Gallery */}
      <GalleryModal isOpen={galleryOpen} onClose={() => setGalleryOpen(false)} />
    </div>
  );
}

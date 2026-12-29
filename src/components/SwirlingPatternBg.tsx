import { useMemo } from 'react';
import {
  type LoopPatternDefinition,
  generatePatternGeometry,
} from '../utils/patterns';

interface SwirlingPatternBgProps {
  pattern: LoopPatternDefinition;
  /** Key incremented on every open/change so entrance swirl replays cleanly */
  transitionKey: number;
  isOpen: boolean;
}

function renderAccentMark(
  pt: { x: number; y: number; r: number; kind: 'dot' | 'heart' | 'star' },
  idx: number,
  fill: string
) {
  if (pt.kind === 'heart') {
    const s = pt.r / 6;
    return (
      <path
        key={`accent-${idx}`}
        d={`M0,${3.8 * s} C${-5.5 * s},${-0.5 * s} ${-4.5 * s},${-6.2 * s} 0,${-2.4 * s} C${4.5 * s},${-6.2 * s} ${5.5 * s},${-0.5 * s} 0,${3.8 * s} Z`}
        transform={`translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`}
        fill={fill}
        opacity={0.48}
      />
    );
  }
  if (pt.kind === 'star') {
    const s = pt.r * 1.15;
    const inner = s * 0.38;
    return (
      <path
        key={`accent-${idx}`}
        d={`M0,${-s} L${inner},${-inner} L${s},0 L${inner},${inner} L0,${s} L${-inner},${inner} L${-s},0 L${-inner},${-inner} Z`}
        transform={`translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`}
        fill={fill}
        opacity={0.46}
      />
    );
  }
  return (
    <circle
      key={`accent-${idx}`}
      cx={pt.x.toFixed(1)}
      cy={pt.y.toFixed(1)}
      r={pt.r}
      fill={fill}
      opacity={0.35}
    />
  );
}

export function SwirlingPatternBg({
  pattern,
  transitionKey,
  isOpen,
}: SwirlingPatternBgProps) {
  const geometry = useMemo(
    () => generatePatternGeometry(pattern.id),
    [pattern.id]
  );

  const { palette } = pattern;

  return (
    <div
      aria-hidden="true"
      data-testid="swirling-pattern-bg"
      data-pattern-id={pattern.id}
      data-pattern-name={pattern.name}
      className="pointer-events-none fixed inset-0 overflow-hidden transition-colors duration-700"
      style={{ backgroundColor: palette.bgBase }}
    >
      {/* Soft pastel atmospheric washes using fast radial gradients */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          backgroundImage: `radial-gradient(circle at 12% 14%, ${palette.washA}cc 0%, transparent 44%), radial-gradient(circle at 88% 84%, ${palette.washB}cc 0%, transparent 48%), radial-gradient(circle at 50% 42%, ${palette.strokeTertiary}66 0%, transparent 52%)`,
        }}
      />

      {/* Primary full-bleed swirling SVG geometry (compositor-only rotation/scale) */}
      <div
        key={`swirl-${transitionKey}`}
        className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ${
          isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-75'
        }`}
      >
        <svg
          viewBox="0 0 1000 1000"
          className={`h-[118vmax] w-[118vmax] max-h-none max-w-none shrink-0 will-change-transform ${pattern.spinClass}`}
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <g opacity={isOpen ? 0.58 : 0.42}>
            {geometry.outerPaths.map((d, i) => (
              <path
                key={`outer-${i}`}
                d={d}
                stroke={i % 2 === 0 ? palette.strokePrimary : palette.strokeSecondary}
                strokeWidth={pattern.strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={pattern.dashArray}
              />
            ))}
          </g>

          <g opacity={isOpen ? 0.48 : 0.32}>
            {geometry.innerPaths.map((d, i) => (
              <path
                key={`inner-${i}`}
                d={d}
                stroke={palette.strokeTertiary}
                strokeWidth={pattern.strokeWidth * 0.9}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="10 12"
              />
            ))}
          </g>

          <g>
            {geometry.accentPoints.map((pt, idx) =>
              renderAccentMark(pt, idx, palette.accentDot)
            )}
          </g>
        </svg>
      </div>

      {/* Delicate floating secondary corner loop */}
      <svg
        viewBox="0 0 320 320"
        className="absolute -left-16 bottom-6 h-64 w-64 opacity-40 ambient-drift will-change-transform"
        fill="none"
      >
        <path
          d="M28,160 C28,80 120,40 160,120 C200,200 292,160 292,80 C292,20 200,20 160,160 C120,280 28,260 28,160 Z"
          stroke={palette.strokePrimary}
          strokeWidth="2.5"
          strokeDasharray="8 8"
          strokeLinecap="round"
        />
      </svg>

      <svg
        viewBox="0 0 320 320"
        className="absolute -right-14 top-12 h-60 w-60 opacity-40 ambient-drift will-change-transform"
        style={{ animationDelay: '-3.5s' }}
        fill="none"
      >
        <path
          d="M160,40 C220,40 280,100 240,160 C200,220 280,260 160,280 C40,260 120,220 80,160 C40,100 100,40 160,40 Z"
          stroke={palette.strokeSecondary}
          strokeWidth="2.5"
          strokeDasharray="10 8"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

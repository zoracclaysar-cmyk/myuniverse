import { useEffect, useState } from 'react';

export interface BurstEvent {
  id: number;
  x?: number;
  y?: number;
  colorSet?: string[];
}

interface HeartBurstProps {
  trigger: BurstEvent | null;
}

interface ParticleSpec {
  id: string;
  bx: string;
  by: string;
  br: string;
  bd: string;
  size: number;
  color: string;
  kind: 'heart' | 'petal' | 'star';
}

const DEFAULT_COLORS = ['#E96F9D', '#F7A9C4', '#BFA8F0', '#F5C469', '#7CC6AE'];

function makeParticles(seed: number, colorSet: string[]): ParticleSpec[] {
  const count = 18;
  const list: ParticleSpec[] = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + ((seed * 17 + i * 7) % 13) * 0.04;
    const dist = 78 + ((seed * 31 + i * 43) % 110);
    const bx = `${Math.round(Math.cos(angle) * dist)}px`;
    const by = `${Math.round(Math.sin(angle) * dist - 28)}px`;
    const br = `${((i % 2 === 0 ? 1 : -1) * (25 + ((seed + i * 19) % 110)))}deg`;
    const bd = `${760 + ((i * 53) % 340)}ms`;
    const size = 12 + ((i * 5) % 10);
    const kind: ParticleSpec['kind'] =
      i % 3 === 0 ? 'heart' : i % 3 === 1 ? 'star' : 'petal';
    list.push({
      id: `${seed}-${i}`,
      bx,
      by,
      br,
      bd,
      size,
      color: colorSet[i % colorSet.length],
      kind,
    });
  }
  return list;
}

export function HeartBurst({ trigger }: HeartBurstProps) {
  const [particles, setParticles] = useState<ParticleSpec[]>([]);

  useEffect(() => {
    if (!trigger) return;
    const next = makeParticles(trigger.id, trigger.colorSet ?? DEFAULT_COLORS);
    setParticles(next);
    const timer = window.setTimeout(() => {
      setParticles([]);
    }, 1250);
    return () => window.clearTimeout(timer);
  }, [trigger]);

  if (particles.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      <div
        className="absolute"
        style={{
          left: trigger?.x !== undefined ? `${trigger.x}px` : '50%',
          top: trigger?.y !== undefined ? `${trigger.y}px` : '44%',
        }}
      >
        {particles.map((p) => (
          <svg
            key={p.id}
            width={p.size}
            height={p.size}
            viewBox="0 0 24 24"
            className="animate-burst-particle absolute -left-2 -top-2"
            style={
              {
                '--bx': p.bx,
                '--by': p.by,
                '--br': p.br,
                '--bd': p.bd,
                fill: p.color,
              } as React.CSSProperties
            }
          >
            {p.kind === 'heart' && (
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            )}
            {p.kind === 'star' && (
              <path d="M12 2l2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6L12 2z" />
            )}
            {p.kind === 'petal' && (
              <ellipse cx="12" cy="12" rx="9" ry="5.5" transform="rotate(-28 12 12)" />
            )}
          </svg>
        ))}
      </div>
    </div>
  );
}

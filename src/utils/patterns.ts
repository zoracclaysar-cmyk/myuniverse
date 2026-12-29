export type PatternId =
  | 'lissajous-ribbons'
  | 'rose-spiral'
  | 'heart-loop-garland'
  | 'spirograph-daisy'
  | 'pastel-wave-rings'
  | 'orbiting-stars'
  | 'clover-infinity'
  | 'crescent-swirls';

export interface SwirlPalette {
  bgBase: string;
  washA: string;
  washB: string;
  strokePrimary: string;
  strokeSecondary: string;
  strokeTertiary: string;
  accentDot: string;
}

export interface LoopPatternDefinition {
  id: PatternId;
  index: number;
  name: string;
  subtitle: string;
  palette: SwirlPalette;
  dashArray: string;
  strokeWidth: number;
  layers: number;
  spinClass: 'swirl-spin-slow' | 'swirl-spin-reverse' | 'swirl-breathe';
}

export interface PatternSvgGeometry {
  outerPaths: string[];
  innerPaths: string[];
  accentPoints: Array<{ x: number; y: number; r: number; kind: 'dot' | 'heart' | 'star' }>;
}

export const LOOP_PATTERNS: LoopPatternDefinition[] = [
  {
    id: 'lissajous-ribbons',
    index: 1,
    name: 'Lissajous Ribbons',
    subtitle: 'Silky figure-eight pastel ribbons',
    palette: {
      bgBase: '#FFF6F9',
      washA: '#FFD4E3',
      washB: '#EAE0FF',
      strokePrimary: '#E883A9',
      strokeSecondary: '#BBA4EE',
      strokeTertiary: '#F6B8CD',
      accentDot: '#C44575',
    },
    dashArray: '24 10',
    strokeWidth: 2.2,
    layers: 3,
    spinClass: 'swirl-spin-slow',
  },
  {
    id: 'rose-spiral',
    index: 2,
    name: 'Rose Petal Spiral',
    subtitle: 'Blooming pastel rhodonea loops',
    palette: {
      bgBase: '#FFF5F6',
      washA: '#FFC9DA',
      washB: '#FFECC2',
      strokePrimary: '#E66E98',
      strokeSecondary: '#F2B86B',
      strokeTertiary: '#F4A9C4',
      accentDot: '#B93E6A',
    },
    dashArray: '16 8',
    strokeWidth: 2.1,
    layers: 4,
    spinClass: 'swirl-spin-reverse',
  },
  {
    id: 'heart-loop-garland',
    index: 3,
    name: 'Heart Loop Garland',
    subtitle: 'Continuous orbiting heart curves',
    palette: {
      bgBase: '#FFF4F8',
      washA: '#FFCADC',
      washB: '#FFDDF0',
      strokePrimary: '#DB5F8E',
      strokeSecondary: '#EE8EB8',
      strokeTertiary: '#F8BDD4',
      accentDot: '#A62C5C',
    },
    dashArray: '18 9',
    strokeWidth: 2.4,
    layers: 3,
    spinClass: 'swirl-breathe',
  },
  {
    id: 'spirograph-daisy',
    index: 4,
    name: 'Daisy Spirograph',
    subtitle: 'Flower loops from Loopy’s bow',
    palette: {
      bgBase: '#FDF9F3',
      washA: '#FFE6A8',
      washB: '#FFD4E3',
      strokePrimary: '#E5943F',
      strokeSecondary: '#E77EA4',
      strokeTertiary: '#B5DFCE',
      accentDot: '#BE5C7F',
    },
    dashArray: '14 7',
    strokeWidth: 2.0,
    layers: 3,
    spinClass: 'swirl-spin-slow',
  },
  {
    id: 'pastel-wave-rings',
    index: 5,
    name: 'Candy Wave Rings',
    subtitle: 'Scalloped ripples floating outward',
    palette: {
      bgBase: '#F4FBF8',
      washA: '#CBEFDE',
      washB: '#FFD8E6',
      strokePrimary: '#6CB89D',
      strokeSecondary: '#E683A9',
      strokeTertiary: '#B9A7EB',
      accentDot: '#4D947B',
    },
    dashArray: '20 10',
    strokeWidth: 2.2,
    layers: 4,
    spinClass: 'swirl-spin-reverse',
  },
  {
    id: 'orbiting-stars',
    index: 6,
    name: 'Starlight Orbits',
    subtitle: 'Dreamy tilted ellipses & sparkles',
    palette: {
      bgBase: '#F7F5FF',
      washA: '#DFD4FF',
      washB: '#FFD6E6',
      strokePrimary: '#9881E0',
      strokeSecondary: '#E57EA8',
      strokeTertiary: '#F5C470',
      accentDot: '#6E55B8',
    },
    dashArray: '12 8',
    strokeWidth: 2.0,
    layers: 5,
    spinClass: 'swirl-spin-slow',
  },
  {
    id: 'clover-infinity',
    index: 7,
    name: 'Infinity Petals',
    subtitle: 'Endless pastel ribbon knots',
    palette: {
      bgBase: '#FFF6FA',
      washA: '#FDD2E6',
      washB: '#D4F2E8',
      strokePrimary: '#DE6E9B',
      strokeSecondary: '#6FBCA1',
      strokeTertiary: '#BCA6E8',
      accentDot: '#A83262',
    },
    dashArray: '26 11',
    strokeWidth: 2.3,
    layers: 3,
    spinClass: 'swirl-spin-reverse',
  },
  {
    id: 'crescent-swirls',
    index: 8,
    name: 'Pink Moon Swirls',
    subtitle: 'Lunar spirals inspired by the moon collage',
    palette: {
      bgBase: '#FBF4F7',
      washA: '#F5C6D6',
      washB: '#E2D4F4',
      strokePrimary: '#C96D91',
      strokeSecondary: '#A889D4',
      strokeTertiary: '#F2B8C9',
      accentDot: '#8E3559',
    },
    dashArray: '22 10',
    strokeWidth: 2.1,
    layers: 4,
    spinClass: 'swirl-breathe',
  },
];

const CX = 500;
const CY = 500;

function roundCoord(value: number): string {
  return value.toFixed(1);
}

function buildPolylinePath(points: Array<{ x: number; y: number }>, closed = true): string {
  if (points.length === 0) return '';
  const commands = points.map((pt, idx) => `${idx === 0 ? 'M' : 'L'}${roundCoord(pt.x)},${roundCoord(pt.y)}`);
  if (closed) commands.push('Z');
  return commands.join(' ');
}

function rotatePoint(x: number, y: number, angleRad: number): { x: number; y: number } {
  const cos = Math.cos(angleRad);
  const sin = Math.sin(angleRad);
  return {
    x: CX + x * cos - y * sin,
    y: CY + x * sin + y * cos,
  };
}

/**
 * Generates deterministic, finite SVG looping path geometry centered at (500, 500)
 * inside a 1000x1000 viewBox for each pattern ID.
 */
export function generatePatternGeometry(patternId: PatternId): PatternSvgGeometry {
  const outerPaths: string[] = [];
  const innerPaths: string[] = [];
  const accentPoints: PatternSvgGeometry['accentPoints'] = [];

  switch (patternId) {
    case 'lissajous-ribbons': {
      for (let layer = 0; layer < 3; layer++) {
        const pts: Array<{ x: number; y: number }> = [];
        const steps = 180;
        const ampX = 430 - layer * 52;
        const ampY = 395 - layer * 44;
        const phase = layer * 0.55;
        for (let i = 0; i < steps; i++) {
          const t = (i / steps) * Math.PI * 2;
          const x = Math.sin(3 * t + phase) * ampX;
          const y = Math.sin(2 * t) * ampY;
          pts.push({ x: CX + x, y: CY + y });
        }
        (layer < 2 ? outerPaths : innerPaths).push(buildPolylinePath(pts, true));
      }
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        accentPoints.push({
          x: CX + Math.cos(a) * 420,
          y: CY + Math.sin(a) * 380,
          r: i % 2 === 0 ? 7 : 5,
          kind: i % 3 === 0 ? 'heart' : 'dot',
        });
      }
      break;
    }

    case 'rose-spiral': {
      const petals = [5, 7, 4];
      petals.forEach((k, idx) => {
        const pts: Array<{ x: number; y: number }> = [];
        const steps = 200;
        const baseR = 420 - idx * 78;
        const rot = idx * 0.36;
        for (let i = 0; i < steps; i++) {
          const t = (i / steps) * Math.PI * 2;
          const r = baseR * (0.58 + 0.42 * Math.cos(k * t));
          pts.push(rotatePoint(Math.cos(t) * r, Math.sin(t) * r, rot));
        }
        (idx < 2 ? outerPaths : innerPaths).push(buildPolylinePath(pts, true));
      });
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        accentPoints.push({
          x: CX + Math.cos(a) * 432,
          y: CY + Math.sin(a) * 432,
          r: i % 2 === 0 ? 8 : 5,
          kind: i % 2 === 0 ? 'star' : 'dot',
        });
      }
      break;
    }

    case 'heart-loop-garland': {
      for (let ring = 0; ring < 3; ring++) {
        const pts: Array<{ x: number; y: number }> = [];
        const steps = 180;
        const scale = 25.5 - ring * 5.1;
        const rot = (ring - 1) * 0.14;
        for (let i = 0; i < steps; i++) {
          const t = (i / steps) * Math.PI * 2;
          const hx = 16 * Math.pow(Math.sin(t), 3) * scale;
          const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * scale;
          pts.push(rotatePoint(hx, hy + 18, rot));
        }
        (ring < 2 ? outerPaths : innerPaths).push(buildPolylinePath(pts, true));
      }
      for (let i = 0; i < 12; i++) {
        const t = (i / 12) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3) * 27.5;
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 27.5;
        accentPoints.push({
          x: CX + hx,
          y: CY + hy + 18,
          r: 7,
          kind: i % 2 === 0 ? 'heart' : 'dot',
        });
      }
      break;
    }

    case 'spirograph-daisy': {
      const configs = [
        { R: 280, r: 70, d: 155, loops: 1 },
        { R: 240, r: 48, d: 132, loops: 1 },
        { R: 185, r: 37, d: 102, loops: 1 },
      ];
      configs.forEach((cfg, idx) => {
        const pts: Array<{ x: number; y: number }> = [];
        const steps = 220;
        for (let i = 0; i < steps; i++) {
          const t = (i / steps) * Math.PI * 2 * cfg.loops;
          const diff = cfg.R - cfg.r;
          const x = diff * Math.cos(t) + cfg.d * Math.cos((diff / cfg.r) * t);
          const y = diff * Math.sin(t) - cfg.d * Math.sin((diff / cfg.r) * t);
          pts.push(rotatePoint(x, y, idx * 0.25));
        }
        (idx < 2 ? outerPaths : innerPaths).push(buildPolylinePath(pts, true));
      });
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        accentPoints.push({
          x: CX + Math.cos(a) * 412,
          y: CY + Math.sin(a) * 412,
          r: 6.5,
          kind: i % 2 === 0 ? 'star' : 'dot',
        });
      }
      break;
    }

    case 'pastel-wave-rings': {
      const rings = [430, 355, 282, 210];
      rings.forEach((baseR, idx) => {
        const pts: Array<{ x: number; y: number }> = [];
        const steps = 200;
        const lobes = idx % 2 === 0 ? 12 : 8;
        const amp = 26 - idx * 3;
        for (let i = 0; i < steps; i++) {
          const t = (i / steps) * Math.PI * 2;
          const r = baseR + Math.sin(lobes * t + idx * 0.8) * amp;
          pts.push({ x: CX + Math.cos(t) * r, y: CY + Math.sin(t) * r });
        }
        (idx < 2 ? outerPaths : innerPaths).push(buildPolylinePath(pts, true));
      });
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        accentPoints.push({
          x: CX + Math.cos(a) * 392,
          y: CY + Math.sin(a) * 392,
          r: 5.5,
          kind: i % 3 === 0 ? 'heart' : 'dot',
        });
      }
      break;
    }

    case 'orbiting-stars': {
      const angles = [0, 36, 72, 108, 144];
      angles.forEach((deg, idx) => {
        const pts: Array<{ x: number; y: number }> = [];
        const steps = 120;
        const rx = 445 - (idx % 2) * 36;
        const ry = 175 + (idx % 3) * 28;
        const rad = (deg * Math.PI) / 180;
        for (let i = 0; i < steps; i++) {
          const t = (i / steps) * Math.PI * 2;
          pts.push(rotatePoint(Math.cos(t) * rx, Math.sin(t) * ry, rad));
        }
        (idx < 3 ? outerPaths : innerPaths).push(buildPolylinePath(pts, true));
      });
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + 0.15;
        accentPoints.push({
          x: CX + Math.cos(a) * (360 + (i % 3) * 40),
          y: CY + Math.sin(a) * (360 + ((i + 1) % 3) * 32),
          r: i % 2 === 0 ? 8 : 5,
          kind: i % 2 === 0 ? 'star' : 'dot',
        });
      }
      break;
    }

    case 'clover-infinity': {
      const rotations = [0, Math.PI / 3, (2 * Math.PI) / 3];
      rotations.forEach((rot, idx) => {
        const pts: Array<{ x: number; y: number }> = [];
        const steps = 180;
        const scale = 435 - idx * 35;
        for (let i = 0; i < steps; i++) {
          const t = (i / steps) * Math.PI * 2;
          const denom = 1 + Math.sin(t) * Math.sin(t);
          const x = (scale * Math.cos(t)) / denom;
          const y = (scale * Math.sin(t) * Math.cos(t)) / denom * 1.18;
          pts.push(rotatePoint(x, y, rot));
        }
        (idx < 2 ? outerPaths : innerPaths).push(buildPolylinePath(pts, true));
      });
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        accentPoints.push({
          x: CX + Math.cos(a) * 405,
          y: CY + Math.sin(a) * 405,
          r: 6,
          kind: i % 3 === 0 ? 'heart' : i % 3 === 1 ? 'star' : 'dot',
        });
      }
      break;
    }

    case 'crescent-swirls': {
      for (let arm = 0; arm < 4; arm++) {
        const pts: Array<{ x: number; y: number }> = [];
        const steps = 120;
        const offsetAngle = (arm * Math.PI) / 2;
        for (let i = 0; i < steps; i++) {
          const u = i / (steps - 1);
          const theta = offsetAngle + u * Math.PI * 2.15;
          const r = 115 + u * 330;
          pts.push({
            x: CX + Math.cos(theta) * r,
            y: CY + Math.sin(theta) * r,
          });
        }
        (arm < 2 ? outerPaths : innerPaths).push(buildPolylinePath(pts, false));
      }
      // Delicate lunar ring encircling the center
      const moonPts: Array<{ x: number; y: number }> = [];
      for (let i = 0; i < 120; i++) {
        const t = (i / 120) * Math.PI * 2;
        const r = 345 + Math.sin(6 * t) * 14;
        moonPts.push({ x: CX + Math.cos(t) * r, y: CY + Math.sin(t) * r });
      }
      innerPaths.push(buildPolylinePath(moonPts, true));

      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        accentPoints.push({
          x: CX + Math.cos(a) * 425,
          y: CY + Math.sin(a) * 425,
          r: i % 2 === 0 ? 7.5 : 4.5,
          kind: i % 2 === 0 ? 'star' : 'dot',
        });
      }
      break;
    }
  }

  return { outerPaths, innerPaths, accentPoints };
}

/**
 * Selects a new pattern guaranteed to differ from `previousId`.
 * Advances cleanly through all 8 unique patterns so every envelope opening
 * reveals a brand-new looping pattern.
 */
export function selectNextPattern(previousId: PatternId | null, seedStep = 1): LoopPatternDefinition {
  const total = LOOP_PATTERNS.length;
  if (!previousId) {
    return LOOP_PATTERNS[Math.abs(seedStep) % total];
  }
  const prevIdx = LOOP_PATTERNS.findIndex((p) => p.id === previousId);
  if (prevIdx === -1) {
    return LOOP_PATTERNS[0];
  }
  const step = Math.max(1, Math.abs(seedStep) % (total - 1));
  return LOOP_PATTERNS[(prevIdx + step) % total];
}

export function getPatternById(id: PatternId): LoopPatternDefinition {
  return LOOP_PATTERNS.find((p) => p.id === id) ?? LOOP_PATTERNS[0];
}

/** Returns local YYYY-MM-DD key for daily medicine check-ins. */
export function formatDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export interface CareLogState {
  dates: string[];
}

/**
 * Toggles today's medicine check-in date inside the care log without duplicates
 * and returns a sorted array of date keys.
 */
export function toggleCareDate(dates: string[], dateKey: string): string[] {
  const exists = dates.includes(dateKey);
  if (exists) {
    return dates.filter((d) => d !== dateKey).sort();
  }
  return Array.from(new Set([...dates, dateKey])).sort();
}

/**
 * Calculates consecutive care days ending on `todayKey` (or yesterday if not checked yet today).
 */
export function calculateCareStreak(dates: string[], todayKey: string): number {
  const dateSet = new Set(dates);
  const [y, m, d] = todayKey.split('-').map(Number);
  const cursor = new Date(y, m - 1, d);

  if (!dateSet.has(todayKey)) {
    cursor.setDate(cursor.getDate() - 1);
    if (!dateSet.has(formatDateKey(cursor))) {
      return 0;
    }
  }

  let streak = 0;
  while (dateSet.has(formatDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

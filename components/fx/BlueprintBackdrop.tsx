'use client';

import { useRef, type CSSProperties } from 'react';
import { useMotionValueEvent, useScroll } from 'motion/react';

/**
 * The sheet behind the whole site: blueprint paper (a fine grid and a major
 * grid) and one drawing that develops as the page scrolls. Every line is
 * given a window of the scroll, [s, e]; across it the line draws itself in
 * (stroke-dashoffset on a pathLength of 1) and labels fade up. Top of the
 * page: an empty sheet and a frame. By the contact section: a finished,
 * approved blueprint, brief to delivery.
 *
 * Scroll progress goes into one CSS variable, --p, on the svg; the lines
 * work out their own state from it in CSS, so scrolling re-renders nothing.
 */

type El = { s: number; e: number };
type Line = El & { d: string; dashed?: boolean };
type Label = El & { x: number; y: number; text: string; size?: number; anchor?: 'start' | 'middle' | 'end'; weight?: number };

const box = (x: number, y: number, w: number, h: number, r = 10) =>
  `M${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z`;
const arrow = (x1: number, y1: number, x2: number, y2: number) => {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 10;
  return `M${x1} ${y1} L${x2} ${y2} M${x2 - h * Math.cos(a - 0.45)} ${y2 - h * Math.sin(a - 0.45)} L${x2} ${y2} L${x2 - h * Math.cos(a + 0.45)} ${y2 - h * Math.sin(a + 0.45)}`;
};

const LINES: Line[] = [
  // The sheet: frame, inner frame, title block, a north arrow.
  { d: 'M28 28 H1572 V972 H28 Z', s: 0, e: 0.05 },
  { d: 'M42 42 H1558 V958 H42 Z', s: 0.01, e: 0.07 },
  { d: 'M1226 838 H1558 M1226 838 V958 M1226 880 H1558 M1226 918 H1558 M1400 880 V958', s: 0.03, e: 0.1 },
  { d: 'M1500 92 L1520 150 L1500 138 L1480 150 Z M1500 62 V92', s: 0.04, e: 0.09 },

  // 1. The brief: your idea, written down.
  { d: box(96, 118, 250, 150, 18) + ' M150 268 L132 300 L190 268', s: 0.05, e: 0.14 },
  { d: 'M126 170 H312 M126 196 H290 M126 222 H250', s: 0.1, e: 0.17 },
  { d: arrow(352, 192, 506, 192), s: 0.15, e: 0.2 },

  // 2. The system: frontend, API, database, one product end to end.
  { d: box(512, 112, 300, 160), s: 0.18, e: 0.27 },
  { d: 'M512 140 H812 M530 126 h1 M546 126 h1 M562 126 h1 M534 160 H660 V250 H534 Z M680 160 H792 V200 H680 Z M680 214 H792 V250 H680 Z', s: 0.22, e: 0.3 },
  { d: arrow(812, 192, 896, 192), s: 0.27, e: 0.31 },
  { d: box(898, 112, 250, 160), s: 0.27, e: 0.35 },
  { d: 'M930 156 H1116 M930 186 H1080 M930 216 H1104 M930 246 H1060', s: 0.31, e: 0.37 },
  { d: arrow(1148, 192, 1232, 192), s: 0.35, e: 0.39 },
  { d: 'M1236 132 A90 22 0 0 0 1416 132 A90 22 0 0 0 1236 132 M1236 132 V252 A90 22 0 0 0 1416 252 V132 M1236 172 A90 22 0 0 0 1416 172 M1236 212 A90 22 0 0 0 1416 212', s: 0.36, e: 0.45 },
  { d: 'M512 88 V70 M1416 88 V70 M512 80 H1416 M512 80 l10 -5 M512 80 l10 5 M1416 80 l-10 -5 M1416 80 l-10 5', s: 0.43, e: 0.48 },

  // 3. The agent: model, tools, context, fenced by guardrails.
  { d: arrow(1020, 272, 1020, 418), s: 0.47, e: 0.51 },
  { d: box(760, 420, 520, 200, 16), s: 0.49, e: 0.57 },
  { d: box(790, 470, 130, 110, 10) + box(955, 470, 130, 110, 10) + box(1120, 470, 130, 110, 10), s: 0.53, e: 0.6 },
  { d: box(150, 440, 260, 160, 14) + ' M184 486 H378 M184 512 H352 M184 538 H366 M184 564 H330', s: 0.58, e: 0.65 },
  { d: 'M410 520 H756', s: 0.62, e: 0.66, dashed: true },
  { d: box(736, 396, 568, 248, 24), s: 0.66, e: 0.71, dashed: true },

  // 4. The cloud, the pipeline, and delivery.
  { d: box(480, 56, 1000, 600, 34), s: 0.7, e: 0.76, dashed: true },
  { d: box(196, 760, 170, 80) + box(470, 760, 170, 80) + box(744, 760, 170, 80), s: 0.76, e: 0.84 },
  { d: arrow(366, 800, 466, 800) + arrow(640, 800, 740, 800), s: 0.8, e: 0.86 },
  { d: arrow(914, 800, 1090, 800), s: 0.86, e: 0.9 },
  { d: 'M1170 800 m-70 0 a70 70 0 1 0 140 0 a70 70 0 1 0 -140 0 M1170 800 m-56 0 a56 56 0 1 0 112 0 a56 56 0 1 0 -112 0 M1144 802 L1162 822 L1198 780', s: 0.89, e: 0.97 },
];

const LABELS: Label[] = [
  { x: 1242, y: 868, text: 'The Blueprint', size: 22, weight: 700, s: 0.06, e: 0.1 },
  { x: 1242, y: 905, text: 'Project: yours', size: 14, s: 0.08, e: 0.12 },
  { x: 1416, y: 945, text: 'Sheet 1 of 1', size: 13, s: 0.09, e: 0.13 },
  { x: 1500, y: 176, text: 'N', size: 14, anchor: 'middle', weight: 600, s: 0.06, e: 0.09 },
  { x: 108, y: 146, text: 'Your idea', size: 15, weight: 600, s: 0.08, e: 0.13 },
  { x: 524, y: 300, text: 'Frontend', size: 15, weight: 600, s: 0.24, e: 0.29 },
  { x: 910, y: 300, text: 'API', size: 15, weight: 600, s: 0.31, e: 0.35 },
  { x: 1326, y: 300, text: 'Database', size: 15, weight: 600, anchor: 'middle', s: 0.4, e: 0.45 },
  { x: 964, y: 66, text: 'One product, end to end', size: 13, anchor: 'middle', s: 0.45, e: 0.49 },
  { x: 776, y: 448, text: 'AI agent', size: 15, weight: 600, s: 0.51, e: 0.56 },
  { x: 855, y: 600, text: 'Model', size: 13, anchor: 'middle', s: 0.56, e: 0.6 },
  { x: 1020, y: 600, text: 'Tools', size: 13, anchor: 'middle', s: 0.57, e: 0.61 },
  { x: 1185, y: 600, text: 'Context', size: 13, anchor: 'middle', s: 0.58, e: 0.62 },
  { x: 166, y: 628, text: 'Your data', size: 15, weight: 600, s: 0.6, e: 0.65 },
  { x: 750, y: 666, text: 'Guardrails', size: 13, s: 0.68, e: 0.72 },
  { x: 500, y: 640, text: 'Cloud', size: 13, s: 0.72, e: 0.76 },
  { x: 281, y: 806, text: 'Build', size: 15, weight: 600, anchor: 'middle', s: 0.79, e: 0.83 },
  { x: 555, y: 806, text: 'Test', size: 15, weight: 600, anchor: 'middle', s: 0.81, e: 0.85 },
  { x: 829, y: 806, text: 'Deploy', size: 15, weight: 600, anchor: 'middle', s: 0.83, e: 0.87 },
  { x: 1170, y: 898, text: 'Delivered', size: 15, weight: 600, anchor: 'middle', s: 0.93, e: 0.98 },
];

// The title block's status line moves on as the drawing does.
const STATUS: Label[] = [
  { x: 1242, y: 945, text: 'Brief received', size: 13, s: 0.1, e: 0.2 },
  { x: 1242, y: 945, text: 'Drawing', size: 13, s: 0.2, e: 0.5 },
  { x: 1242, y: 945, text: 'Building', size: 13, s: 0.5, e: 0.88 },
  { x: 1242, y: 945, text: 'Ready for you', size: 13, s: 0.88, e: 1.01 },
];

const win = (el: El) => ({ '--s': el.s, '--e': el.e }) as CSSProperties;

export function BlueprintBackdrop() {
  const svgRef = useRef<SVGSVGElement>(null);
  const { scrollYProgress } = useScroll();
  useMotionValueEvent(scrollYProgress, 'change', (p) => svgRef.current?.style.setProperty('--p', p.toFixed(4)));

  return (
    <div className="bp-sheet pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <svg
        ref={svgRef}
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        style={{ '--p': 0 } as CSSProperties}
        fill="none"
      >
        {LINES.map((l, i) => (
          <path
            key={i}
            d={l.d}
            pathLength={l.dashed ? undefined : 1}
            className={l.dashed ? 'bp-fade' : 'bp-draw'}
            style={win(l)}
            stroke="var(--bp-ink)"
            strokeWidth={1.4}
            strokeDasharray={l.dashed ? '7 6' : undefined}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {LABELS.map((t) => (
          <text
            key={t.text}
            x={t.x}
            y={t.y}
            className="bp-fade font-sans"
            style={win(t)}
            fill="var(--bp-ink)"
            fontSize={t.size ?? 14}
            fontWeight={t.weight ?? 500}
            textAnchor={t.anchor ?? 'start'}
          >
            {t.text}
          </text>
        ))}
        {STATUS.map((t) => (
          <text
            key={t.text}
            x={t.x}
            y={t.y}
            className="bp-window font-sans"
            style={win(t)}
            fill="var(--bp-ink)"
            fontSize={t.size}
          >
            {t.text}
          </text>
        ))}
      </svg>
      <div className="grain absolute inset-0" />
    </div>
  );
}

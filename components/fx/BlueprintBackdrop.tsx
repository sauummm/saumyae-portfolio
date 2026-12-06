'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { useMotionValueEvent, useScroll } from 'motion/react';
import { usePathContent } from '@/components/path/PathProvider';
import type { PathId } from '@/content/paths';

/**
 * The sheet behind the whole site: blueprint paper (a fine grid and a major
 * grid) and the chosen path's drawing, which develops as the page scrolls:
 * the pages and screens of a website, or the agent, tools and approvals of
 * an AI workflow, in plain labels. Every line is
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

const circle = (cx: number, cy: number, r: number) => `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${r * 2} 0 a${r} ${r} 0 1 0 ${-r * 2} 0`;

// Both drawings share the sheet: a frame, an inner frame, a title block, a
// north arrow, the brief in the top left and the "Live" stamp at the end.
const SHEET: Line[] = [
  { d: 'M28 28 H1572 V972 H28 Z', s: 0, e: 0.05 },
  { d: 'M42 42 H1558 V958 H42 Z', s: 0.01, e: 0.07 },
  { d: 'M1226 838 H1558 M1226 838 V958 M1226 880 H1558 M1226 918 H1558 M1400 880 V958', s: 0.03, e: 0.1 },
  { d: 'M1500 92 L1520 150 L1500 138 L1480 150 Z M1500 62 V92', s: 0.04, e: 0.09 },
  // The brief: your idea, written down.
  { d: box(96, 118, 250, 150, 18) + ' M150 268 L132 300 L190 268', s: 0.05, e: 0.14 },
  { d: 'M126 170 H312 M126 196 H290 M126 222 H250', s: 0.1, e: 0.17 },
  // Live: a double ring and a tick.
  { d: circle(1170, 800, 70) + circle(1170, 800, 56) + ' M1144 802 L1162 822 L1198 780', s: 0.89, e: 0.97 },
];
const SHEET_LABELS: Label[] = [
  { x: 1242, y: 868, text: 'The Blueprint', size: 22, weight: 700, s: 0.06, e: 0.1 },
  { x: 1416, y: 945, text: 'Sheet 1 of 1', size: 13, s: 0.09, e: 0.13 },
  { x: 1500, y: 176, text: 'N', size: 14, anchor: 'middle', weight: 600, s: 0.06, e: 0.09 },
  { x: 108, y: 146, text: 'Your idea', size: 15, weight: 600, s: 0.08, e: 0.13 },
  { x: 1170, y: 898, text: 'Live', size: 15, weight: 600, anchor: 'middle', s: 0.93, e: 0.98 },
];

// Websites & apps: the pages, the screens, bookings and payments, then launch.
const SOFTWARE: Line[] = [
  { d: arrow(352, 192, 596, 120), s: 0.15, e: 0.19 },
  // The pages: home, and what hangs off it.
  { d: box(600, 84, 200, 70), s: 0.17, e: 0.23 },
  { d: 'M700 154 V190 M500 190 H900 M500 190 V214 M700 190 V214 M900 190 V214', s: 0.21, e: 0.25 },
  { d: box(410, 214, 180, 60) + box(610, 214, 180, 60) + box(810, 214, 180, 60), s: 0.23, e: 0.3 },
  // The screens: a desktop page and the same page on a phone.
  { d: box(300, 380, 430, 270, 12), s: 0.32, e: 0.4 },
  { d: 'M300 414 H730 M322 397 h1 M338 397 h1 M354 397 h1 M330 440 H520 M330 462 H470 M330 500 H700 V620 H330 Z M560 440 H700 V480 H560 Z', s: 0.36, e: 0.43 },
  { d: box(800, 372, 150, 286, 22) + ' M852 388 H898 M824 420 H926 M824 444 H900 M824 480 H926 V560 H824 Z M824 580 H926 V620 H824 Z', s: 0.39, e: 0.47 },
  { d: 'M730 515 H796', s: 0.45, e: 0.48, dashed: true },
  // Bookings and payments, and the order arriving with you.
  { d: arrow(952, 515, 1046, 515), s: 0.48, e: 0.51 },
  { d: box(1050, 400, 230, 200, 12) + ' M1050 446 H1280 M1096 400 V446 M1234 400 V446 M1050 497 H1280 M1050 548 H1280 M1127 446 V600 M1203 446 V600 M1144 518 L1158 532 L1184 506', s: 0.5, e: 0.58 },
  { d: box(1050, 620, 230, 56, 10) + ' M1072 636 H1112 V660 H1072 Z', s: 0.55, e: 0.6 },
  { d: arrow(1282, 500, 1350, 500), s: 0.58, e: 0.61 },
  { d: 'M1380 520 Q1380 470 1416 470 Q1452 470 1452 520 L1462 540 H1370 Z M1404 548 Q1416 562 1428 548', s: 0.6, e: 0.65 },
  // Launch: your name online, found on search, then live.
  { d: circle(281, 800, 62) + ' M219 800 H343 M281 738 Q246 800 281 862 Q316 800 281 738', s: 0.66, e: 0.74 },
  { d: arrow(346, 800, 466, 800), s: 0.73, e: 0.77 },
  { d: circle(540, 792, 40) + ' M568 820 L604 856', s: 0.75, e: 0.81 },
  { d: box(660, 760, 260, 80) + ' M684 786 H880 M684 812 H840', s: 0.79, e: 0.85 },
  { d: arrow(922, 800, 1090, 800), s: 0.85, e: 0.89 },
];
const SOFTWARE_LABELS: Label[] = [
  { x: 1242, y: 905, text: 'Project: your website', size: 14, s: 0.08, e: 0.12 },
  { x: 700, y: 124, text: 'Home', size: 15, weight: 600, anchor: 'middle', s: 0.2, e: 0.24 },
  { x: 500, y: 249, text: 'About', size: 14, anchor: 'middle', s: 0.26, e: 0.3 },
  { x: 700, y: 249, text: 'Services', size: 14, anchor: 'middle', s: 0.27, e: 0.31 },
  { x: 900, y: 249, text: 'Book or buy', size: 14, anchor: 'middle', s: 0.28, e: 0.32 },
  { x: 1010, y: 124, text: 'Every page, drawn first', size: 13, s: 0.29, e: 0.33 },
  { x: 300, y: 680, text: 'Your design', size: 15, weight: 600, s: 0.4, e: 0.45 },
  { x: 875, y: 688, text: 'On a phone', size: 15, weight: 600, anchor: 'middle', s: 0.45, e: 0.49 },
  { x: 1050, y: 388, text: 'Bookings & payments', size: 15, weight: 600, s: 0.55, e: 0.59 },
  { x: 1416, y: 590, text: 'To you', size: 15, weight: 600, anchor: 'middle', s: 0.62, e: 0.66 },
  { x: 281, y: 892, text: 'yourname.com', size: 15, weight: 600, anchor: 'middle', s: 0.71, e: 0.75 },
  { x: 540, y: 880, text: 'Found on search', size: 14, anchor: 'middle', s: 0.78, e: 0.82 },
  { x: 790, y: 864, text: 'Launch', size: 15, weight: 600, anchor: 'middle', s: 0.83, e: 0.87 },
];

// AI workflows: the work that comes in, the agent, your tools and rules,
// your approval, and the loop that runs every day.
const AGENTIC: Line[] = [
  { d: arrow(352, 192, 506, 192), s: 0.15, e: 0.19 },
  // The work as it arrives today.
  { d: box(540, 126, 200, 130, 10) + ' M526 140 V112 H726 M512 154 V98 H712', s: 0.17, e: 0.25 },
  { d: 'M562 160 H718 M562 186 H690 M562 212 H704', s: 0.22, e: 0.27 },
  { d: arrow(742, 192, 856, 192), s: 0.25, e: 0.29 },
  // The agent: reads, decides, acts.
  { d: box(860, 84, 360, 216, 18), s: 0.27, e: 0.35 },
  { d: box(884, 156, 92, 70, 10) + box(994, 156, 92, 70, 10) + box(1104, 156, 92, 70, 10), s: 0.32, e: 0.38 },
  { d: arrow(976, 191, 992, 191) + arrow(1086, 191, 1102, 191), s: 0.36, e: 0.39 },
  // Your tools, plugged into it.
  { d: 'M940 300 V380 M1040 300 V380 M1140 300 V380', s: 0.38, e: 0.42, dashed: true },
  { d: box(880, 380, 120, 64, 10) + box(980 + 20, 380, 120, 64, 10) + box(1120, 380, 120, 64, 10), s: 0.4, e: 0.47 },
  // Your documents and rules, which it learns from.
  { d: box(150, 400, 280, 170, 14) + ' M184 446 H398 M184 472 H372 M184 498 H386 M184 524 H350', s: 0.44, e: 0.51 },
  { d: 'M430 485 H660 Q700 485 700 445 V300 Q700 260 740 260 H858', s: 0.49, e: 0.54, dashed: true },
  // You approve.
  { d: arrow(1220, 192, 1330, 192), s: 0.52, e: 0.55 },
  { d: 'M1400 122 L1470 192 L1400 262 L1330 192 Z M1376 194 L1394 212 L1426 176', s: 0.53, e: 0.6 },
  { d: arrow(1400, 264, 1400, 476), s: 0.58, e: 0.62 },
  // Done, and on record.
  { d: box(1290, 480, 230, 130, 14) + ' M1314 524 H1470 M1314 550 H1440 M1314 576 H1456', s: 0.6, e: 0.67 },
  // The loop: it runs every day.
  { d: 'M1290 545 H860 Q780 545 780 625 V650', s: 0.64, e: 0.69, dashed: true },
  { d: circle(780, 714, 62) + ' M780 714 V676 M780 714 L806 730', s: 0.66, e: 0.74 },
  { d: 'M718 714 H560 Q520 714 520 674 V560 Q520 520 560 520 H700', s: 0.7, e: 0.76, dashed: true },
  // The weekly report: what it did and what it saved.
  { d: box(196, 760, 230, 100, 12) + ' M224 834 V812 M254 834 V796 M284 834 V804 M314 834 V786 M344 834 V778 M380 834 H216', s: 0.76, e: 0.84 },
  { d: arrow(428, 810, 1090, 810), s: 0.84, e: 0.89 },
];
const AGENTIC_LABELS: Label[] = [
  { x: 1242, y: 905, text: 'Project: your AI workflow', size: 14, s: 0.08, e: 0.12 },
  { x: 540, y: 286, text: 'Emails, forms, invoices', size: 15, weight: 600, s: 0.22, e: 0.27 },
  { x: 880, y: 124, text: 'Your AI agent', size: 15, weight: 600, s: 0.3, e: 0.35 },
  { x: 930, y: 250, text: 'Reads', size: 13, anchor: 'middle', s: 0.35, e: 0.39 },
  { x: 1040, y: 250, text: 'Decides', size: 13, anchor: 'middle', s: 0.36, e: 0.4 },
  { x: 1150, y: 250, text: 'Acts', size: 13, anchor: 'middle', s: 0.37, e: 0.41 },
  { x: 940, y: 418, text: 'Email', size: 14, anchor: 'middle', s: 0.44, e: 0.48 },
  { x: 1060, y: 418, text: 'Sheets', size: 14, anchor: 'middle', s: 0.45, e: 0.49 },
  { x: 1180, y: 418, text: 'Your CRM', size: 14, anchor: 'middle', s: 0.46, e: 0.5 },
  { x: 166, y: 598, text: 'Your documents & rules', size: 15, weight: 600, s: 0.48, e: 0.52 },
  { x: 1400, y: 300, text: 'You approve', size: 15, weight: 600, anchor: 'middle', s: 0.57, e: 0.61 },
  { x: 1306, y: 640, text: 'Done, and on record', size: 15, weight: 600, s: 0.64, e: 0.68 },
  { x: 780, y: 806, text: 'Every day', size: 15, weight: 600, anchor: 'middle', s: 0.71, e: 0.75 },
  { x: 196, y: 890, text: 'Weekly report: hours saved', size: 14, weight: 600, s: 0.8, e: 0.85 },
];

const DRAWINGS: Record<PathId, { lines: Line[]; labels: Label[] }> = {
  software: { lines: [...SHEET, ...SOFTWARE], labels: [...SHEET_LABELS, ...SOFTWARE_LABELS] },
  agentic: { lines: [...SHEET, ...AGENTIC], labels: [...SHEET_LABELS, ...AGENTIC_LABELS] },
};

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
  const { id } = usePathContent();
  const { lines, labels } = DRAWINGS[id];
  useMotionValueEvent(scrollYProgress, 'change', (p) => svgRef.current?.style.setProperty('--p', p.toFixed(4)));
  // A new drawing starts where the page already is, not from a blank sheet.
  useEffect(() => {
    svgRef.current?.style.setProperty('--p', scrollYProgress.get().toFixed(4));
  }, [id, scrollYProgress]);

  return (
    <div className="bp-sheet pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <svg
        key={id}
        ref={svgRef}
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        style={{ '--p': 0 } as CSSProperties}
        fill="none"
      >
        {lines.map((l, i) => (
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
        {labels.map((t) => (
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

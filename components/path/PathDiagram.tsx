import { BellRing, Bot, CalendarCheck, CircleCheckBig, Inbox, MonitorSmartphone, Repeat, Search, UserCheck } from 'lucide-react';
import type { PathContent } from '@/content/paths';
import { cn } from '@/lib/utils';

const ICONS = {
  search: Search,
  screens: MonitorSmartphone,
  book: CalendarCheck,
  bell: BellRing,
  inbox: Inbox,
  bot: Bot,
  approve: UserCheck,
  done: CircleCheckBig,
};

// The four stops sit at the corners of a 600 x 420 drawing, read clockwise
// from the top left. The connectors run between the cards' edges.
const W = 600;
const H = 420;
const SPOTS = [
  [120, 95],
  [480, 95],
  [480, 325],
  [120, 325],
] as const;
const HALF_W = 108;
const HALF_H = 58;

const SEGMENTS = [
  `M${SPOTS[0][0] + HALF_W} ${SPOTS[0][1]} H${SPOTS[1][0] - HALF_W}`,
  `M${SPOTS[1][0]} ${SPOTS[1][1] + HALF_H} V${SPOTS[2][1] - HALF_H}`,
  `M${SPOTS[2][0] - HALF_W} ${SPOTS[2][1]} H${SPOTS[3][0] + HALF_W}`,
  `M${SPOTS[3][0]} ${SPOTS[3][1] - HALF_H} V${SPOTS[0][1] + HALF_H}`,
];

const arrowHead = (seg: number) => {
  // Each segment ends in a small chevron pointing along it.
  const [dx, dy] = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
  ][seg];
  const end = [
    [SPOTS[1][0] - HALF_W, SPOTS[0][1]],
    [SPOTS[1][0], SPOTS[2][1] - HALF_H],
    [SPOTS[3][0] + HALF_W, SPOTS[2][1]],
    [SPOTS[3][0], SPOTS[0][1] + HALF_H],
  ][seg];
  const [x, y] = end;
  return `M${x - dx * 9 - dy * 6} ${y - dy * 9 - dx * 6} L${x} ${y} L${x - dx * 9 + dy * 6} ${y - dy * 9 + dx * 6}`;
};

/**
 * What the finished thing does for a business, in four stops: a plain
 * drawing, no tech. On wide screens the stops sit at the corners of a
 * square with dashes travelling between them (a loop for AI workflows,
 * which run every day); on a phone they stack in a column.
 */
export function PathDiagram({ content, className }: { content: PathContent; className?: string }) {
  const { nodes, loop, loopLabel } = content.diagram;
  const segs = loop ? 4 : 3;

  return (
    <figure className={cn('w-full', className)} aria-label={`${content.name}, how it works for you`}>
      {/* Wide: the square. */}
      <div className="relative hidden w-full sm:block" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
          {SEGMENTS.slice(0, segs).map((d, i) => (
            <g key={i} stroke="var(--bp-ink)" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
              <path d={d} className="flow-dash" strokeDasharray="7 6" style={{ animationDelay: `${-i * 0.35}s` }} />
              <path d={arrowHead(i)} />
            </g>
          ))}
          {loop && loopLabel && (
            <text x={W / 2} y={H / 2 + 5} textAnchor="middle" fill="var(--muted-foreground)" fontSize={15} className="font-sans">
              {loopLabel}
            </text>
          )}
        </svg>
        {loop && (
          <Repeat
            className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-[160%] text-muted-foreground"
            aria-hidden="true"
          />
        )}
        <ol>
          {nodes.map((node, i) => {
            const Icon = ICONS[node.icon];
            return (
              <li
                key={node.title}
                className="glass-chip absolute flex -translate-x-1/2 -translate-y-1/2 items-start gap-3 rounded-2xl p-3.5"
                style={{
                  left: `${(SPOTS[i][0] / W) * 100}%`,
                  top: `${(SPOTS[i][1] / H) * 100}%`,
                  width: `${((HALF_W * 2) / W) * 100}%`,
                  minHeight: `${((HALF_H * 2) / H) * 100}%`,
                }}
              >
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-foreground" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold leading-snug text-foreground">{node.title}</span>
                  <span className="mt-1 block text-[13px] leading-snug text-muted-foreground">{node.note}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Narrow: a column. */}
      <ol className="flex flex-col sm:hidden">
        {nodes.map((node, i) => {
          const Icon = ICONS[node.icon];
          return (
            <li key={node.title} className="flex flex-col items-start">
              <span className="glass-chip flex w-full items-center gap-3 rounded-2xl px-3.5 py-2.5">
                <Icon className="h-[18px] w-[18px] shrink-0 text-foreground" aria-hidden="true" />
                <span className="min-w-0 text-sm leading-snug">
                  <span className="block font-semibold text-foreground">{node.title}</span>
                  <span className="block text-muted-foreground">{node.note}</span>
                </span>
              </span>
              {i < nodes.length - 1 && <span className="ml-6 h-3 border-l border-dashed border-foreground/40" aria-hidden="true" />}
            </li>
          );
        })}
        {loop && loopLabel && (
          <li className="mt-2 flex items-center gap-2 pl-1 text-sm text-muted-foreground">
            <Repeat className="h-4 w-4" aria-hidden="true" />
            {loopLabel}
          </li>
        )}
      </ol>
    </figure>
  );
}

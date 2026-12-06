'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { site } from '@/content/site';
import { HeroFace } from '@/components/hero/HeroFace';
import { iconImages, rasterize } from './rasterize';

/**
 * The blueprint glass intro on the home page. It is the hero's own first
 * screen (HeroFace) drawn white on a blueprint-blue sheet: the name in 3D, its side walls turning
 * away from the pointer as if the pointer were the light, the two lines of
 * description, and the stages of both lifecycles drifting behind. One click,
 * tap, Enter or Space and the pane cracks from that point and shatters; the
 * shards fall away and the same screen is underneath, black on white.
 *
 * It shows on every full load of "/", and not after a client-side
 * navigation back to it in the same visit. A <noscript> rule in the layout
 * hides it when scripts are off, so it can never lock the page.
 *
 * Children read `useIntroReady()` so the hero's own entrance waits for the
 * glass to break instead of playing unseen underneath.
 */

const IntroReady = createContext(true);
export const useIntroReady = () => useContext(IntroReady);

// Survives client-side navigation, resets on every reload.
let enteredThisLoad = false;

type Ctx = CanvasRenderingContext2D;

/** The pane itself: a sheet of blueprint glass, its grid, one wide band of sheen and a brighter rim along the top. */
function paintGround(ctx: Ctx, w: number, h: number) {
  ctx.fillStyle = '#0b2b62';
  ctx.fillRect(0, 0, w, h);
  // The same grid as the paper underneath: a fine one every 24px, a major one every 120px.
  for (const [step, alpha] of [
    [24, 0.07],
    [120, 0.14],
  ]) {
    ctx.fillStyle = `rgba(225,237,255,${alpha})`;
    for (let x = step - 1; x < w; x += step) ctx.fillRect(x, 0, 1, h);
    for (let y = step - 1; y < h; y += step) ctx.fillRect(0, y, w, 1);
  }
  const sheen = ctx.createLinearGradient(0, 0, w, h);
  sheen.addColorStop(0, 'rgba(255,255,255,0)');
  sheen.addColorStop(0.32, 'rgba(255,255,255,0.055)');
  sheen.addColorStop(0.42, 'rgba(255,255,255,0)');
  sheen.addColorStop(0.7, 'rgba(255,255,255,0.025)');
  sheen.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h);
  const rim = ctx.createLinearGradient(0, 0, 0, 3);
  rim.addColorStop(0, 'rgba(255,255,255,0.18)');
  rim.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = rim;
  ctx.fillRect(0, 0, w, 3);
}

/** The title's side wall, lit from (lx, ly): twelve thin layers stepping away from the light, blue-white into deep blue. */
function extrusion(lx: number, ly: number) {
  const layers: string[] = [];
  for (let i = 1; i <= 12; i++) {
    const t = i / 12;
    const mix = (a: number, b: number) => Math.round(a + (b - a) * t);
    const c = `rgb(${mix(214, 14)},${mix(229, 44)},${mix(252, 104)})`;
    layers.push(`${(-lx * 0.055 * t).toFixed(4)}em ${(-ly * 0.055 * t).toFixed(4)}em 0 ${c}`);
  }
  return layers.join(', ');
}

type Pt = [number, number];
type Shard = {
  img: HTMLCanvasElement;
  ox: number; oy: number; // where the shard's box sits on the pane
  cx: number; cy: number; // its centre, the pivot it spins about
  delay: number;
  vx: number; vy: number; spin: number;
};

/**
 * Cracks the pane from (px, py) and lets it fall. The cracks run out from the
 * point as rays crossed by uneven rings; every cell between them is a shard,
 * cut once from the painted pane, then thrown outwards and pulled down.
 * Resolves when the last shard is off the screen.
 */
function shatter(still: HTMLCanvasElement, fx: HTMLCanvasElement, px: number, py: number, onBreak: () => void): Promise<void> {
  return new Promise((resolve) => {
    const W = still.width, H = still.height;
    const dpr = W / still.clientWidth;
    const x0 = px * dpr, y0 = py * dpr;
    let seed = 11;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

    // The crack pattern: rays out from the point, crossed by rings.
    const far = Math.hypot(Math.max(x0, W - x0), Math.max(y0, H - y0)) * 1.15;
    const RAYS = 15;
    const rays = Array.from({ length: RAYS }, (_, i) => ((i + rnd() * 0.6) / RAYS) * Math.PI * 2);
    const rings = [0, 0.035, 0.09, 0.17, 0.27, 0.4, 0.56, 0.76, 1].map((r) => r * far);
    const V: Pt[][] = rings.map((r, k) =>
      rays.map((a) => {
        const rr = k === 0 ? 0 : r * (0.86 + rnd() * 0.28);
        const aa = a + (k === 0 ? 0 : (rnd() - 0.5) * 0.12);
        return [x0 + Math.cos(aa) * rr, y0 + Math.sin(aa) * rr] as Pt;
      }),
    );

    const polys: Pt[][] = [];
    for (let k = 0; k < rings.length - 1; k++) {
      for (let i = 0; i < RAYS; i++) {
        const j = (i + 1) % RAYS;
        const a = V[k][i], b = V[k][j], c = V[k + 1][j], d = V[k + 1][i];
        if (k === 0) polys.push([a, c, d]);
        else if (rnd() < 0.5) polys.push([a, b, c], [a, c, d]);
        else polys.push([a, b, d], [b, c, d]);
      }
    }

    // Cut every shard out of the pane once, with a bright edge where the glass broke.
    const shards: Shard[] = polys.map((poly) => {
      const xs = poly.map((p) => p[0]), ys = poly.map((p) => p[1]);
      const ox = Math.floor(Math.max(-2, Math.min(...xs))) - 2;
      const oy = Math.floor(Math.max(-2, Math.min(...ys))) - 2;
      const bw = Math.ceil(Math.min(W + 2, Math.max(...xs))) + 2 - ox;
      const bh = Math.ceil(Math.min(H + 2, Math.max(...ys))) + 2 - oy;
      const img = document.createElement('canvas');
      img.width = Math.max(1, bw);
      img.height = Math.max(1, bh);
      const c = img.getContext('2d')!;
      c.beginPath();
      poly.forEach(([x, y], n) => (n ? c.lineTo(x - ox, y - oy) : c.moveTo(x - ox, y - oy)));
      c.closePath();
      c.save();
      c.clip();
      c.drawImage(still, -ox, -oy);
      c.restore();
      c.lineWidth = 1.2 * dpr;
      c.strokeStyle = 'rgba(255,255,255,0.32)';
      c.stroke();
      const cx = xs.reduce((s, v) => s + v, 0) / poly.length, cy = ys.reduce((s, v) => s + v, 0) / poly.length;
      const dx = cx - x0, dy = cy - y0, dist = Math.hypot(dx, dy) || 1;
      const push = (260 + rnd() * 380) * dpr * (1 - Math.min(0.6, dist / far));
      return {
        img, ox, oy, cx, cy,
        delay: 140 + (dist / far) * 260 + rnd() * 90,
        vx: (dx / dist) * push,
        vy: (dy / dist) * push - (80 + rnd() * 220) * dpr,
        spin: (rnd() - 0.5) * 7,
      };
    });

    const sctx = still.getContext('2d')!;
    const fctx = fx.getContext('2d')!;
    const G = 2600 * dpr;
    const start = performance.now();
    let broke = false;

    const frame = (now: number) => {
      const t = now - start;
      fctx.clearRect(0, 0, W, H);
      if (t < 140) {
        // The cracks run out from the point before anything moves.
        const reach = (t / 140) * far * 0.9;
        fctx.lineWidth = 1.1 * dpr;
        fctx.strokeStyle = 'rgba(255,255,255,0.55)';
        fctx.beginPath();
        for (const poly of polys) {
          for (let n = 0; n < poly.length; n++) {
            const a = poly[n], b = poly[(n + 1) % poly.length];
            if (Math.hypot(a[0] - x0, a[1] - y0) > reach || Math.hypot(b[0] - x0, b[1] - y0) > reach) continue;
            fctx.moveTo(a[0], a[1]);
            fctx.lineTo(b[0], b[1]);
          }
        }
        fctx.stroke();
        requestAnimationFrame(frame);
        return;
      }
      if (!broke) {
        broke = true;
        sctx.clearRect(0, 0, W, H);
        onBreak();
      }
      let alive = false;
      for (const s of shards) {
        const age = Math.max(0, t - s.delay) / 1000;
        const x = s.cx + s.vx * age;
        const y = s.cy + s.vy * age + 0.5 * G * age * age;
        if (y - s.img.height > H * 1.1 || x + s.img.width < -W * 0.1 || x - s.img.width > W * 1.1) continue;
        alive = true;
        const k = Math.min(1, age / 1.1);
        fctx.save();
        fctx.globalAlpha = 1 - k * k * 0.6;
        fctx.translate(x, y);
        fctx.rotate(s.spin * age);
        fctx.scale(1 - 0.12 * k, 1 - 0.12 * k);
        fctx.drawImage(s.img, s.ox - s.cx, s.oy - s.cy);
        fctx.restore();
      }
      if (alive && t < 3200) requestAnimationFrame(frame);
      else {
        fctx.clearRect(0, 0, W, H);
        resolve();
      }
    };
    requestAnimationFrame(frame);
  });
}

export function IntroGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(() => pathname === '/' && !enteredThisLoad);
  const [leaving, setLeaving] = useState(false);
  const [ready, setReady] = useState(!open);
  const faceRef = useRef<HTMLDivElement>(null);
  const enterRef = useRef<HTMLButtonElement>(null);
  const stillRef = useRef<HTMLCanvasElement>(null);
  const fxRef = useRef<HTMLCanvasElement>(null);
  const icons = useRef(new Map<string, HTMLImageElement>());
  const leavingRef = useRef(false);

  const ground = useCallback(() => {
    const c = stillRef.current, f = fxRef.current;
    if (!c || !f || leavingRef.current) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth, h = window.innerHeight;
    for (const el of [c, f]) {
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
    }
    const ctx = c.getContext('2d')!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paintGround(ctx, w, h);
  }, []);

  useEffect(() => {
    if (!open) return;
    // A reload keeps the old scroll position; the glass belongs over the top.
    window.scrollTo(0, 0);
    ground();
    enterRef.current?.focus({ preventScroll: true });
    const name = faceRef.current?.querySelector<HTMLElement>('[data-name]');
    const light = (x: number, y: number) => name && (name.style.textShadow = extrusion(x, y));
    light(-0.55, -0.75);
    // The icons are copied once they are on the page, ready for the break.
    const iconsTimer = window.setTimeout(() => {
      if (faceRef.current) icons.current = iconImages(faceRef.current);
    }, 300);
    let raf = 0;
    const onResize = () => ground();
    // The side wall turns away from the pointer, as if the pointer were the light.
    const onMove = (e: globalThis.PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() =>
        light(
          Math.max(-1, Math.min(1, (e.clientX / window.innerWidth - 0.5) * -2)),
          Math.max(-1, Math.min(1, (e.clientY / window.innerHeight - 0.5) * -2))
        )
      );
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onMove);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(iconsTimer);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
    };
  }, [open, ground]);

  const finish = useCallback(() => {
    enteredThisLoad = true;
    setReady(true);
    setOpen(false);
  }, []);

  const enter = useCallback(
    (px: number, py: number) => {
      if (leavingRef.current) return;
      const still = stillRef.current, fx = fxRef.current, face = faceRef.current;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce || !still || !fx || !face) {
        leavingRef.current = true;
        setLeaving(true);
        setReady(true);
        window.setTimeout(finish, 250);
        return;
      }
      // The page goes onto the glass, the live copy goes away, and the glass breaks.
      rasterize(still.getContext('2d')!, face, icons.current);
      leavingRef.current = true;
      setLeaving(true);
      shatter(still, fx, px, py, () => setReady(true)).then(finish);
    },
    [finish],
  );

  return (
    <IntroReady.Provider value={ready}>
      {children}
      {open && (
        <div
          id="intro"
          data-leaving={leaving}
          // The intro is the hero's screen in the other colours: the tokens flip here.
          className="fixed inset-0 z-[100] bg-[var(--intro-ground)] [--background:#0b2b62] [--border:rgba(220,235,255,0.16)] [--foreground:#eef4ff] [--muted-foreground:#a9bfe3] [--ring:#eef4ff] [--glass-tint:rgba(255,255,255,0.13)] [--glass-tint-2:rgba(255,255,255,0.035)] [--glass-edge:rgba(255,255,255,0.14)] [--glass-rim:rgba(255,255,255,0.45)] [--glass-low:rgba(0,0,0,0.5)] data-[leaving=true]:bg-transparent"
        >
          <canvas ref={stillRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
          <button
            ref={enterRef}
            type="button"
            // A pointer breaks the glass where it lands; a key breaks it in the middle.
            onClick={(e) => (e.detail ? enter(e.clientX, e.clientY) : enter(window.innerWidth / 2, window.innerHeight / 2))}
            aria-label={`${site.name}. Tell us what you do and what you want. Enter the site`}
            className="absolute inset-0 block h-full w-full cursor-pointer focus-visible:outline-none"
          />
          <div ref={faceRef} className={leaving ? 'invisible' : undefined}>
            <div className="pointer-events-none absolute inset-0 [&_button]:pointer-events-auto">
              <HeroFace mode="intro" onPress={enter} />
            </div>
            <span className="intro-prompt pointer-events-none absolute inset-x-0 bottom-[3.5vh] text-center text-base font-medium text-[var(--intro-muted)]">
              <span className="pointer-coarse:hidden">Click anywhere to enter</span>
              <span className="hidden pointer-coarse:inline">Tap anywhere to enter</span>
            </span>
          </div>
          <canvas ref={fxRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
        </div>
      )}
    </IntroReady.Provider>
  );
}

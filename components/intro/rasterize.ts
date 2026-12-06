/**
 * Copies what the intro shows in the DOM onto a canvas, so the glass that
 * breaks carries the page exactly as it was: the text word by word (font,
 * colour, letter spacing and text shadows, which is how the 3D name is drawn),
 * the boxes marked `data-paint` (fill, border, radius), and the icons, from
 * images made ahead of time by `iconImages`. Anything hidden or faded out is
 * skipped. Coordinates are viewport pixels: the intro is fixed to the viewport.
 */

type Ctx = CanvasRenderingContext2D & { letterSpacing?: string };

function visibleOpacity(el: Element, root: Element, cache: Map<Element, number>): number {
  const hit = cache.get(el);
  if (hit !== undefined) return hit;
  const cs = getComputedStyle(el);
  let o = cs.visibility === 'hidden' || cs.display === 'none' ? 0 : parseFloat(cs.opacity || '1');
  if (o > 0 && el !== root && el.parentElement) o *= visibleOpacity(el.parentElement, root, cache);
  cache.set(el, o);
  return o;
}

/** Splits a computed `text-shadow` into its layers. */
function shadows(value: string) {
  if (!value || value === 'none') return [];
  const parts: string[] = [];
  let depth = 0, start = 0;
  for (let i = 0; i < value.length; i++) {
    const c = value[i];
    if (c === '(') depth++;
    else if (c === ')') depth--;
    else if (c === ',' && depth === 0) {
      parts.push(value.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(value.slice(start));
  return parts.map((p) => {
    const color = p.match(/[a-z-]+\([^)]*\)|#[0-9a-f]{3,8}/i)?.[0] ?? 'transparent';
    const nums = [...p.replace(color, '').matchAll(/-?[\d.]+px/g)].map((m) => parseFloat(m[0]));
    return { color, x: nums[0] ?? 0, y: nums[1] ?? 0, blur: nums[2] ?? 0 };
  });
}

function roundRect(ctx: Ctx, r: DOMRect, radius: number) {
  ctx.beginPath();
  ctx.roundRect(r.left, r.top, r.width, r.height, Math.min(radius, r.width / 2, r.height / 2));
}

/** Turns every `svg[data-icon]` under root into an image of itself, in its own colour. */
export function iconImages(root: Element): Map<string, HTMLImageElement> {
  const out = new Map<string, HTMLImageElement>();
  root.querySelectorAll<SVGSVGElement>('svg[data-icon]').forEach((svg) => {
    const key = svg.dataset.icon!;
    if (out.has(key)) return;
    const color = getComputedStyle(svg).color;
    const clone = svg.cloneNode(true) as SVGSVGElement;
    const box = svg.getBoundingClientRect();
    clone.setAttribute('width', String(Math.max(1, box.width * 2)));
    clone.setAttribute('height', String(Math.max(1, box.height * 2)));
    const markup = new XMLSerializer().serializeToString(clone).replaceAll('currentColor', color);
    const img = new Image();
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
    out.set(key, img);
  });
  return out;
}

export function rasterize(ctx: Ctx, root: Element, icons: Map<string, HTMLImageElement>) {
  const cache = new Map<Element, number>();
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.currentNode as Node | null; node; node = walker.nextNode()) {
    if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as HTMLElement;
      if (el.hasAttribute('data-paint')) {
        const o = visibleOpacity(el, root, cache);
        if (o < 0.05) continue;
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        const radius = parseFloat(cs.borderTopLeftRadius) || 0;
        ctx.globalAlpha = o;
        roundRect(ctx, r, radius);
        ctx.fillStyle = cs.backgroundColor;
        ctx.fill();
        const bw = parseFloat(cs.borderTopWidth) || 0;
        if (bw > 0) {
          ctx.lineWidth = bw;
          ctx.strokeStyle = cs.borderTopColor;
          ctx.beginPath();
          ctx.roundRect(r.left + bw / 2, r.top + bw / 2, r.width - bw, r.height - bw, Math.max(0, radius - bw / 2));
          ctx.stroke();
        }
      } else if (el instanceof SVGSVGElement && el.dataset.icon) {
        const o = visibleOpacity(el, root, cache);
        const img = icons.get(el.dataset.icon);
        if (o < 0.05 || !img?.complete) continue;
        const r = el.getBoundingClientRect();
        ctx.globalAlpha = o;
        ctx.drawImage(img, r.left, r.top, r.width, r.height);
      }
      continue;
    }

    const text = node.textContent ?? '';
    const parent = node.parentElement;
    if (!parent || !text.trim()) continue;
    const o = visibleOpacity(parent, root, cache);
    if (o < 0.05) continue;
    const cs = getComputedStyle(parent);
    ctx.globalAlpha = o;
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    ctx.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    const layers = shadows(cs.textShadow).reverse();
    for (const m of text.matchAll(/\S+/g)) {
      range.setStart(node, m.index!);
      range.setEnd(node, m.index! + m[0].length);
      const r = range.getClientRects()[0];
      if (!r) continue;
      const word = m[0];
      const x = r.left;
      const y = r.top + ctx.measureText(word).fontBoundingBoxAscent;
      for (const s of layers) {
        if (s.blur > 0) {
          // A blurred layer: draw it far away and throw only its shadow back.
          ctx.save();
          // Shadow offsets ignore the canvas transform, so they are scaled by hand.
          const k = ctx.getTransform().a;
          ctx.shadowColor = s.color;
          ctx.shadowBlur = s.blur * k;
          ctx.shadowOffsetX = (s.x + 20000) * k;
          ctx.shadowOffsetY = s.y * k;
          ctx.fillStyle = '#000';
          ctx.fillText(word, x - 20000, y);
          ctx.restore();
        } else {
          ctx.fillStyle = s.color;
          ctx.fillText(word, x + s.x, y + s.y);
        }
      }
      ctx.fillStyle = cs.color;
      ctx.fillText(word, x, y);
    }
  }
  ctx.globalAlpha = 1;
  ctx.letterSpacing = '0px';
}

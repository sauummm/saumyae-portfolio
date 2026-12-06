'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

const NAMES: Record<string, string> = {
  data: 'Data: the schema, the indexes, the vectors',
  api: 'API: the services in between',
  ui: 'Interface: what people actually touch',
};

/**
 * "Stack", a Hairline figure (@lucasmarkes/hairline): data, API and interface
 * drawn as three isometric slabs. Pointing at a layer lifts everything above
 * it away. The kernel and the figure live in ./hairline; this only mounts it
 * and maps the figure's palette onto the site's tokens.
 */
export function HairlineStack({ className }: { className?: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [layer, setLayer] = useState('rest');

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let cancelled = false;
    let destroy: (() => void) | undefined;
    let svg: SVGSVGElement | undefined;

    Promise.all([import('./hairline/kernel.js'), import('./hairline/stack.js')]).then(([kernel, mod]) => {
      if (cancelled) return;
      const HL = kernel.default;
      const figure = mod.default;
      HL.inject(document);
      stage.setAttribute('data-hairline', figure.name);
      svg = HL.mk('svg', { viewBox: '0 0 400 320', 'aria-hidden': 'true' }, stage);
      const read = {
        get textContent() {
          return '';
        },
        set textContent(value: string) {
          setLayer(value || 'rest');
        },
      };
      destroy = figure.mount({ stage, svg, read }, figure.range[1]).destroy;
    });

    return () => {
      cancelled = true;
      destroy?.();
      svg?.remove();
    };
  }, []);

  return (
    <figure className={cn('m-0', className)}>
      <div
        ref={stageRef}
        role="img"
        aria-label="Data, API and interface stacked as one product: the layer under the pointer lifts everything above it away."
        className="[--hairline-plate:var(--background)] [--hairline-hi:var(--accent)] [--hairline-edge:color-mix(in_oklab,var(--foreground)_42%,transparent)] [--hairline-mid:color-mix(in_oklab,var(--foreground)_26%,transparent)] [--hairline-lo:color-mix(in_oklab,var(--foreground)_14%,transparent)] [--hairline-stroke:1.1]"
      />
      <figcaption className="mt-2 text-sm text-muted-foreground" aria-live="polite">
        {NAMES[layer] ?? 'Point at a layer'}
      </figcaption>
    </figure>
  );
}

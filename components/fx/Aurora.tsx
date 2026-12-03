/**
 * The page's backdrop: four slow-drifting color fields, a faint
 * perspective grid that fades out toward the edges, a pointer-following
 * light (driven by --cx/--cy from PointerTracker), and a film-grain layer
 * over everything so the gradients never band.
 *
 * Radial gradients rather than `filter: blur()` on solid circles — same
 * soft look at a fraction of the GPU cost on a fixed, full-viewport layer.
 * Pure CSS animation; the reduced-motion block in globals.css freezes it.
 */
export function Aurora() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div
        className="aurora-blob -left-[20vw] -top-[25vh] h-[80vh] w-[80vh]"
        style={{
          background: 'radial-gradient(circle, var(--aurora-1) 0%, transparent 65%)',
          animation: 'aurora-drift-a 28s ease-in-out infinite',
          opacity: 0.85,
        }}
      />
      <div
        className="aurora-blob -right-[18vw] top-[5vh] h-[75vh] w-[75vh]"
        style={{
          background: 'radial-gradient(circle, var(--aurora-2) 0%, transparent 65%)',
          animation: 'aurora-drift-b 34s ease-in-out infinite',
          opacity: 0.7,
        }}
      />
      <div
        className="aurora-blob bottom-[-30vh] left-[20vw] h-[85vh] w-[85vh]"
        style={{
          background: 'radial-gradient(circle, var(--aurora-3) 0%, transparent 62%)',
          animation: 'aurora-drift-c 40s ease-in-out infinite',
          opacity: 0.6,
        }}
      />
      <div
        className="aurora-blob bottom-[-20vh] right-[-10vw] h-[55vh] w-[55vh]"
        style={{
          background: 'radial-gradient(circle, var(--aurora-4) 0%, transparent 65%)',
          animation: 'aurora-drift-a 46s ease-in-out infinite reverse',
          opacity: 0.35,
        }}
      />

      {/* Pointer light — a wide, faint wash that trails the cursor. */}
      <div
        className="absolute inset-0 transition-[background] duration-300"
        style={{
          background:
            'radial-gradient(600px circle at var(--cx, 50%) var(--cy, 30%), color-mix(in oklab, var(--accent) 18%, transparent), transparent 60%)',
        }}
      />

      {/* Hairline grid, masked to a soft ellipse so it never hits an edge. */}
      <div
        className="absolute inset-0 opacity-[0.35] dark:opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, black, transparent)',
        }}
      />

      <div className="grain absolute inset-0" />
    </div>
  );
}

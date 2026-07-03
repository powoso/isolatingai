/**
 * AmbientBackground
 *
 * Two fixed, non-interactive layers that give the page its atmosphere:
 *  1. A fractal-noise grain overlay (`.noise-overlay`, defined in globals.css).
 *  2. Two large, heavily blurred gold light "blobs" that breathe slowly on
 *     offset timers to simulate ambient, three-dimensional depth.
 *
 * Purely decorative — hidden from assistive tech and pointer-transparent.
 */
export default function AmbientBackground() {
  return (
    <>
      {/* Analog grain */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Slow drifting light */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="animate-breathe-slow absolute left-[-10%] top-[-10%] h-[60vw] w-[60vw] rounded-full bg-accent/[0.015] blur-[100px]" />
        <div className="animate-breathe-slower absolute bottom-[-20%] right-[-10%] h-[70vw] w-[70vw] rounded-full bg-accent/[0.01] blur-[120px] [animation-delay:2s]" />
      </div>
    </>
  );
}

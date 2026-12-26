/**
 * Ambient backdrop for the Starter Project section: a photograph of a glowing
 * particle stream, slowly drifting. Pure CSS (see .starter-flow in style.css); reduced motion stills it.
 */
export default function AmbientField() {
  return (
    <div aria-hidden="true" className="starter-ambient pointer-events-none absolute inset-x-0 top-0 z-0">
      <div className="starter-flow" />
      {/* Neural "roots" loop over the stream; main.js plays it only while on screen. */}
      <video className="ambient-bg" data-ambient-bg src="/assets/video/RootsShort.MP4" muted loop playsInline preload="metadata" tabIndex={-1} style={{ zIndex: 0, opacity: 0.4 }} />
    </div>
  );
}

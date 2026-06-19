/** Fixed ambient background.
 *  Dark  → deep navy with neon aurora blobs + grid.
 *  Light → clean white with soft pastel washes + faint grid. */
export function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-950"
    >
      {/* grid (line color is theme-driven via --grid-line) */}
      <div className="absolute inset-0 grid-bg opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />

      {/* aurora blobs — vivid in dark, soft in light */}
      <div className="absolute -top-40 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-brand-600/25 blur-[140px] animate-aurora dark:opacity-100 light:bg-brand-400/20 light:blur-[150px]" />
      <div className="absolute top-1/3 -left-40 h-[34rem] w-[34rem] rounded-full bg-accent-500/15 blur-[130px] animate-float light:bg-accent-400/15" />
      <div className="absolute bottom-0 right-0 h-[36rem] w-[36rem] rounded-full bg-fuchsia-600/15 blur-[150px] animate-aurora light:bg-fuchsia-400/12" />

      {/* light-only top sheen for an airy, premium feel */}
      <div className="absolute inset-x-0 top-0 hidden h-80 bg-gradient-to-b from-white to-transparent light:block" />

      {/* dark-only vignette to deepen the edges */}
      <div className="absolute inset-0 hidden bg-[radial-gradient(ellipse_at_top,transparent_40%,rgba(5,6,10,0.9))] dark:block" />
    </div>
  );
}

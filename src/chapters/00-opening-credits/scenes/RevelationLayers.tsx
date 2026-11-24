/**
 * Scene 04 lighting (cinematic mode only): an iris of ivory light grows from
 * the spark, a warm film leak sweeps across, then solid paper settles.
 * All transform/opacity — no animated blur or clip-path.
 */
export function RevelationLayers() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        data-o="iris"
        className="absolute top-1/2 left-1/2 size-[100vmax] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          transform: 'scale(0)',
          background:
            'radial-gradient(circle, var(--color-ivory-100) 0%, var(--color-ivory-100) 36%, rgb(241 239 233 / 0.6) 52%, rgb(241 239 233 / 0) 70%)',
        }}
      />
      <div
        data-o="leak"
        className="invisible absolute -inset-y-1/4 left-1/2 w-[80vmax] -translate-x-1/2 -rotate-12"
        style={{
          background:
            'radial-gradient(ellipse at center, rgb(222 156 96 / 0.32) 0%, rgb(197 164 126 / 0.16) 38%, transparent 68%)',
        }}
      />
      <div data-o="paper" className="invisible absolute inset-0 bg-ivory-100" />
    </div>
  )
}

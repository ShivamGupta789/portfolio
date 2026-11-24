/** Fixed vignette + static grain over the whole story. Purely decorative, never intercepts input. */
export function FilmOverlay() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-(--z-overlay)">
      <div className="film-vignette absolute inset-0" />
      <div className="film-grain absolute inset-0" />
    </div>
  )
}

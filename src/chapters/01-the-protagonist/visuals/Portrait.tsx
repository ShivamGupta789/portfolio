import portraitAvif from '@/assets/images/protagonist-portrait.avif'
import portraitWebp from '@/assets/images/protagonist-portrait.webp'
import { cn } from '@/lib/cn'

/** Intrinsic size of the source image (prevents layout shift). */
const WIDTH = 620
const HEIGHT = 920

/**
 * The protagonist's portrait. AVIF with WebP fallback; edges feather into the
 * scene's darkness via a mask so the photograph reads as lit from within the
 * frame rather than pasted onto it.
 */
export function Portrait({ alt, className }: { alt: string; className?: string }) {
  return (
    <picture
      className={cn(
        'block aspect-[620/920]',
        '[mask-image:linear-gradient(to_bottom,transparent,black_6%,black_74%,transparent),linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]',
        '[mask-composite:intersect]',
        className,
      )}
    >
      <source type="image/avif" srcSet={portraitAvif} />
      <img
        src={portraitWebp}
        width={WIDTH}
        height={HEIGHT}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain"
      />
    </picture>
  )
}

import type { MotionPreference } from '@/app/providers/motion-context'
import { Label } from '@/components/ui/Typography'
import { useMotionPreference } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'

const OPTIONS: { value: MotionPreference; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'reduce', label: 'Reduced' },
  { value: 'full', label: 'Full' },
]

/** On-site override for motion intensity (in addition to the OS setting). */
export function MotionToggle() {
  const { preference, setPreference } = useMotionPreference()

  return (
    <div role="group" aria-label="Motion" className="flex items-center gap-3">
      <Label>Motion</Label>
      <div className="flex rounded-full border border-line p-0.5">
        {OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={preference === option.value}
            onClick={() => setPreference(option.value)}
            className={cn(
              'min-h-9 rounded-full px-3 font-label text-caption font-medium uppercase transition-colors duration-(--duration-fast)',
              preference === option.value ? 'bg-fg text-canvas' : 'text-fg-muted hover:text-fg',
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

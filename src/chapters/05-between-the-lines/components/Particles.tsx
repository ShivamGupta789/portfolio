import { useEffect, useRef } from 'react'
import type { ParticleKind } from '../atmospheres'

interface Config {
  count: number
  rgb: string
}

/** Restrained counts — atmosphere, not decoration. */
const CONFIG: Record<ParticleKind, Config> = {
  dust: { count: 34, rgb: '226 196 148' },
  glints: { count: 12, rgb: '205 150 72' },
  petals: { count: 9, rgb: '236 172 174' },
  stars: { count: 46, rgb: '236 228 242' },
}

const rand = (seed: number) => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

/**
 * Decorative particles for one atmosphere section (aria-hidden): golden dust drifting up
 * (first glance), brief warm glints (sunlight), a few falling petals (dusk), faint stars
 * (the unfinished ending). Canvas 2D, time-based, no React re-renders; runs only while on
 * screen and the tab is visible. The caller never mounts it under reduced motion.
 */
export function Particles({ kind }: { kind: ParticleKind }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const { count, rgb } = CONFIG[kind]
    const seed = kind.length * 101
    const ps = Array.from({ length: count }, (_, i) => ({
      x: rand(seed + i * 3 + 1),
      y: rand(seed + i * 3 + 2),
      s: rand(seed + i * 7 + 3),
      ph: rand(seed + i * 5 + 4) * Math.PI * 2,
      sp: 0.5 + rand(seed + i * 11 + 5),
    }))
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    const resize = () => {
      const r = canvas.getBoundingClientRect()
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    let frame = 0
    let running = false
    let last = performance.now() / 1000
    const born = last

    const draw = () => {
      frame = requestAnimationFrame(draw)
      const now = performance.now() / 1000
      const dt = Math.min(0.1, now - last)
      last = now
      const t = now - born
      const fade = Math.min(1, t / 1.6)
      ctx.clearRect(0, 0, w, h)
      for (const p of ps) {
        if (kind === 'dust') {
          p.y -= dt * 0.012 * p.sp
          if (p.y < -0.05) p.y = 1.05
          const x = (p.x + Math.sin(t * 0.25 + p.ph) * 0.012) * w
          const a = (0.18 + 0.32 * (0.5 + 0.5 * Math.sin(t * 0.7 + p.ph))) * fade
          const r = 0.8 + p.s * 1.8
          ctx.fillStyle = `rgb(${rgb} / ${a * 0.18})`
          ctx.beginPath()
          ctx.arc(x, p.y * h, r * 3.2, 0, Math.PI * 2)
          ctx.fill()
          ctx.fillStyle = `rgb(${rgb} / ${a})`
          ctx.beginPath()
          ctx.arc(x, p.y * h, r, 0, Math.PI * 2)
          ctx.fill()
        } else if (kind === 'glints') {
          // Mostly invisible; each glints briefly now and then.
          const a = Math.max(0, Math.sin(t * 0.55 * p.sp + p.ph)) ** 8 * 0.75 * fade
          if (a < 0.01) continue
          const x = p.x * w
          const y = p.y * h
          const r = 3 + p.s * 4
          ctx.strokeStyle = `rgb(${rgb} / ${a})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(x - r, y)
          ctx.lineTo(x + r, y)
          ctx.moveTo(x, y - r)
          ctx.lineTo(x, y + r)
          ctx.stroke()
        } else if (kind === 'petals') {
          p.y += dt * 0.018 * p.sp
          p.x += dt * (0.006 + Math.sin(t * 0.4 + p.ph) * 0.01)
          if (p.y > 1.06) {
            p.y = -0.06
            p.x = rand(p.ph * 100 + t)
          }
          if (p.x > 1.06) p.x = -0.06
          const a = (0.32 + p.s * 0.25) * fade
          ctx.save()
          ctx.translate(p.x * w, p.y * h)
          ctx.rotate(t * 0.35 * p.sp + p.ph)
          ctx.fillStyle = `rgb(${rgb} / ${a})`
          ctx.beginPath()
          ctx.ellipse(0, 0, 4 + p.s * 4, 2 + p.s * 2, 0, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        } else {
          const a = (0.12 + 0.42 * (0.5 + 0.5 * Math.sin(t * 0.45 * p.sp + p.ph))) * fade
          ctx.fillStyle = `rgb(${rgb} / ${a})`
          ctx.beginPath()
          ctx.arc(p.x * w, p.y * h, 0.5 + p.s * 0.9, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const play = () => {
      if (running) return
      running = true
      last = performance.now() / 1000
      frame = requestAnimationFrame(draw)
    }
    const pause = () => {
      running = false
      cancelAnimationFrame(frame)
    }
    let onScreen = false
    const io = new IntersectionObserver(([entry]) => {
      onScreen = Boolean(entry?.isIntersecting)
      if (onScreen && !document.hidden) play()
      else pause()
    })
    io.observe(canvas)
    const onVisibility = () => (document.hidden || !onScreen ? pause() : play())
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      pause()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [kind])

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
}

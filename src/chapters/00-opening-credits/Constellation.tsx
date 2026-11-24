import { useEffect, useRef, type RefObject } from 'react'
import { MONOGRAM } from './monogram'

interface ConstellationProps {
  /** The pinned stage — pointer movement over it gathers the constellation. */
  stageRef: RefObject<HTMLElement | null>
  /** Fine pointer: movement gathers the points. Otherwise (touch) it breathes on its own. */
  interactive: boolean
}

interface Particles {
  count: number
  /** Home (drift) position, 0–1 across the stage. */
  hx: Float32Array
  hy: Float32Array
  /** Target on the monogram, 0–1 inside its square. */
  tx: Float32Array
  ty: Float32Array
  phase: Float32Array
  speed: Float32Array
  /** 0–1: when this point joins the formation (gives an organic, staggered gather). */
  delay: Float32Array
  size: Float32Array
  /** A few points are ivory, the rest champagne. */
  ivory: Uint8Array
}

/** Deterministic pseudo-random in [0, 1). */
const rand = (seed: number) => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}
const smooth = (x: number) => {
  const t = Math.min(1, Math.max(0, x))
  return t * t * (3 - 2 * t)
}

/** Samples points inside the SG monogram (letters, ring and sparkle), as fractions of its square. */
function sampleMonogram(count: number) {
  const N = 320
  const canvas = document.createElement('canvas')
  canvas.width = N
  canvas.height = N
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return []
  const unit = N / MONOGRAM.size
  ctx.scale(unit, unit)
  ctx.fillStyle = '#fff'
  ctx.strokeStyle = '#fff'

  const { cx, cy, r } = MONOGRAM.ring
  const a = (MONOGRAM.sparkle.angle * Math.PI) / 180
  const gap = (14 * Math.PI) / 180
  ctx.lineWidth = 1.9
  ctx.beginPath()
  ctx.arc(cx, cy, r, a + gap, a - gap + Math.PI * 2)
  ctx.stroke()

  // Sparkle: a slim four-point star on the ring.
  const sx = cx + r * Math.cos(a)
  const sy = cy + r * Math.sin(a)
  ctx.beginPath()
  ctx.moveTo(sx, sy - 5)
  ctx.quadraticCurveTo(sx + 0.5, sy - 0.5, sx + 5, sy)
  ctx.quadraticCurveTo(sx + 0.5, sy + 0.5, sx, sy + 5)
  ctx.quadraticCurveTo(sx - 0.5, sy + 0.5, sx - 5, sy)
  ctx.quadraticCurveTo(sx - 0.5, sy - 0.5, sx, sy - 5)
  ctx.fill()

  for (const letter of MONOGRAM.letters) {
    ctx.save()
    ctx.translate(letter.tx, letter.ty)
    ctx.scale(letter.k, -letter.k)
    ctx.fill(new Path2D(letter.d))
    ctx.restore()
  }

  const { data } = ctx.getImageData(0, 0, N, N)
  const inside: [number, number][] = []
  for (let y = 0; y < N; y += 2) for (let x = 0; x < N; x += 2) if ((data[(y * N + x) * 4 + 3] ?? 0) > 140) inside.push([x / N, y / N])

  // Deterministic, even-ish pick across the filled area.
  const picked: [number, number][] = []
  for (let i = 0; i < count && inside.length; i++) {
    const p = inside[Math.floor(rand(i + 7) * inside.length)]
    if (p) picked.push(p)
  }
  return picked
}

function createParticles(count: number): Particles {
  const targets = sampleMonogram(count)
  const p: Particles = {
    count: targets.length,
    hx: new Float32Array(targets.length),
    hy: new Float32Array(targets.length),
    tx: new Float32Array(targets.length),
    ty: new Float32Array(targets.length),
    phase: new Float32Array(targets.length),
    speed: new Float32Array(targets.length),
    delay: new Float32Array(targets.length),
    size: new Float32Array(targets.length),
    ivory: new Uint8Array(targets.length),
  }
  targets.forEach(([x, y], i) => {
    p.hx[i] = rand(i * 3 + 1)
    p.hy[i] = rand(i * 3 + 2)
    p.tx[i] = x
    p.ty[i] = y
    p.phase[i] = rand(i * 5 + 3) * Math.PI * 2
    p.speed[i] = 0.12 + rand(i * 5 + 4) * 0.25
    p.delay[i] = rand(i * 7 + 5)
    p.size[i] = 1 + rand(i * 11 + 6) * 1.1
    p.ivory[i] = rand(i * 13 + 8) < 0.14 ? 1 : 0
  })
  return p
}

/**
 * Scene 01–02 atmosphere (decorative, aria-hidden): hundreds of fine gold points drift in
 * the dark. Moving the pointer gathers them into the SG monogram — the same mark as the
 * favicon — and they scatter again a moment after the pointer rests. It forms once on
 * its own after the light ignites; on touch it breathes in and out by itself.
 * Canvas 2D, no React re-renders; runs only while visible. Not rendered under reduced
 * motion (the caller only mounts it in cinematic mode).
 */
export function Constellation({ stageRef, interactive }: ConstellationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const stage = stageRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !stage || !ctx) return

    const small = window.matchMedia('(max-width: 767.98px)').matches
    const particles = createParticles(small ? 900 : 1600)
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = 0
    let height = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    // Pointer energy: movement charges it; it drains once the pointer rests.
    let energy = 0
    let lastMove = -10
    let pointer = { x: -9999, y: -9999 }
    let previous: { x: number; y: number } | null = null
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return
      const rect = canvas.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      if (previous) energy = Math.min(1, energy + Math.hypot(x - previous.x, y - previous.y) / 700)
      previous = { x, y }
      pointer = { x, y }
      lastMove = performance.now() / 1000
    }
    const onLeave = () => {
      previous = null
      pointer = { x: -9999, y: -9999 }
    }
    if (interactive) {
      stage.addEventListener('pointermove', onMove)
      stage.addEventListener('pointerleave', onLeave)
    }

    const start = performance.now() / 1000
    let gather = 0
    let last = start
    let frame = 0
    let running = false

    const draw = () => {
      frame = requestAnimationFrame(draw)
      // The scroll timeline hides the wrapper once the story moves on — skip drawing then.
      const wrapper = canvas.parentElement
      if (wrapper && wrapper.style.visibility === 'hidden') return

      const now = performance.now() / 1000
      const t = now - start
      // Time-based (not per-frame) easing, so the motion is the same at any frame rate.
      const dt = Math.min(0.1, now - last)
      last = now
      if (now - lastMove > 1.1) energy *= Math.exp(-dt * 2.2)

      // Goal: formed once on its own after the light ignites, then driven by the pointer
      // (or a slow breath on touch).
      const auto = t > 2 && t < 7.5 ? 1 : 0
      const driven = interactive ? Math.min(1, energy * 2.2) : 0.5 - 0.5 * Math.cos(((t - 7.5) / 12) * Math.PI * 2)
      const goal = t < 7.5 ? auto : driven
      gather += (goal - gather) * (1 - Math.exp(-dt * (goal > gather ? 1.6 : 0.9)))

      const fadeIn = smooth((t - 0.9) / 1.6)
      const cx = width / 2
      const cy = height / 2
      const mono = small ? Math.min(width * 0.92, height * 0.5) : Math.min(width, height) * 0.66
      // The hint sits just below the light; keep it readable over the formation.
      const hintTop = cy + 96
      const hintBottom = cy + 156

      ctx.clearRect(0, 0, width, height)
      for (let i = 0; i < particles.count; i++) {
        const sp = particles.speed[i]!
        const ph = particles.phase[i]!
        const hx = particles.hx[i]! * width + Math.sin(t * sp + ph) * 26
        const hy = particles.hy[i]! * height + Math.cos(t * sp * 0.8 + ph) * 22
        const txp = cx + (particles.tx[i]! - 0.5) * mono + Math.sin(t * 1.3 + ph) * 0.6
        const typ = cy + (particles.ty[i]! - 0.5) * mono + Math.cos(t * 1.1 + ph) * 0.6

        const g = smooth(gather * 1.3 - particles.delay[i]! * 0.3)
        const x = hx + (txp - hx) * g
        const y = hy + (typ - hy) * g

        let alpha = 0.32 + 0.58 * g
        const near = Math.hypot(x - pointer.x, y - pointer.y)
        if (near < 170) alpha += (1 - near / 170) * 0.35
        if (y > hintTop && y < hintBottom && Math.abs(x - cx) < 190) alpha *= 0.55
        alpha *= fadeIn
        if (alpha <= 0.01) continue

        ctx.fillStyle = particles.ivory[i] ? `rgba(241,239,233,${alpha})` : `rgba(197,164,126,${alpha})`
        const s = particles.size[i]! * (0.85 + g * 0.35)
        ctx.fillRect(x - s / 2, y - s / 2, s, s)
      }
    }

    const play = () => {
      if (running) return
      running = true
      frame = requestAnimationFrame(draw)
    }
    const pause = () => {
      running = false
      cancelAnimationFrame(frame)
    }

    // Run only while on screen and the tab is visible.
    let onScreen = true
    const io = new IntersectionObserver(([entry]) => {
      onScreen = Boolean(entry?.isIntersecting)
      if (onScreen && !document.hidden) play()
      else pause()
    })
    io.observe(canvas)
    const onVisibility = () => (document.hidden || !onScreen ? pause() : play())
    document.addEventListener('visibilitychange', onVisibility)
    play()

    return () => {
      pause()
      io.disconnect()
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      stage.removeEventListener('pointermove', onMove)
      stage.removeEventListener('pointerleave', onLeave)
    }
  }, [stageRef, interactive])

  return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full" />
}

import { gsap } from '@/lib/gsap'
import { EASE } from '@/lib/motion-tokens'
import { BOX } from '../visuals/geometry'
import { drawInto, typeLine, typeLines } from './shared'

/**
 * Scene 02: each language demo plays once when it arrives — the code is typed, then the
 * diagram shows what that code does. Not scrubbed: these are short "runs", read once.
 */
export function animateLanguageDemos(scope: HTMLElement) {
  scope.querySelectorAll<SVGSVGElement>('[data-demo]').forEach((svg) => {
    const q = gsap.utils.selector(svg)
    const tl = gsap.timeline({ scrollTrigger: { trigger: svg, start: 'top 80%' }, defaults: { ease: EASE.outExpo } })
    const part = (name: string) => q(`[data-demo-part="${name}"]`)
    const lines = q('[data-code="line"]')

    switch (svg.dataset.demo) {
      case 'python': {
        // The function is written; its blocks are revealed by indentation; then it runs.
        const t = typeLines(tl, lines, 0.1)
        drawInto(tl, part('guide'), t, { duration: 0.5, stagger: 0.15, ease: EASE.inOutQuart })
        drawInto(tl, part('rule'), t + 0.4, { duration: 0.5 })
        const [run, out] = [...q('[data-code="run"]'), ...q('[data-code="out"]')]
        const r = run ? t + 0.7 + typeLine(tl, run, t + 0.7) : t
        if (out) tl.fromTo(out, { opacity: 0, x: -6 }, { opacity: 1, x: 0, duration: 0.6 }, r + 0.25)
        break
      }

      case 'cpp': {
        // x is stored → p stores x's address → writing through *p changes x.
        const [l1, l2, l3] = lines
        tl.fromTo(q('[data-demo-part="new"]'), { opacity: 0 }, { opacity: 0, duration: 0 }, 0)
        tl.fromTo(q('[data-demo-part="old"]'), { opacity: 1 }, { opacity: 1, duration: 0 }, 0)
        let t = 0.1
        if (l1) t += typeLine(tl, l1, t)
        tl.fromTo(part('cell-x'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.6 }, t)
        t += 0.35
        if (l2) t += typeLine(tl, l2, t)
        tl.fromTo(part('cell-p'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.6 }, t)
        drawInto(tl, part('arrow'), t + 0.3, { duration: 0.7, ease: EASE.inOutQuart })
        tl.fromTo(part('arrow-head'), { opacity: 0 }, { opacity: 1, duration: 0.3 }, t + 0.9)
        t += 1.1
        if (l3) t += typeLine(tl, l3, t)
        tl.fromTo(part('pulse'), { opacity: 0 }, { opacity: 1, duration: 0.3 }, t)
        tl.to(part('old'), { opacity: 0, y: -8, duration: 0.4 }, t + 0.5)
        tl.fromTo(part('new'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5 }, t + 0.7)
        break
      }

      case 'sql': {
        // The query is written, the table is scanned row by row, matches form the result.
        const t = typeLines(tl, lines, 0.1)
        const rows = 4
        const step = 0.32
        tl.fromTo(part('scan'), { opacity: 0, y: 0 }, { opacity: 1, duration: 0.2 }, t + 0.1)
        for (let i = 1; i < rows; i++) tl.to(part('scan'), { y: i * 18, duration: 0.18, ease: EASE.inOutQuart }, t + 0.1 + i * step)
        tl.to(part('scan'), { opacity: 0, duration: 0.3 }, t + 0.1 + rows * step)
        // Rows resolve in order as the scan reaches them.
        const groups = [...svg.querySelectorAll('[data-demo-part="hit"], [data-demo-part="miss"]')]
        groups.forEach((g, i) => {
          const at = t + 0.25 + i * step
          if (g.getAttribute('data-demo-part') === 'miss') tl.fromTo(g, { opacity: 1 }, { opacity: 0.35, duration: 0.3 }, at)
          else tl.fromTo(g.querySelector('[data-demo-part="hit-band"]'), { opacity: 0 }, { opacity: 1, duration: 0.3 }, at)
        })
        tl.fromTo(part('result'), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, stagger: 0.15 }, t + 0.2 + rows * step)
        break
      }

      case 'html-css': {
        // Markup creates the element; CSS then gives it padding, then margin.
        const html = q('[data-code="html"]')
        const css = q('[data-code="css"]')
        const [cssOpen, padding, margin, cssClose] = css
        let t = typeLines(tl, html, 0.1)
        tl.fromTo([part('content'), part('content-text')], { opacity: 0 }, { opacity: 1, duration: 0.5 }, t)
        // Before CSS: the border hugs the content (no padding), and there is no margin.
        tl.fromTo(part('border'), { attr: BOX.content, opacity: 0 }, { attr: BOX.content, opacity: 1, duration: 0.4 }, t)
        tl.fromTo(part('margin'), { attr: BOX.border, opacity: 0 }, { attr: BOX.border, opacity: 0, duration: 0 }, 0)
        tl.fromTo([part('padding-label'), part('margin-label')], { opacity: 0 }, { opacity: 0, duration: 0 }, 0)
        t += 0.5
        if (cssOpen) t += typeLine(tl, cssOpen, t) + 0.06
        if (padding) t += typeLine(tl, padding, t)
        tl.to(part('border'), { attr: BOX.border, duration: 0.8, ease: EASE.inOutQuart }, t)
        tl.to(part('padding-label'), { opacity: 1, duration: 0.4 }, t + 0.6)
        t += 0.5
        if (margin) t += typeLine(tl, margin, t)
        tl.to(part('margin'), { attr: BOX.margin, opacity: 1, duration: 0.8, ease: EASE.inOutQuart }, t)
        tl.to(part('margin-label'), { opacity: 1, duration: 0.4 }, t + 0.6)
        if (cssClose) typeLine(tl, cssClose, t + 0.1)
        break
      }
    }
  })
}

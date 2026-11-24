import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import { BASIS_LABEL, creations, STATUS_LABEL, type Basis, type Component, type Media, type Project, type Status } from '../creations.content'

const { labels } = creations

/** Small editorial label (Manrope caps). */
export function Caps({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('font-label text-caption font-medium tracking-[0.24em] uppercase', className)}>{children}</p>
}

/**
 * Basis marker — a shape plus the word, so it never relies on colour or line style alone.
 * built ● · in progress ◐ · separate prototype ◇ · designed ◌ (dashed) · concept ┈ (dotted)
 */
export function BasisTag({ basis, className }: { basis: Basis; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2 font-label text-caption font-semibold tracking-[0.18em] whitespace-nowrap uppercase', basis === 'built' ? 'text-accent' : 'text-fg-muted', className)}>
      <svg aria-hidden viewBox="0 0 12 12" className="size-3 shrink-0 text-accent">
        {basis === 'built' && <circle cx="6" cy="6" r="5" fill="currentColor" />}
        {basis === 'in-progress' && (
          <>
            <circle cx="6" cy="6" r="4.75" fill="none" stroke="currentColor" />
            <path d="M 6 1.25 A 4.75 4.75 0 0 1 6 10.75 Z" fill="currentColor" />
          </>
        )}
        {basis === 'prototype' && <path d="M 6 1 L 11 6 L 6 11 L 1 6 Z" fill="none" stroke="currentColor" />}
        {basis === 'designed' && <circle cx="6" cy="6" r="4.75" fill="none" stroke="currentColor" strokeDasharray="2 2" />}
        {basis === 'concept' && <circle cx="6" cy="6" r="4.75" fill="none" stroke="currentColor" strokeDasharray="0.5 2" strokeLinecap="round" />}
      </svg>
      {BASIS_LABEL[basis]}
    </span>
  )
}

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className="inline-flex min-h-8 items-center border border-accent px-3 font-label text-caption font-semibold tracking-[0.2em] text-accent uppercase">
      <span className="sr-only">Status: </span>
      {STATUS_LABEL[status]}
    </span>
  )
}

/** Project header: number · category · status, then the title and the editorial headline. */
export function ProjectHeader({ project }: { project: Project }) {
  return (
    <header data-p="header" className="max-w-5xl">
      <div data-p="reveal" className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <span className="font-label text-caption font-semibold tracking-[0.24em] text-accent">
          <span className="sr-only">Project </span>
          {project.number}
        </span>
        <span aria-hidden className="h-px w-10 bg-accent" />
        {project.status !== 'pending' && <span className="font-label text-caption font-medium tracking-[0.24em] text-fg-muted uppercase">{project.category}</span>}
        <StatusBadge status={project.status} />
      </div>
      <h3 id={`project-${project.id}-title`} className="mt-8 overflow-hidden pt-[0.04em] pb-[0.1em]">
        <span data-p="title" className="block font-display text-[clamp(2.75rem,0.8rem+8vw,8.5rem)] leading-[0.92] font-light tracking-[0.01em] text-balance text-fg">
          {project.title}
        </span>
      </h3>
      {project.alsoKnownAs && (
        <p data-p="reveal" className="mt-4 text-body text-fg-muted">
          Also listed on my résumé as “{project.alsoKnownAs}”.
        </p>
      )}
      {project.heading && (
        <p data-p="reveal" className="mt-8 max-w-[24ch] font-display text-h2 font-light text-pretty text-fg-muted italic">
          {project.heading}
        </p>
      )}
    </header>
  )
}

/** A titled block in the text column. */
export function Block({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section data-p="reveal" className={cn('border-t border-line pt-6', className)}>
      <h4 className="font-label text-caption font-semibold tracking-[0.24em] text-accent uppercase">{title}</h4>
      <div className="mt-5">{children}</div>
    </section>
  )
}

/** Components with their basis and where each was confirmed. */
export function ComponentList({ items, active, onActive }: { items: readonly Component[]; active?: string | null; onActive?: (id: string | null) => void }) {
  return (
    <ul className="grid gap-6">
      {items.map((c) => (
        <li
          key={c.id}
          data-p="component"
          data-component={c.id}
          onPointerEnter={() => onActive?.(c.id)}
          onPointerLeave={() => onActive?.(null)}
          className={cn('border-l pl-5 transition-colors duration-500', active === c.id ? 'border-accent' : 'border-line')}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h5 className="font-display text-h3 font-normal text-fg">{c.name}</h5>
            <BasisTag basis={c.basis} />
          </div>
          <p className="mt-2 text-body text-fg-muted">{c.role}</p>
          {c.evidence && (
            <p className="creations-mono mt-2 text-[0.75rem] leading-relaxed text-fg-muted/80">
              <span className="sr-only">{labels.evidence}: </span>
              {c.evidence}
            </p>
          )}
        </li>
      ))}
    </ul>
  )
}

export function Steps({ steps }: { steps: NonNullable<Project['steps']> }) {
  return (
    <ol className="grid gap-5">
      {steps.map((s, i) => (
        <li key={s.name} data-p="component" className="grid grid-cols-[2.25rem_1fr] gap-x-3">
          <span className="creations-mono pt-1 text-[0.8125rem] text-accent">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h5 className="font-display text-h3 font-normal text-fg">{s.name}</h5>
            <p className="mt-1.5 text-body text-fg-muted">{s.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function TechStack({ stack }: { stack: NonNullable<Project['stack']> }) {
  const notes = stack.filter((s) => s.note)
  return (
    <>
      <ul className="flex flex-wrap gap-2" aria-label="Technologies">
        {stack.map((s) => (
          <li key={s.name} className={cn('creations-mono border px-3 py-1.5 text-[0.8125rem]', s.note ? 'border-dashed border-line text-fg-muted' : 'border-line text-fg')}>
            {s.name}
            {s.note && <span aria-hidden> *</span>}
          </li>
        ))}
      </ul>
      {notes.map((s) => (
        <p key={s.name} className="mt-3 text-caption leading-relaxed tracking-[0.02em] text-fg-muted">
          * {s.name}: {s.note}
        </p>
      ))}
    </>
  )
}

export function ProjectLinks({ project }: { project: Project }) {
  const { github, demo } = project.links ?? {}
  if (!github && !demo) return <p className="text-body text-fg-muted">{labels.githubPending}</p>
  return (
    <ul className="flex flex-wrap gap-x-8 gap-y-3">
      {github && (
        <li>
          <ExternalLink href={github} label={`${project.title} source code on GitHub`}>
            View the source on GitHub
          </ExternalLink>
        </li>
      )}
      {demo && (
        <li>
          <ExternalLink href={demo} label={`${project.title} live demo`}>
            Live demo
          </ExternalLink>
        </li>
      )}
    </ul>
  )
}

function ExternalLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens in a new tab)`}
      className="group inline-flex min-h-11 items-center gap-2 border-b border-accent/60 text-body text-fg transition-colors hover:border-accent hover:text-accent"
    >
      {children}
      <ArrowUpRight aria-hidden className="size-4 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
    </a>
  )
}

/** Real project output / screenshot (AVIF with WebP fallback). */
export function Picture({ media, className, index }: { media: Media; className?: string; index?: number }) {
  return (
    <picture className={cn('block overflow-hidden bg-surface', className)}>
      <source srcSet={media.avif} type="image/avif" />
      <img
        data-p="frame-img"
        data-index={index}
        src={media.webp}
        alt={media.alt}
        width={512}
        height={512}
        loading="lazy"
        decoding="async"
        className="block size-full object-cover"
      />
    </picture>
  )
}

/** Notes in small print (sources and caveats). */
export function Notes({ notes }: { notes?: readonly string[] }) {
  if (!notes?.length) return null
  return (
    <div data-p="reveal" className="grid gap-2">
      {notes.map((n) => (
        <p key={n} className="text-caption leading-relaxed tracking-[0.02em] text-fg-muted">
          {n}
        </p>
      ))}
    </div>
  )
}

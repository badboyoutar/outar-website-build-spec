import { cn } from '@/lib/utils'

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-7xl px-5 md:px-8', className)}>{children}</div>
}

export function Section({
  id,
  className,
  children,
  labelledBy,
}: {
  id?: string
  className?: string
  children: React.ReactNode
  labelledBy?: string
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn('border-t border-rule py-20 md:py-28', className)}>
      <Container>{children}</Container>
    </section>
  )
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn('flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-primary', className)}>
      <span aria-hidden="true" className="h-px w-6 bg-primary" />
      {children}
    </p>
  )
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  className,
}: {
  id?: string
  eyebrow?: string
  title: React.ReactNode
  lead?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex max-w-3xl flex-col gap-5', className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 id={id} className="text-balance text-3xl font-semibold uppercase leading-[1.05] tracking-tight md:text-5xl">
        {title}
      </h2>
      {lead && <p className="text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">{lead}</p>}
    </div>
  )
}

export function StatusTag({ children, tone = 'muted' }: { children: React.ReactNode; tone?: 'muted' | 'amber' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 border px-2 py-1 font-mono text-[11px] uppercase tracking-widest',
        tone === 'amber' ? 'border-primary/50 text-primary' : 'border-border text-muted-foreground',
      )}
    >
      <span aria-hidden="true" className={cn('size-1.5', tone === 'amber' ? 'bg-primary' : 'bg-muted-foreground')} />
      {children}
    </span>
  )
}

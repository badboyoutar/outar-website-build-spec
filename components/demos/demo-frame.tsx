'use client'

import { Play, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'

export function DemoFrame({
  code,
  title,
  stages,
  activeStage,
  running,
  done,
  onRun,
  onReset,
  runLabel = 'Run demonstration',
  controls,
  children,
}: {
  code: string
  title: string
  stages: string[]
  activeStage: number
  running: boolean
  done: boolean
  onRun: () => void
  onReset: () => void
  runLabel?: string
  controls?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="border border-border bg-card">
      <div className="flex flex-col gap-4 border-b border-border px-5 py-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            {code} {'·'} Simulated demonstration {'·'} Sample data
          </p>
          <h3 className="text-lg font-semibold">{title}</h3>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {controls}
          <button
            type="button"
            onClick={onRun}
            disabled={running}
            className="inline-flex h-9 items-center gap-2 bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
          >
            <Play className="size-3.5" aria-hidden="true" />
            {running ? 'Running…' : done ? 'Run again' : runLabel}
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex h-9 items-center gap-2 border border-border px-3 text-sm text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>
      <ol
        className="flex overflow-x-auto border-b border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        aria-label="Pipeline stages"
        aria-describedby={`${code.toLowerCase()}-pipeline-scroll-hint`}
        aria-keyshortcuts="ArrowLeft ArrowRight"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
          event.preventDefault()
          event.currentTarget.scrollBy({ left: event.key === 'ArrowRight' ? 144 : -144 })
        }}
      >
        {stages.map((s, i) => {
          const state = activeStage > i ? 'done' : activeStage === i ? 'active' : 'pending'
          return (
            <li
              key={s}
              aria-current={state === 'active' ? 'step' : undefined}
              className={cn(
                'flex min-w-28 flex-1 items-center gap-2 border-r border-border px-4 py-3 font-mono text-[11px] uppercase tracking-widest last:border-r-0',
                state === 'done' && 'text-foreground',
                state === 'active' && 'bg-primary/10 text-primary',
                state === 'pending' && 'text-muted-foreground/60',
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'size-1.5 shrink-0',
                  state === 'done' && 'bg-success',
                  state === 'active' && 'animate-pulse bg-primary',
                  state === 'pending' && 'bg-border',
                )}
              />
              {s}
            </li>
          )
        })}
      </ol>
      <p id={`${code.toLowerCase()}-pipeline-scroll-hint`} className="border-b border-border px-5 py-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground md:hidden">
        Swipe or use arrow keys to view all stages
      </p>
      <div aria-live="polite">{children}</div>
      <p className="border-t border-border px-5 py-3 font-mono text-[11px] leading-relaxed text-muted-foreground">
        This is a frontend simulation with scripted, fictitious data. It is not connected to a live AI model or any
        external system.
      </p>
    </div>
  )
}

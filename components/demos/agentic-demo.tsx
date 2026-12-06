'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { DemoFrame } from './demo-frame'
import { useStepper } from './use-stepper'

const stages = ['Objective', 'Plan', 'Execute', 'Verify', 'Report']

type Line = { stage: number; kind: 'plan' | 'tool' | 'result' | 'check' | 'warn'; text: string }

const scenarios = {
  overdue: {
    label: 'Overdue deliveries',
    objective: 'Identify purchase orders overdue by more than 5 days and notify each supplier with a delivery update request.',
    lines: [
      { stage: 1, kind: 'plan', text: '1. Query open POs with due date < today − 5d' },
      { stage: 1, kind: 'plan', text: '2. Confirm no goods receipt exists for each PO' },
      { stage: 1, kind: 'plan', text: '3. Draft supplier notifications from template' },
      { stage: 2, kind: 'tool', text: 'erp.query_purchase_orders(status="open", overdue_days>5)' },
      { stage: 2, kind: 'result', text: '→ 7 records returned' },
      { stage: 2, kind: 'tool', text: 'erp.get_goods_receipts(po_ids=[7])' },
      { stage: 2, kind: 'result', text: '→ 2 POs have partial receipts' },
      { stage: 2, kind: 'tool', text: 'email.draft(template="delivery_update", n=7)' },
      { stage: 3, kind: 'check', text: '✓ Supplier contacts resolved for 7/7' },
      { stage: 3, kind: 'warn', text: '! 2 partial receipts — drafts adjusted to remaining qty' },
      { stage: 3, kind: 'check', text: '✓ No duplicate notification in last 72h' },
    ] as Line[],
    report: [
      '7 overdue purchase orders identified; 2 with partial receipts.',
      '7 notification drafts prepared with remaining quantities.',
      'Sending held for approval: policy requires human sign-off for external email.',
    ],
  },
  spend: {
    label: 'Monthly spend summary',
    objective: 'Produce a summary of last month’s spend by category and flag any category more than 15% over budget.',
    lines: [
      { stage: 1, kind: 'plan', text: '1. Retrieve posted invoices for previous month' },
      { stage: 1, kind: 'plan', text: '2. Aggregate by spend category' },
      { stage: 1, kind: 'plan', text: '3. Compare against budget table' },
      { stage: 2, kind: 'tool', text: 'finance.list_invoices(period="prev_month", status="posted")' },
      { stage: 2, kind: 'result', text: '→ 412 invoices returned' },
      { stage: 2, kind: 'tool', text: 'sql.aggregate(group_by="category")' },
      { stage: 2, kind: 'tool', text: 'finance.get_budget(period="prev_month")' },
      { stage: 3, kind: 'check', text: '✓ Aggregate total reconciles to ledger' },
      { stage: 3, kind: 'warn', text: '! 1 category exceeds threshold: Logistics +18.2%' },
      { stage: 3, kind: 'check', text: '✓ All figures carry source query references' },
    ] as Line[],
    report: [
      'Spend summary generated across 9 categories.',
      'Logistics flagged at 18.2% over budget; source invoices attached.',
      'Report published to finance workspace (read-only action, no approval required).',
    ],
  },
} as const

type Key = keyof typeof scenarios

export function AgenticDemo() {
  const [key, setKey] = useState<Key>('overdue')
  const scenario = scenarios[key]
  const total = scenario.lines.length + 2
  const { step, running, done, run, reset } = useStepper(total, 520)

  const visible = Math.max(0, step)
  const current =
    step < 0
      ? -1
      : done
        ? 5
        : step === 0
          ? 0
          : step > scenario.lines.length
            ? 4
            : scenario.lines[step - 1].stage

  return (
    <DemoFrame
      code="LAB-03"
      title="Agent execution with verification"
      stages={stages}
      activeStage={current}
      running={running}
      done={done}
      onRun={run}
      onReset={reset}
      runLabel="Run agent"
      controls={
        <div role="group" aria-label="Objective" className="flex border border-border">
          {(Object.keys(scenarios) as Key[]).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={key === k}
              disabled={running}
              onClick={() => {
                setKey(k)
                reset()
              }}
              className={cn(
                'h-9 px-3 text-sm',
                key === k ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {scenarios[k].label}
            </button>
          ))}
        </div>
      }
    >
      <div className="grid md:grid-cols-5">
        <div className="border-b border-border p-5 md:col-span-2 md:border-b-0 md:border-r">
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Objective</p>
          <p className="mt-3 text-pretty leading-relaxed">{scenario.objective}</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-4 font-mono text-xs">
            <div>
              <dt className="text-muted-foreground">Permissions</dt>
              <dd className="mt-1">read · draft</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Max iterations</dt>
              <dd className="mt-1">20</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Write actions</dt>
              <dd className="mt-1">approval required</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Logging</dt>
              <dd className="mt-1">full trace</dd>
            </div>
          </dl>
        </div>
        <div className="min-h-72 bg-background p-5 font-mono text-xs leading-relaxed md:col-span-3">
          <p className="text-muted-foreground">{'$ agent.run --trace'}</p>
          <ul className="mt-2 flex flex-col gap-1">
            {scenario.lines.slice(0, visible).map((l, i) => (
              <li
                key={i}
                className={cn(
                  'rise-in',
                  l.kind === 'plan' && 'text-foreground/80',
                  l.kind === 'tool' && 'text-primary',
                  l.kind === 'result' && 'pl-4 text-muted-foreground',
                  l.kind === 'check' && 'text-success',
                  l.kind === 'warn' && 'text-primary',
                )}
              >
                {l.text}
              </li>
            ))}
            {running && <li className="animate-pulse text-muted-foreground">{'▍'}</li>}
          </ul>
        </div>
      </div>
      {done && (
        <div className="rise-in border-t border-border p-5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-primary">Verified completion report</p>
          <ul className="mt-3 flex flex-col gap-2 text-sm leading-relaxed">
            {scenario.report.map((r) => (
              <li key={r} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-primary" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      )}
    </DemoFrame>
  )
}

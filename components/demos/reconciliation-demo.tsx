'use client'

import { useState } from 'react'
import { AlertTriangle, Check, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'
import { DemoFrame } from './demo-frame'
import { useStepper } from './use-stepper'

type Finding = {
  field: string
  sourceAValue: string
  sourceBValue: string
  sourceARef: string
  sourceBRef: string
  sourceAEvidence: string
  sourceBEvidence: string
  result: 'match' | 'discrepancy' | 'review'
  explanation: string
}

type SampleSet = {
  id: string
  name: string
  sourceA: string
  sourceB: string
  sourceAType: string
  sourceBType: string
  findings: Finding[]
}

const sampleSets: SampleSet[] = [
  {
    id: 'boq-drawing',
    name: 'BOQ vs engineering drawing',
    sourceA: 'BOQ-204 · revision B',
    sourceB: 'STR-203 · revision C',
    sourceAType: 'Bill of quantities · page 6',
    sourceBType: 'Structural drawing · page 12',
    findings: [
      {
        field: 'Element reference', sourceAValue: 'Retaining wall R-04', sourceBValue: 'Retaining wall R-04',
        sourceARef: 'BOQ-204 · p. 6 · line 4.2', sourceBRef: 'STR-203 · p. 12 · detail D3',
        sourceAEvidence: 'Work item: Retaining wall R-04', sourceBEvidence: 'Detail title: Retaining wall R-04',
        result: 'match', explanation: 'The source labels align for this illustrative comparison.',
      },
      {
        field: 'Concrete quantity', sourceAValue: '128.4 m³', sourceBValue: '121.1 m³',
        sourceARef: 'BOQ-204 · p. 6 · line 4.2', sourceBRef: 'STR-203 · p. 12 · schedule S1',
        sourceAEvidence: 'Concrete, retaining wall R-04: 128.4 m³', sourceBEvidence: 'Calculated concrete volume, R-04: 121.1 m³',
        result: 'review', explanation: 'A 7.3 m³ difference is flagged. Confirm document revisions, measurement basis and deductions before deciding whether this is an error.',
      },
      {
        field: 'Concrete grade', sourceAValue: 'C35/45', sourceBValue: 'C30/37',
        sourceARef: 'BOQ-204 · p. 6 · line 4.2', sourceBRef: 'STR-203 · p. 12 · general note 7',
        sourceAEvidence: 'Concrete class: C35/45', sourceBEvidence: 'Concrete class: C30/37',
        result: 'discrepancy', explanation: 'The stated classes differ. A project engineer must identify the governing specification and revision.',
      },
    ],
  },
  {
    id: 'quote-spec',
    name: 'Supplier quote vs specification',
    sourceA: 'Q-811 · supplier quotation',
    sourceB: 'SPEC-440 · revision D',
    sourceAType: 'Quotation · page 2',
    sourceBType: 'Technical specification · section 4',
    findings: [
      {
        field: 'Fastener size', sourceAValue: 'M12', sourceBValue: 'M12',
        sourceARef: 'Q-811 · p. 2 · line 8', sourceBRef: 'SPEC-440 · §4.1',
        sourceAEvidence: 'Hex bolt, M12 × 80 mm', sourceBEvidence: 'Hex bolt size: M12 × 80 mm',
        result: 'match', explanation: 'The extracted size agrees in this fictional sample.',
      },
      {
        field: 'Material grade', sourceAValue: 'A4-70', sourceBValue: 'A4-80 minimum',
        sourceARef: 'Q-811 · p. 2 · line 8', sourceBRef: 'SPEC-440 · §4.3',
        sourceAEvidence: 'Stainless grade A4-70', sourceBEvidence: 'Stainless steel fasteners: A4-80 minimum',
        result: 'discrepancy', explanation: 'The quoted grade is below the stated minimum. Procurement and engineering should confirm the applicable clause.',
      },
      {
        field: 'Delivery period', sourceAValue: '8 weeks', sourceBValue: '6 weeks maximum',
        sourceARef: 'Q-811 · p. 2 · delivery terms', sourceBRef: 'SPEC-440 · §7.2',
        sourceAEvidence: 'Estimated delivery: 8 weeks from order', sourceBEvidence: 'Required delivery: within 6 weeks',
        result: 'review', explanation: 'The delivery commitment differs from the requirement and may need a commercial exception.',
      },
    ],
  },
  {
    id: 'invoice-po',
    name: 'Invoice vs purchase order',
    sourceA: 'INV-88213 · supplier invoice',
    sourceB: 'PO-20418 · purchase order',
    sourceAType: 'Invoice · page 1',
    sourceBType: 'Purchase order · page 1',
    findings: [
      {
        field: 'Item description', sourceAValue: 'Galvanised steel bracket M12', sourceBValue: 'Galvanised steel bracket M12',
        sourceARef: 'INV-88213 · p. 1 · row 1', sourceBRef: 'PO-20418 · p. 1 · row 3',
        sourceAEvidence: 'Steel bracket, galvanised, M12', sourceBEvidence: 'Steel bracket, galvanised, M12',
        result: 'match', explanation: 'The item description agrees in this fictional sample.',
      },
      {
        field: 'Quantity', sourceAValue: '1,250', sourceBValue: '1,200',
        sourceARef: 'INV-88213 · p. 1 · row 1', sourceBRef: 'PO-20418 · p. 1 · row 3',
        sourceAEvidence: 'Quantity invoiced: 1,250 units', sourceBEvidence: 'Quantity ordered: 1,200 units',
        result: 'discrepancy', explanation: 'The invoiced quantity exceeds the order quantity. Verify receipts and approved changes before payment.',
      },
      {
        field: 'Payment terms', sourceAValue: '30 days', sourceBValue: '60 days',
        sourceARef: 'INV-88213 · p. 1 · footer', sourceBRef: 'PO-20418 · p. 1 · terms',
        sourceAEvidence: 'Payment due within 30 days', sourceBEvidence: 'Payment terms: 60 days',
        result: 'review', explanation: 'The terms differ and should be checked against the executed agreement and purchasing policy.',
      },
    ],
  },
]

const stages = ['Ingest', 'Extract', 'Compare', 'Review', 'Report']

export function ReconciliationDemo() {
  const [selectedId, setSelectedId] = useState(sampleSets[0].id)
  const selected = sampleSets.find((sample) => sample.id === selectedId) ?? sampleSets[0]
  const { step, running, done, run, reset } = useStepper(1 + selected.findings.length * 2 + 1, 320)
  const extracted = Math.max(0, Math.min(selected.findings.length, step))
  const compared = Math.max(0, Math.min(selected.findings.length, step - selected.findings.length))
  const activeStage = step < 0 ? -1 : done ? stages.length : step === 0 ? 0 : step <= selected.findings.length ? 1 : step <= selected.findings.length * 2 ? 2 : 3
  const issues = selected.findings.filter((finding) => finding.result !== 'match')
  const matched = selected.findings.length - issues.length

  function changeSample(id: string) {
    setSelectedId(id)
    reset()
  }

  return (
    <DemoFrame
      code="REC-01"
      title="Cross-document reconciliation workbench"
      stages={stages}
      activeStage={activeStage}
      running={running}
      done={done}
      onRun={run}
      onReset={reset}
      controls={
        <label className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="sr-only">Choose a fictional document set</span>
          <select
            value={selected.id}
            onChange={(event) => changeSample(event.target.value)}
            disabled={running}
            className="h-9 max-w-52 border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
          >
            {sampleSets.map((sample) => <option key={sample.id} value={sample.id}>{sample.name}</option>)}
          </select>
        </label>
      }
    >
      <div className="grid gap-px border-b border-border bg-border md:grid-cols-2">
        {[selected.sourceA, selected.sourceB].map((source, index) => (
          <div key={source} className="flex items-start gap-3 bg-background p-5">
            <FileText className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{index === 0 ? selected.sourceAType : selected.sourceBType}</p>
              <p className="text-sm font-medium">{source}</p>
              <p className="font-mono text-[10px] text-muted-foreground">Fictional sample document</p>
            </div>
          </div>
        ))}
      </div>

      <div
        className="overflow-x-auto p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        role="region"
        aria-label="Scrollable cross-document comparison table"
        aria-describedby="comparison-table-scroll-hint"
        aria-keyshortcuts="ArrowLeft ArrowRight"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
          event.preventDefault()
          event.currentTarget.scrollBy({ left: event.key === 'ArrowRight' ? 180 : -180 })
        }}
      >
        <p id="comparison-table-scroll-hint" className="sr-only">
          Use the left and right arrow keys or swipe horizontally to inspect every comparison column.
        </p>
        <table className="w-full min-w-[38rem] text-left text-sm">
          <caption className="sr-only">Sample extracted values, source comparisons and findings</caption>
          <thead>
            <tr className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              <th scope="col" className="pb-3 pr-4 font-normal">Field</th>
              <th scope="col" className="pb-3 pr-4 font-normal">{selected.sourceA}</th>
              <th scope="col" className="pb-3 pr-4 font-normal">{selected.sourceB}</th>
              <th scope="col" className="pb-3 font-normal">Assessment</th>
            </tr>
          </thead>
          <tbody>
            {selected.findings.map((finding, index) => {
              const hasExtracted = index < extracted
              const hasCompared = index < compared
              return (
                <tr key={finding.field} className="border-t border-border align-top">
                  <th scope="row" className="py-4 pr-4 font-medium">{finding.field}</th>
                  <td className="py-4 pr-4">
                    {hasExtracted ? <span className="flex flex-col gap-1"><span>{finding.sourceAValue}</span><span className="font-mono text-[10px] text-muted-foreground">{finding.sourceARef}</span></span> : <span className="text-muted-foreground/40">{'—'}</span>}
                  </td>
                  <td className="py-4 pr-4 text-muted-foreground">
                    {hasCompared ? <span className="flex flex-col gap-1"><span>{finding.sourceBValue}</span><span className="font-mono text-[10px] text-muted-foreground">{finding.sourceBRef}</span></span> : <span className="text-muted-foreground/40">{'—'}</span>}
                  </td>
                  <td className="py-4">
                    {hasCompared ? (
                      <div className="flex min-w-36 flex-col gap-2">
                        <span className={cn('flex items-center gap-2 text-xs font-medium', finding.result === 'match' ? 'text-success' : 'text-primary')}>
                          {finding.result === 'match' ? <Check className="size-4" aria-hidden="true" /> : <AlertTriangle className="size-4" aria-hidden="true" />}
                          {finding.result === 'match' ? 'Match' : finding.result === 'review' ? 'Needs review' : 'Discrepancy'}
                        </span>
                        <details className="text-xs leading-relaxed text-muted-foreground">
                          <summary className="cursor-pointer underline decoration-border underline-offset-4">Inspect source evidence</summary>
                          <dl className="mt-3 flex flex-col gap-3">
                            <div><dt className="font-medium text-foreground">{selected.sourceA}</dt><dd>{finding.sourceAEvidence}</dd></div>
                            <div><dt className="font-medium text-foreground">{selected.sourceB}</dt><dd>{finding.sourceBEvidence}</dd></div>
                          </dl>
                          <p className="mt-3">{finding.explanation}</p>
                        </details>
                      </div>
                    ) : <span className="text-muted-foreground/40">Pending</span>}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {done && (
        <section aria-labelledby="reconciliation-report-title" className="rise-in border-t border-border bg-background p-5 md:p-6">
          <p className="font-mono text-[11px] uppercase tracking-widest text-primary">Sample reconciliation report · generated in browser</p>
          <h4 id="reconciliation-report-title" className="mt-2 text-lg font-semibold">{issues.length} finding{issues.length === 1 ? '' : 's'} held for human review</h4>
          <ul className="mt-4 flex flex-col gap-3 text-sm leading-relaxed">
            {issues.map((finding) => (
              <li key={finding.field} className="flex gap-3">
                <AlertTriangle className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span><strong className="font-medium">{finding.field}:</strong> {finding.explanation}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{matched} of {selected.findings.length} sample comparisons match. No source files were uploaded; no decision or system update was made.</p>
        </section>
      )}
    </DemoFrame>
  )
}

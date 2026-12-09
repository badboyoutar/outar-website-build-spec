'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Check, CircleHelp } from 'lucide-react'
import { Container } from '@/components/site/primitives'

const fieldClass =
  'w-full border border-border bg-input/40 px-4 py-3 text-base text-foreground outline-none transition-colors focus:border-primary focus-visible:ring-2 focus-visible:ring-ring/40'

const readinessItems = [
  ['data', 'Representative data or documents are available'],
  ['quality', 'Source data is reasonably complete and legible'],
  ['workflow', 'The process and its common exceptions are understood'],
  ['ownership', 'A process owner can define acceptable outcomes'],
  ['systems', 'The systems involved have documented access paths'],
  ['governance', 'Security, retention and approval needs are known'],
  ['evaluation', 'Past examples can be reviewed to evaluate results'],
  ['review', 'A person can review uncertain or high-impact cases'],
] as const

type Answers = {
  industry: string
  process: string
  volume: string
  minutes: string
  people: string
  exceptions: string
  systems: string
  bottleneck: string
  hourlyCost: string
  currency: string
  standardised: string
  readiness: Record<string, string>
}

const initialAnswers: Answers = {
  industry: '', process: '', volume: '', minutes: '', people: '', exceptions: '',
  systems: '', bottleneck: '', hourlyCost: '', currency: '', standardised: '', readiness: {},
}

function assess(answers: Answers) {
  const volume = Number(answers.volume) || 0
  const minutes = Number(answers.minutes) || 0
  const people = Number(answers.people) || 0
  const exceptions = Number(answers.exceptions) || 0
  const knownCost = Number(answers.hourlyCost) || 0
  const currency = answers.currency.trim().toUpperCase()
  const monthlyHours = (volume * minutes) / 60
  const annualHours = monthlyHours * 12
  const annualLabourCost = knownCost > 0 && /^[A-Z]{3}$/.test(currency) ? annualHours * knownCost : null
  const score = Number(answers.standardised === 'yes') + Number(volume >= 100) + Number(exceptions <= 30) + Number(answers.systems.length > 0)
  const suitability = score >= 3 ? 'Promising for a scoped assessment' : score >= 2 ? 'Potentially suitable with process discovery' : 'Needs process clarification first'
  const reviewLevel = exceptions > 25 || answers.standardised === 'no'
    ? 'Keep human review central; automate preparation and evidence gathering before considering controlled execution.'
    : 'Use human approval for exceptions and consequential actions; begin with recommendations that can be checked against source evidence.'
  const nextStep = answers.standardised === 'no' || exceptions > 30
    ? 'Map the process variants, exception owners and source-of-truth documents before choosing an automation boundary.'
    : 'Review a labelled sample of completed cases, agree comparison rules and define acceptance criteria with the process owner.'
  const present = Object.values(answers.readiness).filter((value) => value === 'yes').length
  const partial = Object.values(answers.readiness).filter((value) => value === 'partial').length
  const readinessScore = present + partial * 0.5
  const readiness = readinessScore >= 6 ? 'Good foundations to begin technical discovery' : readinessScore >= 3 ? 'Some foundations are in place; close the gaps below before a pilot' : 'Prepare the process and data foundations before selecting an AI approach'
  const gaps = readinessItems.filter(([key]) => answers.readiness[key] !== 'yes').map(([, label]) => label)

  return { volume, minutes, people, exceptions, monthlyHours, annualHours, annualLabourCost, currency, suitability, reviewLevel, readiness, nextStep, gaps }
}

export function OpportunityAssessment() {
  const [answers, setAnswers] = useState<Answers>(initialAnswers)
  const [report, setReport] = useState<ReturnType<typeof assess> | null>(null)
  const [error, setError] = useState('')
  const update = (key: keyof Omit<Answers, 'readiness'>, value: string) => {
    setAnswers((current) => ({ ...current, [key]: value }))
    setReport(null)
  }

  function generate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const required = ['industry', 'process', 'volume', 'minutes', 'people', 'exceptions', 'systems', 'bottleneck']
    if (required.some((key) => !String(form.get(key) ?? '').trim())) {
      setError('Complete the required fields to generate your assessment.')
      setReport(null)
      return
    }
    setError('')
    setReport(assess(answers))
    window.requestAnimationFrame(() => document.getElementById('assessment-report')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  return (
    <>
      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="opportunity-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">Operational opportunity</p>
            <h2 id="opportunity-heading" className="text-balance text-3xl font-semibold uppercase tracking-tight md:text-4xl">Map the work before automating it.</h2>
            <p className="leading-relaxed text-muted-foreground">A private, in-browser assessment. Your answers stay in this page and are not sent or saved. The report is directional, not a forecast or certified audit.</p>
            <p className="flex gap-2 text-sm leading-relaxed text-muted-foreground"><CircleHelp className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />Use estimates where you can. Leave the optional labour cost blank if it is unknown.</p>
          </div>

          <form onSubmit={generate} className="flex flex-col gap-8 lg:col-span-8" aria-describedby={error ? 'assessment-error' : undefined}>
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium">Industry
                <select name="industry" required value={answers.industry} onChange={(event) => update('industry', event.target.value)} className={fieldClass}>
                  <option value="">Select an industry</option><option>Construction and engineering</option><option>Manufacturing and procurement</option><option>Finance and professional services</option><option>Logistics and supply chain</option><option>Other</option>
                </select>
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">Process to assess
                <input name="process" required maxLength={120} value={answers.process} onChange={(event) => update('process', event.target.value)} className={fieldClass} placeholder="e.g. Supplier quotation review" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">Tasks per month
                <input name="volume" type="number" min="1" max="10000000" required value={answers.volume} onChange={(event) => update('volume', event.target.value)} className={fieldClass} placeholder="Approximate volume" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">Average minutes per task
                <input name="minutes" type="number" min="1" max="100000" required value={answers.minutes} onChange={(event) => update('minutes', event.target.value)} className={fieldClass} placeholder="Include review time" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">People involved
                <input name="people" type="number" min="1" max="100000" required value={answers.people} onChange={(event) => update('people', event.target.value)} className={fieldClass} placeholder="Across the workflow" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">Tasks needing exception handling (%)
                <input name="exceptions" type="number" min="0" max="100" required value={answers.exceptions} onChange={(event) => update('exceptions', event.target.value)} className={fieldClass} placeholder="Estimate from recent work" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">Is the workflow documented and consistent?
                <select name="standardised" required value={answers.standardised} onChange={(event) => update('standardised', event.target.value)} className={fieldClass}><option value="">Select one</option><option value="yes">Mostly consistent</option><option value="some">Partly consistent</option><option value="no">Varies significantly</option></select>
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">Current systems and documents
                <input name="systems" required maxLength={240} value={answers.systems} onChange={(event) => update('systems', event.target.value)} className={fieldClass} placeholder="e.g. ERP, email, PDFs, spreadsheets" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium sm:col-span-2">Main bottleneck
                <textarea name="bottleneck" required maxLength={1000} rows={3} value={answers.bottleneck} onChange={(event) => update('bottleneck', event.target.value)} className={`${fieldClass} resize-y leading-relaxed`} placeholder="Where does work wait, get repeated, or require rechecking?" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">Optional: loaded labour cost per hour
                <input name="hourlyCost" type="number" min="0" max="1000000" step="0.01" value={answers.hourlyCost} onChange={(event) => update('hourlyCost', event.target.value)} className={fieldClass} placeholder="Leave blank if unknown" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">Currency code
                <input name="currency" maxLength={3} pattern="[A-Za-z]{3}" value={answers.currency} onChange={(event) => update('currency', event.target.value)} className={fieldClass} placeholder="e.g. GBP" aria-describedby="currency-note" />
                <span id="currency-note" className="text-xs font-normal text-muted-foreground">Enter a 3-letter code only when you provide a cost.</span>
              </label>
            </div>

            <fieldset className="flex flex-col gap-4 border-t border-border pt-6">
              <legend className="pb-4 text-lg font-semibold">Readiness check <span className="font-normal text-muted-foreground">(optional)</span></legend>
              <p className="-mt-3 text-sm leading-relaxed text-muted-foreground">For each statement, select the closest current state. This is a transparent checklist, not an industry benchmark.</p>
              {readinessItems.map(([key, label]) => (
                <label key={key} className="grid gap-3 border-b border-border pb-4 text-sm sm:grid-cols-[1fr_auto] sm:items-center">
                  <span>{label}</span>
                  <select aria-label={`${label}: readiness`} value={answers.readiness[key] ?? ''} onChange={(event) => { setAnswers((current) => ({ ...current, readiness: { ...current.readiness, [key]: event.target.value } })); setReport(null) }} className={`${fieldClass} sm:w-40`}>
                    <option value="">Not assessed</option><option value="yes">In place</option><option value="partial">Partly</option><option value="no">Not yet</option>
                  </select>
                </label>
              ))}
            </fieldset>

            {error && <p id="assessment-error" role="alert" className="border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm">{error}</p>}
            <button type="submit" className="inline-flex items-center justify-center gap-3 self-start bg-primary px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Generate my assessment <ArrowRight className="size-4" aria-hidden="true" /></button>
          </form>
        </Container>
      </section>

      {report && (
        <section id="assessment-report" tabIndex={-1} aria-labelledby="report-heading" className="scroll-mt-24 border-t border-primary/50 py-16 md:py-24">
          <Container className="flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">On-page assessment · not submitted</p>
              <h2 id="report-heading" className="text-balance text-3xl font-semibold uppercase tracking-tight md:text-4xl">Your operational opportunity report</h2>
              <p className="max-w-3xl leading-relaxed text-muted-foreground">{answers.process} · {answers.industry}. This report uses only the estimates entered above; it does not predict realised savings or guarantee automation outcomes.</p>
            </div>
            <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              <ReportMetric label="Current manual effort" value={`${Math.round(report.monthlyHours).toLocaleString()} hrs / month`} detail="Calculated from volume × minutes per task." />
              <ReportMetric label="Annualised effort" value={`${Math.round(report.annualHours).toLocaleString()} hrs / year`} detail={`A simple 12-month extrapolation; ${report.people} people are currently involved. Not a savings estimate.`} />
              <ReportMetric label="Process suitability" value={report.suitability} detail="First-pass heuristic: monthly volume, exception rate, process consistency and stated systems. Not an external benchmark." />
              <ReportMetric label="Estimated labour value" value={report.annualLabourCost === null ? 'Not calculated' : `${report.currency} ${Math.round(report.annualLabourCost).toLocaleString()}`} detail={report.annualLabourCost === null ? 'Add a local hourly cost and its 3-letter currency code to calculate an indicative baseline.' : 'Indicative baseline only, using the supplied hourly cost and currency. Not a recoverable savings estimate.'} />
            </div>
            <div className="grid gap-10 lg:grid-cols-2">
              <div className="flex flex-col gap-4 border-t border-border pt-5"><h3 className="text-xl font-semibold">Recommended system shape</h3><ul className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground"><li>Start with ingestion of the stated systems and document types, keeping access scoped to the workflow.</li><li>Use schema-constrained extraction with deterministic validation rules and evidence references.</li><li>Route low-confidence fields and process exceptions to a named human reviewer.</li><li>Integrate approved results into the existing system of record; avoid autonomous irreversible writes initially.</li></ul></div>
              <div className="flex flex-col gap-4 border-t border-border pt-5"><h3 className="text-xl font-semibold">Controls and readiness</h3><p className="text-sm leading-relaxed text-muted-foreground">{report.reviewLevel}</p><p className="font-medium">Readiness: {report.readiness}</p>{report.gaps.length > 0 ? <ul className="flex flex-col gap-2 text-sm text-muted-foreground">{report.gaps.slice(0, 4).map((gap) => <li key={gap} className="flex gap-2"><span aria-hidden="true" className="text-primary">•</span>{gap}</li>)}</ul> : <p className="text-sm text-muted-foreground">All eight readiness statements were marked in place. Validate each against real evidence during discovery.</p>}</div>
            </div>
            <div className="grid gap-10 border-t border-border pt-6 lg:grid-cols-2">
              <div className="flex flex-col gap-3">
                <h3 className="text-xl font-semibold">Stated bottleneck</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{answers.bottleneck}</p>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-xl font-semibold">Data and integration starting point</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">Systems named: {answers.systems}. Confirm access, representative samples, source-of-truth rules and security constraints during discovery.</p>
              </div>
            </div>
            <div className="flex flex-col gap-3 border-t border-border pt-6">
              <h3 className="text-xl font-semibold">Recommended next step</h3>
              <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">{report.nextStep}</p>
            </div>
            <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"><Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />Your answers are not stored or sent by this page. Use Print to save a copy locally.</p>
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 border border-border px-5 py-3 text-sm font-semibold uppercase tracking-wider transition-colors hover:border-primary hover:text-primary">Print / Save report</button>
                <Link href="/solutions" className="inline-flex shrink-0 items-center gap-2 bg-primary px-5 py-3 text-sm font-semibold uppercase tracking-wider text-primary-foreground hover:bg-primary/90">Explore all solutions <ArrowRight className="size-4" aria-hidden="true" /></Link>
              </div>
            </div>
          </Container>
        </section>
      )}
    </>
  )
}

function ReportMetric({ label, value, detail }: { label: string; value: string; detail: string }) {
  return <div className="flex min-h-36 flex-col gap-3 bg-background p-5"><p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{label}</p><p className="text-xl font-semibold text-primary">{value}</p><p className="mt-auto text-xs leading-relaxed text-muted-foreground">{detail}</p></div>
}

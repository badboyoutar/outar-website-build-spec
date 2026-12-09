import { Section, SectionHeading } from '@/components/site/primitives'

const stages = [
  ['01', 'Ingest', 'Receive BOQs, drawings, specifications, quotations, invoices, contracts, submittals, certificates, purchase orders and reports.'],
  ['02', 'Classify', 'Identify document type, version and project context before processing.'],
  ['03', 'Extract', 'Extract typed fields, line items and clauses with page and region references.'],
  ['04', 'Normalise', 'Resolve naming, units, currencies, dates and entities into a canonical schema.'],
  ['05', 'Compare', 'Match corresponding values and obligations across selected source documents.'],
  ['06', 'Validate', 'Apply deterministic business rules, arithmetic checks and specification constraints.'],
  ['07', 'Detect', 'Flag missing, conflicting, out-of-tolerance or unsupported information.'],
  ['08', 'Link evidence', 'Attach each finding to the exact source document and page reference.'],
  ['09', 'Handle uncertainty', 'Use task-specific thresholds; route ambiguous matches and low-confidence extraction for review.'],
  ['10', 'Review', 'Present exceptions and evidence for a person to approve, reject or amend.'],
  ['11', 'Generate', 'Produce a structured comparison, exception list or report for the agreed workflow.'],
  ['12', 'Audit', 'Record source versions, rules applied, findings, decisions and approved outputs.'],
] as const

const architecture = [
  ['DOCUMENT SOURCES', 'BOQ · drawings · specification · supplier quote'],
  ['EXTRACTION & NORMALISATION', 'Typed fields · units · entities · source references'],
  ['COMPARISON & VALIDATION', 'Matching · business rules · discrepancies · confidence'],
  ['REVIEW & CONTROLLED OUTPUT', 'Evidence review · approval · report · audit history'],
] as const

const examples = [
  'BOQ quantities compared with engineering drawing schedules.',
  'Supplier quotation line items checked against technical specifications.',
  'Invoice quantities, rates and terms compared with a purchase order.',
  'Contract requirements checked against submitted certificates and submittals.',
  'Material certificates assessed against the specified grade and standard.',
] as const

export function ReconciliationArchitecture() {
  return (
    <>
      <Section labelledBy="reconciliation-workflow">
        <SectionHeading
          id="reconciliation-workflow"
          eyebrow="Reconciliation workflow"
          title="From a document bundle to evidence-backed decisions."
          lead="The workflow is configurable to a defined process. Extraction, comparison and approval stay separate so each result can be inspected and tested."
        />
        <ol className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {stages.map(([number, title, detail]) => (
            <li key={number} className="flex flex-col gap-3 bg-background p-5 md:p-6">
              <span className="font-mono text-xs text-primary">{number}</span>
              <h3 className="font-semibold uppercase tracking-wide">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="reconciliation-architecture">
        <SectionHeading
          id="reconciliation-architecture"
          eyebrow="Reference architecture"
          title="A controlled path through the system."
          lead="A reference pattern, not a claim that a production platform is already deployed. Each stage can be evaluated and replaced independently."
        />
        <ol className="mt-12 flex flex-col border-y border-border">
          {architecture.map(([title, detail], index) => (
            <li key={title} className="grid gap-3 border-b border-border py-5 last:border-b-0 sm:grid-cols-[2fr_3fr_auto] sm:items-center">
              <h3 className="font-mono text-xs uppercase tracking-widest text-primary">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{detail}</p>
              {index < architecture.length - 1 && <span className="hidden font-mono text-sm text-muted-foreground sm:block" aria-hidden="true">↓</span>}
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="reconciliation-examples">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="reconciliation-examples"
              eyebrow="Example applications"
              title="Check the documents that govern the work."
              lead="The rules and tolerances come from the client’s process, contracts and engineering standards—not from a model guessing what should be true."
            />
          </div>
          <ul className="flex flex-col border-t border-border lg:col-span-6 lg:col-start-7">
            {examples.map((example) => (
              <li key={example} className="flex gap-4 border-b border-border py-4 text-sm leading-relaxed">
                <span className="mt-2 h-px w-4 shrink-0 bg-primary" aria-hidden="true" />{example}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section labelledBy="ocr-difference">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="ocr-difference" eyebrow="What reconciliation adds" title="OCR reads. Reconciliation checks relationships." />
          </div>
          <div className="flex flex-col gap-5 text-pretty leading-relaxed text-muted-foreground lg:col-span-6 lg:col-start-7">
            <p>Optical character recognition turns pixels into text. It does not establish whether a quantity in a BOQ matches a drawing, whether a supplier offer meets a specification, or whether an invoice agrees with its purchase order.</p>
            <p>Reconciliation combines extraction with entity matching, cross-source comparison, explicit validation rules, evidence links and uncertainty handling. The output is a reviewable finding—not an unsupported claim of perfect accuracy.</p>
            <p>Quality is measured against representative, labelled examples. Teams agree field-level and task-level acceptance criteria, evaluate exceptions and regressions, then keep consequential decisions behind human approval.</p>
          </div>
        </div>
      </Section>
    </>
  )
}

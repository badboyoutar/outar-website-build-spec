export type DemoKey = 'document' | 'procurement' | 'agentic'

export type Solution = {
  slug: string
  title: string
  short: string
  metaTitle: string
  metaDescription: string
  problem: { lead: string; points: string[] }
  intervention: string
  operation: { step: string; detail: string }[]
  integration: string[]
  reliability: string[]
  outcomes: string[]
  demo?: DemoKey
}

export const solutions: Solution[] = [
  {
    slug: 'reconciliation-intelligence',
    title: 'Reconciliation Intelligence',
    short: 'Compare operational documents and datasets, surface discrepancies with source evidence, and route uncertain findings for human review.',
    metaTitle: 'Reconciliation Intelligence for Business Documents',
    metaDescription:
      'Reconciliation intelligence compares BOQs, drawings, specifications, supplier quotations, invoices and purchase orders using traceable evidence, explicit rules and human review.',
    problem: {
      lead: 'High-value operational decisions depend on information spread across documents that were created for different purposes. Manual comparison is slow, inconsistent and difficult to audit.',
      points: [
        'Quantity, rate and term discrepancies discovered late in project or payment workflows.',
        'Supplier quotations checked line by line against technical requirements.',
        'Important exceptions recorded without a direct link to the source evidence.',
        'Uncertain extraction treated as fact instead of being routed for review.',
      ],
    },
    intervention:
      'A reconciliation system extracts typed values, normalises entities and units, compares selected sources, applies client-defined validation rules and presents discrepancies with source references and confidence context. It prepares decisions for people; it does not assume authority to approve or execute consequential actions.',
    operation: [
      { step: 'Select source set', detail: 'Choose the documents and system records that define the expected values and relationships.' },
      { step: 'Extract with evidence', detail: 'Capture fields and line items with page-level references and schema validation.' },
      { step: 'Normalise', detail: 'Map naming, units and entities into an agreed comparison model.' },
      { step: 'Compare and validate', detail: 'Run matching, deterministic rules and tolerance checks across sources.' },
      { step: 'Review exceptions', detail: 'Route uncertain, missing or conflicting information to an authorised person.' },
      { step: 'Record approved outcome', detail: 'Generate a structured report and preserve document versions, findings and review decisions.' },
    ],
    integration: [
      'Representative BOQs, drawings, specifications, quotations, invoices, orders or certificates.',
      'Client-approved rules, tolerances, reference data and source-of-truth priorities.',
      'A named process owner and reviewer for uncertain or consequential findings.',
      'Document storage and target reporting or system-of-record integration requirements.',
    ],
    reliability: [
      'Field and match quality measured on representative labelled examples, including difficult cases.',
      'Every material finding linked to a document version and source location.',
      'Explicit confidence thresholds and a review queue for ambiguity or missing evidence.',
      'Deterministic validations and regression tests for rules, schemas and format changes.',
      'No claim of perfect accuracy; quality gates and human approval are agreed before deployment.',
    ],
    outcomes: [
      'Time required to assemble and compare source documents.',
      'Discrepancy detection and reviewer confirmation rates against labelled cases.',
      'Exception age, rework and time-to-resolution.',
      'Traceability of decisions and completeness of supporting evidence.',
    ],
    demo: 'document',
  },
  {
    slug: 'agentic-ai-development',
    title: 'Agentic AI Development',
    short: 'Systems that reason, plan, use tools and execute defined business objectives within controlled boundaries.',
    metaTitle: 'Agentic AI Development',
    metaDescription:
      'Agentic AI development for enterprises: goal-directed AI systems that plan, call tools, verify their own work and operate within defined permissions and human oversight.',
    problem: {
      lead: 'Most AI deployments stop at answering questions. The work itself — gathering information, updating systems, chasing exceptions — still falls to people.',
      points: [
        'Knowledge workers spend their time moving information between systems rather than making decisions.',
        'Chat-based assistants produce suggestions but cannot complete multi-step tasks.',
        'Off-the-shelf agents lack the permissions, context and controls required in a business environment.',
      ],
    },
    intervention:
      'We engineer goal-directed agents scoped to a specific business objective. Each agent is given a defined set of tools, explicit permissions, a planning strategy and verification steps, so it can complete work end-to-end and escalate when it should not proceed.',
    operation: [
      { step: 'Receive objective', detail: 'A task arrives from a user, a schedule or an upstream system with its context attached.' },
      { step: 'Plan', detail: 'The agent decomposes the objective into ordered steps against its available tools.' },
      { step: 'Execute tools', detail: 'Steps call approved APIs, databases and documents through scoped, logged connectors.' },
      { step: 'Verify', detail: 'Outputs are checked against rules, source data and expected formats before acceptance.' },
      { step: 'Report or escalate', detail: 'The agent produces a completion report with evidence, or routes exceptions to a person.' },
    ],
    integration: [
      'API access or service accounts for each system the agent must read from or write to.',
      'A clear permission model defining which actions require human approval.',
      'Representative historical tasks for evaluation and test-case design.',
      'An owner on the client side for objectives, acceptance criteria and exceptions.',
    ],
    reliability: [
      'Task-level evaluation suites built from real examples before deployment.',
      'Every tool call, input and output logged for audit and replay.',
      'Hard limits on spend, iterations and write actions.',
      'Human-in-the-loop checkpoints for irreversible or high-value actions.',
    ],
    outcomes: [
      'Reduction in time spent on multi-step operational tasks.',
      'Higher throughput for the same team size.',
      'Consistent execution against documented procedures.',
      'Complete audit trail of automated work.',
    ],
    demo: 'agentic',
  },
  {
    slug: 'document-intelligence',
    title: 'Document Intelligence',
    short: 'Extraction, validation and discrepancy detection across invoices, contracts, specifications and technical documents.',
    metaTitle: 'Document Intelligence & AI Document Processing',
    metaDescription:
      'Document intelligence systems that extract, validate and cross-check data from invoices, contracts, specifications and technical documents, producing structured, auditable outputs.',
    problem: {
      lead: 'Critical business data still lives in PDFs, scans and email attachments. Teams re-key it by hand and discrepancies surface late, when they are expensive.',
      points: [
        'Manual data entry from invoices, delivery notes, certificates and contracts.',
        'Mismatches between documents — quantities, prices, terms — that go unnoticed.',
        'Inconsistent document formats across suppliers, clients and jurisdictions.',
      ],
    },
    intervention:
      'We build document pipelines that classify incoming files, extract structured fields with source references, validate them against business rules and reference data, and flag discrepancies for review before they enter downstream systems.',
    operation: [
      { step: 'Ingest', detail: 'Documents arrive via email, upload, shared storage or API and are classified by type.' },
      { step: 'Extract', detail: 'Fields, tables and clauses are extracted with page-level source references.' },
      { step: 'Validate', detail: 'Values are checked against schemas, totals, reference data and related documents.' },
      { step: 'Flag', detail: 'Discrepancies and low-confidence fields are routed to a reviewer with evidence.' },
      { step: 'Deliver', detail: 'Approved data is written to the ERP, database or report in a structured format.' },
    ],
    integration: [
      'Access to document sources: mailboxes, storage buckets, document management systems.',
      'Target schemas and destination systems for structured output.',
      'Business rules and reference data used for validation.',
      'A labelled sample of documents for evaluation.',
    ],
    reliability: [
      'Field-level accuracy measured against a held-out labelled set.',
      'Every extracted value linked to its source location in the document.',
      'Confidence thresholds that route uncertain fields to human review.',
      'Regression testing when document formats or models change.',
    ],
    outcomes: [
      'Reduced manual data entry and re-keying.',
      'Earlier detection of document discrepancies.',
      'Faster document turnaround times.',
      'Traceable, structured records for audit.',
    ],
    demo: 'document',
  },
  {
    slug: 'intelligent-workflow-automation',
    title: 'Intelligent Workflow Automation',
    short: 'AI-powered workflows that process information, coordinate tasks and reduce repetitive human intervention.',
    metaTitle: 'Intelligent Workflow Automation',
    metaDescription:
      'Intelligent workflow automation and business process automation: AI-assisted workflows that triage, route, enrich and complete operational tasks across your existing systems.',
    problem: {
      lead: 'Traditional automation breaks on anything unstructured. The moment an email, request or exception needs judgement, the process falls back to a person.',
      points: [
        'Repetitive triage of requests, tickets and enquiries.',
        'Rule-based automations that fail on variation and edge cases.',
        'Work coordinated across email, spreadsheets and disconnected tools.',
      ],
    },
    intervention:
      'We combine deterministic workflow orchestration with AI steps where judgement is needed — classification, summarisation, enrichment and drafting — so that processes run reliably and only true exceptions reach people.',
    operation: [
      { step: 'Trigger', detail: 'An event — a new email, form, record or schedule — starts a durable workflow.' },
      { step: 'Understand', detail: 'AI steps classify, extract and enrich the incoming information.' },
      { step: 'Route', detail: 'Deterministic rules decide the path, owner and priority.' },
      { step: 'Act', detail: 'The workflow updates systems, drafts responses and coordinates tasks.' },
      { step: 'Close', detail: 'Completion is confirmed, logged and reported; exceptions are escalated.' },
    ],
    integration: [
      'Event sources: mailboxes, forms, CRM, ERP or ticketing systems.',
      'Documented current process, including exceptions and approvals.',
      'Write access to the systems the workflow will update.',
    ],
    reliability: [
      'Durable execution with retries, so workflows survive failures.',
      'AI steps isolated and evaluated independently from routing logic.',
      'Dashboards showing volume, completion and exception rates.',
    ],
    outcomes: [
      'Lower manual handling time per request.',
      'Faster response and resolution times.',
      'Fewer dropped or delayed tasks.',
      'Visibility into process performance.',
    ],
  },
  {
    slug: 'procurement-intelligence',
    title: 'Procurement Intelligence',
    short: 'Quotation analysis against specifications, historical pricing and procurement policy.',
    metaTitle: 'Procurement Intelligence & AI Quotation Analysis',
    metaDescription:
      'Procurement intelligence systems that compare supplier quotations against specifications, historical prices and procurement requirements to support faster, evidence-based sourcing decisions.',
    problem: {
      lead: 'Comparing supplier quotations is slow, manual and inconsistent. Specification gaps and price anomalies are easy to miss under time pressure.',
      points: [
        'Quotations arrive in different formats, units and currencies.',
        'Specification compliance is checked by eye, line by line.',
        'Historical pricing is scattered across spreadsheets and past orders.',
      ],
    },
    intervention:
      'We build systems that normalise supplier quotations, check each line against the specification, benchmark prices against historical data and policy thresholds, and produce a comparison with the evidence a buyer needs to decide.',
    operation: [
      { step: 'Collect', detail: 'Quotations are ingested from email, portals or uploads.' },
      { step: 'Normalise', detail: 'Items, units, currencies and terms are mapped to a common structure.' },
      { step: 'Check compliance', detail: 'Each line is matched against the specification and requirements.' },
      { step: 'Benchmark', detail: 'Prices are compared with historical purchases and market references.' },
      { step: 'Recommend', detail: 'A ranked comparison with flagged risks is presented for buyer decision.' },
    ],
    integration: [
      'Access to RFQ documents, specifications and supplier quotations.',
      'Historical purchase order and pricing data.',
      'Procurement policy rules, approval thresholds and preferred suppliers.',
    ],
    reliability: [
      'Line-item matching accuracy evaluated against past tenders.',
      'Every flag traceable to the specification clause or price record behind it.',
      'Final decisions remain with the buyer — the system supports, not replaces, judgement.',
    ],
    outcomes: [
      'Shorter quotation evaluation cycles.',
      'Earlier identification of non-compliant offers.',
      'More consistent, documented sourcing decisions.',
    ],
    demo: 'procurement',
  },
  {
    slug: 'enterprise-ai-integration',
    title: 'Enterprise AI Integration',
    short: 'Integrating intelligent systems into existing enterprise applications, databases and operational environments.',
    metaTitle: 'Enterprise AI Integration & AI Systems Integration',
    metaDescription:
      'Enterprise AI integration and AI systems integration: connecting AI capabilities to your ERP, CRM, databases and internal tools securely, with governance and observability.',
    problem: {
      lead: 'AI only creates value when it is connected to the systems where work happens. Isolated pilots rarely survive contact with real infrastructure, security and data.',
      points: [
        'AI pilots that cannot access production data or systems.',
        'Security, identity and data-residency requirements left unresolved.',
        'No observability once a model is in use.',
      ],
    },
    intervention:
      'We design the integration layer between AI capabilities and your environment: secure connectors, retrieval over internal knowledge, identity-aware access, and the monitoring needed to operate AI as production infrastructure.',
    operation: [
      { step: 'Assess', detail: 'Map systems, data sources, access controls and constraints.' },
      { step: 'Connect', detail: 'Build scoped connectors and retrieval over approved data.' },
      { step: 'Govern', detail: 'Apply identity, permissions, logging and data-handling policies.' },
      { step: 'Observe', detail: 'Instrument usage, latency, cost and quality in production.' },
    ],
    integration: [
      'Architecture documentation for relevant systems.',
      'Security and compliance requirements.',
      'Technical contacts for each integrated system.',
    ],
    reliability: [
      'Least-privilege access for every connector.',
      'Production monitoring of quality, latency and cost.',
      'Model-agnostic architecture to avoid lock-in.',
    ],
    outcomes: [
      'AI capabilities available inside existing tools and workflows.',
      'Controlled, auditable access to business data.',
      'A reusable foundation for future AI systems.',
    ],
  },
  {
    slug: 'multi-agent-systems',
    title: 'Multi-Agent Systems',
    short: 'Coordinated agents with specialised roles for complex processes that exceed a single agent’s scope.',
    metaTitle: 'Multi-Agent Systems Engineering',
    metaDescription:
      'Multi-agent systems engineering: coordinated, specialised AI agents with defined roles, handoffs and supervision for complex business processes.',
    problem: {
      lead: 'Some processes are too broad for a single agent: they span departments, data sources and decision types, and require checks between stages.',
      points: [
        'Processes that combine research, analysis, drafting and review.',
        'Single agents that degrade as their scope and tool count grow.',
        'A need for independent verification between stages.',
      ],
    },
    intervention:
      'We design systems of specialised agents — each with a narrow role, its own tools and evaluation — coordinated by an orchestrator with explicit handoffs, shared state and supervisory checks.',
    operation: [
      { step: 'Orchestrate', detail: 'An orchestrator decomposes the process and assigns work to specialist agents.' },
      { step: 'Specialise', detail: 'Each agent performs a narrow task with its own tools and constraints.' },
      { step: 'Review', detail: 'Reviewer agents and rules check outputs before handoff.' },
      { step: 'Consolidate', detail: 'Results are merged into a verified final output with full lineage.' },
    ],
    integration: [
      'A well-understood process with defined stages and outputs.',
      'Access to the data and tools each stage requires.',
      'Acceptance criteria for intermediate and final outputs.',
    ],
    reliability: [
      'Per-agent and end-to-end evaluation suites.',
      'Traceable handoffs and shared state for every run.',
      'Supervisory limits and human approval points.',
    ],
    outcomes: [
      'Automation of processes previously considered too complex.',
      'Independent verification built into the process.',
      'Modular systems that can be extended stage by stage.',
    ],
    demo: 'agentic',
  },
]

export function getSolution(slug: string) {
  return solutions.find((s) => s.slug === slug)
}

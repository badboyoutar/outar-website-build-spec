export const capabilities = [
  {
    n: '01',
    title: 'Reconciliation Intelligence',
    body: 'Compare operational documents and datasets, find discrepancies and connect every finding to source evidence.',
    href: '/solutions/reconciliation-intelligence',
  },
  {
    n: '02',
    title: 'Document Intelligence',
    body: 'Extract, validate and structure information across invoices, contracts, specifications and technical documents.',
    href: '/solutions/document-intelligence',
  },
  {
    n: '03',
    title: 'Procurement Intelligence',
    body: 'Review supplier quotations against technical requirements, policy and available historical purchase data.',
    href: '/solutions/procurement-intelligence',
  },
  {
    n: '04',
    title: 'Intelligent Workflow Automation',
    body: 'Coordinate AI-assisted information processing with deterministic routing, approvals and exception handling.',
    href: '/solutions/intelligent-workflow-automation',
  },
  {
    n: '05',
    title: 'Agentic AI Development',
    body: 'Build bounded agents with task-specific tools, permissions, verification and human approval controls.',
    href: '/solutions/agentic-ai-development',
  },
  {
    n: '06',
    title: 'Enterprise AI Integration',
    body: 'Connect intelligent systems to existing applications and operational environments with governance and observability.',
    href: '/solutions/enterprise-ai-integration',
  },
  {
    n: '07',
    title: 'Multi-Agent Systems',
    body: 'Coordinate specialised, evaluated agents where bounded roles and reviewed handoffs suit the process.',
    href: '/solutions/multi-agent-systems',
  },
] as const

export const problems = [
  { title: 'Manual document processing', body: 'Invoices, contracts and certificates re-keyed by hand.' },
  { title: 'Repetitive operational workflows', body: 'Skilled people spending hours on routine coordination.' },
  { title: 'Fragmented business information', body: 'Data spread across email, spreadsheets and legacy systems.' },
  { title: 'Procurement inefficiencies', body: 'Quotations compared line by line under time pressure.' },
  { title: 'Slow decision-making', body: 'Decisions waiting on information that takes days to assemble.' },
  { title: 'Poor operational visibility', body: 'No reliable view of what is happening, or why.' },
] as const

export const industries = [
  {
    slug: 'construction-engineering',
    title: 'Construction & Engineering',
    summary: 'Specifications, drawings, RFIs, submittals and site reports generate volumes of documents that must be checked against each other.',
    problems: [
      'Cross-checking submittals and material certificates against specifications.',
      'Extracting obligations and risks from contracts and change orders.',
      'Consolidating site reports and progress data into decision-ready summaries.',
    ],
    systems: ['Document Intelligence', 'Agentic AI Development'],
  },
  {
    slug: 'manufacturing-procurement',
    title: 'Manufacturing & Procurement',
    summary: 'Sourcing, quality and production processes depend on accurate comparison of quotations, specifications and supplier data.',
    problems: [
      'Comparing supplier quotations against technical specifications.',
      'Benchmarking prices against historical purchase data.',
      'Processing quality documentation and non-conformance reports.',
    ],
    systems: ['Procurement Intelligence', 'Document Intelligence'],
  },
  {
    slug: 'finance-professional-services',
    title: 'Finance & Professional Services',
    summary: 'High-value knowledge work built on documents, research and structured review — where accuracy and auditability are non-negotiable.',
    problems: [
      'Extracting and reconciling data from financial documents.',
      'Preparing first-draft analysis and reports from multiple sources.',
      'Client onboarding and due-diligence document review.',
    ],
    systems: ['Document Intelligence', 'Multi-Agent Systems'],
  },
  {
    slug: 'logistics-supply-chain',
    title: 'Logistics & Supply Chain',
    summary: 'Shipments, exceptions and paperwork move faster than teams can track them across carriers, customers and systems.',
    problems: [
      'Processing bills of lading, customs documents and delivery notes.',
      'Triaging shipment exceptions and coordinating responses.',
      'Unifying status information from multiple carriers and systems.',
    ],
    systems: ['Intelligent Workflow Automation', 'Enterprise AI Integration'],
  },
] as const

export const stages = [
  { name: 'Discover', body: 'Map the process, its data, its exceptions and its economics. Identify where an intelligent system creates measurable value — and where it does not.' },
  { name: 'Architect', body: 'Design the system: models, tools, data flows, permissions, human checkpoints and the evaluation criteria it must meet.' },
  { name: 'Engineer', body: 'Build the system against real data and real integrations, with logging and observability from the first commit.' },
  { name: 'Validate', body: 'Measure performance against an evaluation set built from historical cases. The system ships only when it meets agreed thresholds.' },
  { name: 'Deploy', body: 'Release into production in controlled stages, with monitoring, fallback paths and clear operational ownership.' },
  { name: 'Optimise', body: 'Track quality, cost and outcomes in production; refine prompts, tools and models as evidence accumulates.' },
] as const

export const principles = [
  { title: 'Reliability', body: 'Systems are engineered for consistent behaviour under real-world variation, not for demonstrations.' },
  { title: 'Evaluation', body: 'Every system is measured against task-specific test sets before and after deployment.' },
  { title: 'Evidence-based outputs', body: 'Outputs are linked to their sources so every result can be checked.' },
  { title: 'Human oversight', body: 'People approve high-impact actions and handle exceptions the system should not.' },
  { title: 'Security', body: 'Least-privilege access, data minimisation and full audit logging by default.' },
  { title: 'Integration', body: 'Systems live inside your existing tools and data, not in another silo.' },
  { title: 'Continuous improvement', body: 'Production telemetry drives measured, versioned improvements over time.' },
] as const

export const experiments = [
  {
    id: 'document',
    code: 'LAB-01',
    title: 'Document discrepancy detection',
    summary: 'Extracting fields from a supplier invoice and validating them against a purchase order to surface mismatches before approval.',
    status: 'Concept demonstration',
  },
  {
    id: 'procurement',
    code: 'LAB-02',
    title: 'Quotation comparison against specification',
    summary: 'Normalising three supplier quotations and checking each line against specification requirements and historical pricing.',
    status: 'Concept demonstration',
  },
  {
    id: 'agentic',
    code: 'LAB-03',
    title: 'Verified agentic execution',
    summary: 'An agent receiving an objective, planning, calling tools, checking its own results and producing a verified completion report.',
    status: 'Concept demonstration',
  },
] as const

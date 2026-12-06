import type { DemoKey } from '@/lib/solutions'
import { AgenticDemo } from './agentic-demo'
import { DocumentDemo } from './document-demo'
import { ProcurementDemo } from './procurement-demo'

export function DemoByKey({ demo }: { demo: DemoKey }) {
  if (demo === 'document') return <DocumentDemo />
  if (demo === 'procurement') return <ProcurementDemo />
  return <AgenticDemo />
}

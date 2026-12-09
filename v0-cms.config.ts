import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    resources: defineCollection({
      label: 'Technical Resources',
      schema: z.object({
        title: z.string().min(8).max(120),
        description: z.string().min(40).max(240),
        status: z.enum(['draft', 'published']).default('draft'),
        order: z.number().int().min(1).default(99),
        topic: z.enum(['Reconciliation', 'Evaluation', 'Automation', 'Governance', 'Systems Design', 'Procurement']),
        tags: fields.tags(),
      }),
    }),
  },
})

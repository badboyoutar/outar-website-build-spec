'use client'

import { Container, Eyebrow } from '@/components/site/primitives'

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="py-32">
      <Container className="flex flex-col items-start gap-6">
        <Eyebrow>System exception</Eyebrow>
        <h1 className="text-4xl font-semibold uppercase tracking-tight md:text-6xl">Something went wrong.</h1>
        <p className="max-w-prose leading-relaxed text-muted-foreground">
          An unexpected error occurred while loading this page. Please try again.
        </p>
        <button
          type="button"
          onClick={reset}
          className="bg-primary px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-primary-foreground hover:bg-primary/90"
        >
          Retry
        </button>
      </Container>
    </section>
  )
}

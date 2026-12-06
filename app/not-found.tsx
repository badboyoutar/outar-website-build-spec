import { ButtonLink } from '@/components/site/button-link'
import { Container, Eyebrow } from '@/components/site/primitives'

export default function NotFound() {
  return (
    <section className="py-32">
      <Container className="flex flex-col items-start gap-6">
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="text-5xl font-semibold uppercase tracking-tight md:text-7xl">Route not found.</h1>
        <p className="max-w-prose leading-relaxed text-muted-foreground">The page you requested does not exist or has moved.</p>
        <ButtonLink href="/">Return home</ButtonLink>
      </Container>
    </section>
  )
}

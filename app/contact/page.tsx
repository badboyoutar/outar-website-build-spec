import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { Container } from '@/components/site/primitives'
import { EnquiryForm } from '@/components/contact/enquiry-form'

const description =
  'Discuss an AI project with OUTAR. Tell us about the business process you want to automate and we will assess the opportunity for agentic AI or intelligent workflow automation.'

export const metadata: Metadata = {
  title: 'Contact OUTAR',
  description,
  alternates: { canonical: '/contact' },
  openGraph: { title: 'Contact OUTAR', description, url: '/contact' },
}

const next = [
  'This version of the form cannot deliver or retain an enquiry.',
  'After delivery is configured, a project enquiry can be reviewed against the process, data and economics.',
  'Any recommendation should follow discovery and a review of the available evidence.',
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Contact', href: '/contact' }]}
        eyebrow="Contact"
        title="Discuss an AI project."
        lead="Describe the process you want to improve. The more specific you are, the more useful our first response will be."
      />
      <section aria-label="Project enquiry" className="border-t border-rule py-16 md:py-24">
        <Container className="flex flex-col gap-10">
          <p role="status" className="border border-primary/50 bg-primary/10 px-4 py-3 text-sm leading-relaxed">
            Contact delivery is not configured. The form can validate details, but it cannot deliver or retain an enquiry. Do not submit sensitive information. Enabling delivery requires a server-side email or CRM adapter, verified sender/recipient settings, and an updated privacy and retention notice.
          </p>
          <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
          <aside className="flex flex-col gap-10 lg:col-span-4 lg:col-start-9">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">What happens next</h2>
              <ol className="mt-4 flex flex-col border-t border-border">
                {next.map((n, i) => (
                  <li key={n} className="flex gap-4 border-b border-border py-4 text-sm leading-relaxed">
                    <span className="font-mono text-primary">{i + 1}</span>
                    {n}
                  </li>
                ))}
              </ol>
            </div>
            <div id="privacy" className="flex flex-col gap-3 border border-border p-6 text-sm leading-relaxed text-muted-foreground">
              <h2 className="font-mono text-xs uppercase tracking-widest text-foreground">Privacy notice</h2>
              <p>
                This form is not connected to a delivery or storage service. Entries are returned to the current page after validation and are not retained by the application. Do not include confidential, sensitive, or third-party personal information.
              </p>
              <p>
                When a delivery channel is configured, this notice must be updated to identify the data controller, purpose, retention period and any processors before collecting enquiries.
              </p>
            </div>
          </aside>
          </div>
        </Container>
      </section>
    </>
  )
}

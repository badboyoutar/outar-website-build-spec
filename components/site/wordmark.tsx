import Link from 'next/link'

export function Wordmark() {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="OUTAR home">
      <span aria-hidden="true" className="relative grid size-6 place-items-center border border-foreground/80">
        <span className="size-2 bg-primary transition-transform duration-300 group-hover:translate-x-1" />
      </span>
      <span className="text-lg font-semibold tracking-[0.32em]">OUTAR</span>
    </Link>
  )
}

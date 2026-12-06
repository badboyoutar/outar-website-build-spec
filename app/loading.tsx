export default function Loading() {
  return (
    <div role="status" className="flex min-h-[50vh] items-center justify-center">
      <span className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
        <span aria-hidden="true" className="size-1.5 animate-pulse bg-primary" />
        Loading
      </span>
    </div>
  )
}

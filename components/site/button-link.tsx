import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type Props = {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md'
  className?: string
  arrow?: boolean
}

export const buttonStyles = (variant: Props['variant'] = 'primary', size: Props['size'] = 'md') =>
  cn(
    'group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-60',
    size === 'sm' ? 'h-9 px-4 text-sm' : 'h-12 px-6 text-sm md:text-base',
    variant === 'primary' && 'bg-primary text-primary-foreground hover:bg-primary/90',
    variant === 'outline' && 'border border-foreground/30 text-foreground hover:border-foreground hover:bg-secondary',
    variant === 'ghost' && 'px-0 text-foreground underline-offset-4 hover:underline',
  )

export function ButtonLink({ href, children, variant = 'primary', size = 'md', className, arrow = true }: Props) {
  return (
    <Link href={href} className={cn(buttonStyles(variant, size), className)}>
      {children}
      {arrow && (
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      )}
    </Link>
  )
}

import { type ButtonHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-gradient-to-br from-purple-500 to-indigo-500 text-white shadow-soft hover:shadow-[0_18px_45px_rgba(168,85,247,.25)] hover:-translate-y-0.5 active:translate-y-0 active:brightness-95',
  secondary:
    'bg-card/80 text-fg border border-border hover:bg-muted/40 hover:-translate-y-0.5 active:translate-y-0',
  ghost:
    'bg-transparent text-fg hover:bg-muted/35 hover:-translate-y-0.5 active:translate-y-0',
}

const sizeClasses: Record<Size, string> = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-5 text-base',
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
}) {
  return (
    <button
      className={cn(
        'cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/80 disabled:opacity-50 disabled:pointer-events-none',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  )
}


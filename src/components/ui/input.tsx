import { cn } from '@/utilities/ui'
import * as React from 'react'

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({
  className,
  type,
  ...props
}) => {
  return (
    <input
      data-slot="input"
      className={cn(
        'border-input text-foreground  placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground flex w-full min-w-0 rounded-none border bg-card px-4 text-base shadow-none transition-[border-color,box-shadow] duration-200 hover:border-foreground/60 focus-visible:border-foreground focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ring)] aria-invalid:border-destructive aria-invalid:shadow-[0_0_0_1px_var(--destructive)] disabled:cursor-not-allowed disabled:opacity-50 h-12 py-2 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium',
        className,
      )}
      type={type}
      {...props}
    />
  )
}

export { Input }

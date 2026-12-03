import { cn } from '@/utilities/ui'
import * as React from 'react'

const Textarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = ({
  className,
  ...props
}) => {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'border-input text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground flex w-full min-w-0 rounded-none border bg-card px-4 text-base shadow-none transition-[border-color,box-shadow] duration-200 hover:border-foreground/60 focus-visible:border-ring focus-visible:outline-none aria-invalid:border-destructive disabled:cursor-not-allowed disabled:opacity-50 field-sizing-content min-h-32 py-3 leading-relaxed',
        className,
      )}
      {...props}
    />
  )
}

export { Textarea }

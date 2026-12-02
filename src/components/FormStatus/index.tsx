'use client'

import React from 'react'
import Link from 'next/link'
import { AlertCircle } from '@/components/Icon'

export const RequiredMark: React.FC = () => (
  <>
    <span aria-hidden="true" className="text-destructive">
      *
    </span>
    <span className="sr-only">(required)</span>
  </>
)

export const FormError: React.FC<{ message: string; className?: string }> = ({
  message,
  className,
}) => (
  <p
    role="alert"
    className={`flex items-start gap-2 border-l-2 border-destructive bg-destructive/[0.06] px-3 py-2.5 text-sm text-destructive ${className ?? ''}`}
  >
    <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
    <span>{message}</span>
  </p>
)

export const FormSuccess: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => {
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    ref.current?.focus()
  }, [])

  return (
    <div
      ref={ref}
      role="status"
      aria-live="polite"
      tabIndex={-1}
      className={`border-l-2 border-primary py-1 pl-5 outline-none motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1 motion-safe:duration-500 ${className ?? ''}`}
    >
      {children}
    </div>
  )
}

export const HoneypotField: React.FC = () => {
  const id = React.useId()
  return (
    <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
      <label htmlFor={id}>Leave this field empty</label>
      <input id={id} name="website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  )
}

export const PrivacyNotice: React.FC<{ purpose: string; className?: string; id?: string }> = ({
  purpose,
  className,
  id,
}) => (
  <p id={id} className={`text-[0.8125rem] leading-relaxed text-muted-foreground ${className ?? ''}`}>
    {purpose} See our{' '}
    <Link href="/privacy" className="link-underline text-foreground">
      Privacy Policy
    </Link>
    .
  </p>
)

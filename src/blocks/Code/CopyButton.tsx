'use client'
import { Check, Copy } from '@/components/Icon'
import { useState } from 'react'

export function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 px-4 text-sm font-medium text-foreground transition-colors hover:bg-foreground/10"
    >
      {copied ? (
        <Check aria-hidden="true" className="size-4" />
      ) : (
        <Copy aria-hidden="true" className="size-4" />
      )}
      <span>{copied ? 'Copied' : 'Copy'}</span>
      <span className="sr-only"> code</span>
    </button>
  )
}

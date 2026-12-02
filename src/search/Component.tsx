'use client'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React, { useState, useEffect, useTransition } from 'react'
import { useDebounce } from '@/utilities/useDebounce'
import { useRouter, useSearchParams } from 'next/navigation'
import { Search as SearchIcon, X, Loader2 } from '@/components/Icon'

export const Search: React.FC = () => {
  const searchParams = useSearchParams()
  const [value, setValue] = useState(searchParams.get('q') || '')
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const debouncedValue = useDebounce(value)

  useEffect(() => {
    const url = `/search${debouncedValue ? `?q=${debouncedValue}` : ''}`
    startTransition(() => {
      router.push(url)
    })
  }, [debouncedValue, router])

  return (
    <form
      role="search"
      className="relative max-w-3xl"
      onSubmit={(e) => {
        e.preventDefault()
      }}
    >
      <Label htmlFor="search" className="sr-only">
        Search articles
      </Label>
      <div className="relative">
        <SearchIcon
          aria-hidden="true"
          className="absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          id="search"
          type="search"
          value={value}
          onChange={(event) => {
            setValue(event.target.value)
          }}
          placeholder="Search articles"
          autoComplete="off"
          className="h-14 pl-14 pr-14 text-lg"
        />
        {value && !isPending && (
          <button
            type="button"
            onClick={() => setValue('')}
            className="absolute right-1 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Clear search"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        )}
        {isPending && value && (
          <Loader2
            aria-hidden="true"
            className="absolute right-5 top-1/2 size-5 -translate-y-1/2 animate-spin text-muted-foreground"
          />
        )}
      </div>
      <button type="submit" className="sr-only">
        Search
      </button>
    </form>
  )
}

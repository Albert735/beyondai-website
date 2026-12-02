import React from 'react'

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((word) => word[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export const AuthorBio: React.FC<{
  authors: { id?: string | null; name?: string | null }[]
}> = ({ authors }) => {
  const validAuthors = authors.filter((a) => a.name)

  if (validAuthors.length === 0) return null

  return (
    <aside aria-label="About the author" className="mx-auto max-w-[68ch] border border-border p-6 md:p-8">
      <p className="eyebrow mb-5">Written by</p>
      <ul className="flex flex-col gap-4">
        {validAuthors.map((author, i) => (
          <li key={author.id ?? i} className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="tone-ink flex size-14 shrink-0 items-center justify-center bg-background font-heading text-lg font-semibold text-primary"
            >
              {getInitials(author.name!)}
            </span>
            <span className="min-w-0 break-words font-heading text-xl font-semibold text-foreground">
              {author.name}
            </span>
          </li>
        ))}
      </ul>
    </aside>
  )
}

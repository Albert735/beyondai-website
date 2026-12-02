import React from 'react'
import Link from 'next/link'
import { cn } from '@/utilities/ui'

export const CategoryFilter: React.FC<{
  categories: { title: string; slug: string }[]
  activeCategory?: string
}> = ({ categories, activeCategory = '' }) => (
  <nav aria-label="Filter articles by category" className="container">
    <ul className="scrollbar-hide -mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {[{ title: 'All', slug: '' }, ...categories].map((category) => {
        const isActive = category.slug === activeCategory

        return (
          <li key={category.slug} className="shrink-0">
            <Link
              href={category.slug ? `/posts?category=${category.slug}` : '/posts'}
              scroll={false}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'inline-flex h-11 items-center whitespace-nowrap border px-5 text-sm font-medium transition-colors duration-200',
                isActive
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border text-foreground hover:border-foreground',
              )}
            >
              {category.title}
            </Link>
          </li>
        )
      })}
    </ul>
  </nav>
)

'use client'

import React, { useState, useCallback } from 'react'
import { Loader2 } from '@/components/Icon'
import { Button } from '@/components/ui/button'
import { ArticleEntry } from '@/components/ArticleCard'
import type { ArticleCardPost } from '@/components/ArticleCard'

export const LoadMoreButton: React.FC<{
  initialPosts: ArticleCardPost[]
  totalDocs: number
  limit: number
  category?: string
  excludeId?: number
}> = ({ initialPosts, totalDocs, limit, category, excludeId }) => {
  const [posts, setPosts] = useState<ArticleCardPost[]>(initialPosts)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [failed, setFailed] = useState(false)
  const [hasMore, setHasMore] = useState(initialPosts.length < totalDocs)

  const loadMore = useCallback(async () => {
    setLoading(true)
    setFailed(false)
    const nextPage = page + 1

    try {
      const params = new URLSearchParams({
        page: String(nextPage),
        limit: String(limit),
        depth: '1',
        sort: '-publishedAt',
        'where[_status][equals]': 'published',
      })

      if (category) params.set('where[categories.slug][equals]', category)
      if (excludeId !== undefined) params.set('where[id][not_equals]', String(excludeId))

      const res = await fetch(`/api/posts?${params.toString()}`)
      if (!res.ok) throw new Error(`Failed to load posts: ${res.status}`)
      const data: { docs?: ArticleCardPost[]; hasNextPage?: boolean } = await res.json()

      const docs = data.docs ?? []

      if (docs.length > 0) {
        setPosts((prev) => [...prev, ...docs])
        setPage(nextPage)
        setHasMore(Boolean(data.hasNextPage))
      } else {
        setHasMore(false)
      }
    } catch {
      setFailed(true)
    } finally {
      setLoading(false)
    }
  }, [page, limit, category, excludeId])

  return (
    <div>
      <ul className="grid grid-cols-1 md:grid-cols-2">
        {posts.map((post, index) => (
          <li
            key={post.slug || index}
            className="min-w-0 border-b border-dashed border-border py-8 md:py-10 md:odd:border-r md:odd:pr-10 md:even:pl-10"
          >
            <ArticleEntry post={post} />
          </li>
        ))}
      </ul>

      <div className="mt-12 flex flex-col items-center gap-4 md:mt-16">
        <p className="dateline text-muted-foreground" aria-live="polite">
          Showing {posts.length} of {totalDocs} articles
        </p>
        {failed && (
          <p role="alert" className="text-sm text-muted-foreground">
            Could not load more articles. Please try again.
          </p>
        )}
        {hasMore && (
          <Button onClick={loadMore} disabled={loading} variant="outline" size="lg">
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                Loading
              </>
            ) : (
              'Load more articles'
            )}
          </Button>
        )}
      </div>
    </div>
  )
}

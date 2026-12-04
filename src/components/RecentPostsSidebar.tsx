'use client'

import { useEffect, useState } from 'react'
import { BlogPostSummary } from '@/lib/post-types'
import { getPostHref, isExternalPost } from '@/lib/post-utils'
import type paralinumStatsData from '@/data/github/paralinum-stats.json'

interface RecentPostsSidebarProps {
  posts: BlogPostSummary[]
  topPosts?: BlogPostSummary[]
  paralinumStats: typeof paralinumStatsData
}

export default function RecentPostsSidebar({ posts, topPosts = [], paralinumStats }: RecentPostsSidebarProps) {
  const [currentDateTime, setCurrentDateTime] = useState(
    new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Kolkata'
    })
  )

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentDateTime(
        new Date().toLocaleString('en-IN', {
          dateStyle: 'medium',
          timeStyle: 'short',
          timeZone: 'Asia/Kolkata'
        })
      )
    }, 60000)

    return () => clearInterval(intervalId)
  }, [])

  const pinnedPostIds = new Set(topPosts.map((post) => post.id))
  const recentPosts = posts.filter((post) => !pinnedPostIds.has(post.id) && post.category !== 'MEP Engineering')
  const renderPostItem = (post: Pick<BlogPostSummary, 'id' | 'title' | 'tags' | 'external_url'>) => (
    <div key={post.id}>
      <a
        href={getPostHref(post)}
        target={isExternalPost(post) ? '_blank' : undefined}
        rel={isExternalPost(post) ? 'noopener noreferrer' : undefined}
        className="block text-xs text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors mb-1"
      >
        {post.title}
      </a>
      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {post.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="px-1.5 py-0.5 text-[10px] rounded">
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <div className="w-full flex-shrink-0 flex flex-col h-full lg:p-4">
      {/* Pinned Post Section */}
      {topPosts.length > 0 && (
        <div>
          <div className="flex items-center justify-end mb-3">
            <h4 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Pinned Post</h4>
          </div>
          <div className="space-y-4">
            {topPosts.map((post) => renderPostItem(post))}
          </div>
        </div>
      )}

      <div className={`flex flex-col ${topPosts.length > 0 ? 'mt-6 pt-6 border-t border-zinc-200 dark:border-zinc-700' : ''}`}>
        <div className="flex items-center justify-end mb-4">
          <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Recent Posts</h3>
        </div>

        {/* Posts List */}
        <div className="space-y-4">
          {recentPosts.slice(0, 5).map((post) => renderPostItem(post))}
        </div>
      </div>

      {/* Bottom action */}
      <div className="pt-4 border-t border-zinc-200 dark:border-zinc-700">
        <div className="flex justify-end">
          <a
            href="/posts"
            className="inline-flex items-center gap-1 text-xs text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            View All Posts
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </a>
        </div>
      </div>

      {/* Footer - Email and Design credit */}
      <div className="border-t border-zinc-200 dark:border-zinc-700 mt-6 pt-4">
        <footer className="text-xs text-zinc-400 dark:text-zinc-500">
          <div className="flex justify-end items-start mb-3">
            <div className="text-right">
              <div className="mb-1">parasparkash@quantedx.com</div>
              <div>Design with nicotine and chai</div>
              <div className="mt-1">
                Words learned: {paralinumStats.languages.map((language) => `${language.name}: ${language.n}`).join(' · ')}
              </div>
              <div className="mt-1 text-xs">Updated at: IST {currentDateTime}</div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

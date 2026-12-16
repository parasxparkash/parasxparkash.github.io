'use client'

import { useState, useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import { BlogPostSummary } from '@/lib/post-types'
import type paralinumStats from '@/data/github/paralinum-stats.json'
import { contributionYears, ContributionYear, getContributions } from '@/data/github/contributions'
import RecentPostsSidebar from '@/components/RecentPostsSidebar'
import ThemeToggle from '@/components/ThemeToggle'
import RotatingText from '@/components/RotatingText'
import SocialLinks from '@/components/SocialLinks'
import GitHubContributionGraph from '@/components/GitHubContributionGraph'
import AnalyticsVisitors from '@/components/AnalyticsVisitors'
import ActivityList, { ActivityItem } from '@/components/ActivityList'
import IstClock from '@/components/IstClock'
import SaaSTab from '@/components/SaaSTab'
import Image from 'next/image'

const tabFallback = () => <div className="h-24" />

const ProjectsTab = dynamic(() => import('@/components/ProjectsTab'), { loading: tabFallback })
const ExperienceTab = dynamic(() => import('@/components/ExperienceTab'), { loading: tabFallback })
const EducationTab = dynamic(() => import('@/components/EducationTab'), { loading: tabFallback })
const BlogsTab = dynamic(() => import('@/components/BlogsTab'), { loading: tabFallback })
const MEPTab = dynamic(() => import('@/components/MEPTab'), { loading: tabFallback })
const HobbyTab = dynamic(() => import('@/components/HobbyTab'), { loading: tabFallback })
const BooksTab = dynamic(() => import('@/components/BooksTab'), { loading: tabFallback })

const tabs = [
  { id: 'saas', label: 'SaaS' },
  { id: 'projects', label: 'Quant Projects' },
  { id: 'hobby', label: 'Projects' },
  { id: 'books', label: 'Books' },
  { id: 'experience', label: 'Experience' },
  { id: 'mep', label: 'MEP' },
  { id: 'education', label: 'Education' },
  { id: 'blogs', label: 'Blogs' },
]

interface Commit {
  sha: string
  message: string
  date: string
  url: string
  author: string
  repo?: string
  private?: boolean
}

interface PullRequest {
  number: number
  title: string
  state: string
  date: string
  url: string
  author: string
  repo?: string
  private?: boolean
}

interface WorkflowRun {
  id: number
  name: string
  repo: string
  private?: boolean
  status: string
  conclusion: string | null
  date: string
  url: string
}

function workflowStatusLabel(run: Pick<WorkflowRun, 'status' | 'conclusion'>) {
  if (run.status === 'in_progress') return 'running'
  if (run.status === 'queued' || run.status === 'waiting' || run.status === 'pending' || run.status === 'requested') {
    return 'queued'
  }
  if (run.conclusion === 'success') return 'success'
  if (run.conclusion === 'failure') return 'failed'
  if (run.conclusion === 'cancelled') return 'cancelled'
  if (run.conclusion === 'skipped') return 'skipped'
  if (run.conclusion === 'timed_out') return 'timed out'
  return run.conclusion || run.status
}

function workflowDotClass(run: Pick<WorkflowRun, 'status' | 'conclusion'>) {
  if (run.status !== 'completed') return 'bg-amber-500'
  if (run.conclusion === 'success') return 'bg-green-500'
  if (run.conclusion === 'failure' || run.conclusion === 'timed_out') return 'bg-red-500'
  return 'bg-zinc-400'
}

interface HomePageProps {
  posts: BlogPostSummary[]
  commits: Commit[]
  pullRequests: PullRequest[]
  workflowRuns: WorkflowRun[]
  paralinumStats: typeof paralinumStats
}
const resourceLinks = [
  {
    label: 'Oak Shelf',
    href: 'https://oakshelf.parasparkash.workers.dev/',
    title: 'Oak Shelf',
    cta: 'Books'
  },
  {
    label: 'Maths Notes',
    href: 'https://eigenotes.vercel.app',
    title: 'Eigenotes',
    cta: 'Eigenotes'
  },
  {
    label: 'Self Quantization',
    href: 'https://stoicjournals.netlify.app/u/parasparkash',
    title: 'StoicJournal',
    cta: 'StoicJournal'
  },
  {
    label: 'CS/Architecture Notes',
    href: 'https://parasparkash.notion.site',
    title: 'CS/Architecture Notes',
    cta: 'Notion'
  },
  {
    label: 'Language',
    href: 'https://paralinum.parasparkash.workers.dev/#/',
    title: 'Paralinum',
    cta: 'Paralinum'
  }
] as const

const aboutMe =
  'Proficient in developing and implementing profitable High-Frequency Trading (HFT) and Medium-Frequency Trading (MFT) strategies, as well as portfolio construction, while incorporating ML/AI techniques for high accuracy. Proven ability to leverage advanced statistical methods, low-latency systems, and performance optimization for alpha generation and risk management.'

function getContributionLink(year: ContributionYear) {
  return `https://github.com/parasxparkash?tab=overview&from=${year}-01-01&to=${year}-12-31`
}

export default function HomePage({ posts, commits, pullRequests, workflowRuns, paralinumStats }: HomePageProps) {
  const [activeTab, setActiveTab] = useState('saas')
  const currentYear = new Date().getFullYear()
  const initialYear = contributionYears.includes(currentYear as ContributionYear)
    ? (currentYear as ContributionYear)
    : contributionYears[contributionYears.length - 1]
  const [selectedYear, setSelectedYear] = useState<ContributionYear>(initialYear)
  const topPosts = posts.filter((p) => p.category !== 'MEP Engineering').slice(0, 2)
  const commitItems: ActivityItem[] = commits.slice(0, 2).map((commit) => ({
    id: commit.sha,
    href: commit.url,
    title: commit.message,
    label: commit.repo || commit.sha,
    status: commit.private ? 'private' : undefined,
    date: commit.date,
  }))
  const pullRequestItems: ActivityItem[] = pullRequests.slice(0, 2).map((pr) => ({
    id: pr.repo ? `${pr.repo}#${pr.number}` : String(pr.number),
    href: pr.url,
    title: pr.title,
    label: pr.repo ? `${pr.repo}#${pr.number}` : `#${pr.number}`,
    status: pr.private ? 'private' : undefined,
    date: pr.date,
  }))
  const workflowItems: ActivityItem[] = workflowRuns.slice(0, 1).map((run) => ({
    id: String(run.id),
    href: run.url,
    title: run.name,
    label: run.repo,
    status: run.private ? `private · ${workflowStatusLabel(run)}` : workflowStatusLabel(run),
    dotClassName: workflowDotClass(run),
    date: run.date,
  }))
  const currentContributionCount = getContributions(selectedYear).total
  const leftSidebarRef = useRef<HTMLDivElement>(null)
  const centerAboveTabsRef = useRef<HTMLDivElement>(null)
  const tabNavRef = useRef<HTMLDivElement>(null)
  const tabStripRef = useRef<HTMLDivElement>(null)
  const contributionScrollRef = useRef<HTMLAnchorElement>(null)
  const projectsScrollRef = useRef<HTMLDivElement>(null)
  const [projectsScrollHeight, setProjectsScrollHeight] = useState<number | null>(null)
  const [canShiftLeft, setCanShiftLeft] = useState(false)
  const [canShiftRight, setCanShiftRight] = useState(false)
  const [isMinimal, setIsMinimal] = useState(false)
  const [updatedAt, setUpdatedAt] = useState('')

  useEffect(() => {
    setIsMinimal(localStorage.getItem('layout') === 'minimal')
  }, [])

  useEffect(() => {
    const formatUpdatedAt = () =>
      new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone: 'Asia/Kolkata',
      })

    setUpdatedAt(formatUpdatedAt())
    const intervalId = window.setInterval(() => setUpdatedAt(formatUpdatedAt()), 60000)
    return () => window.clearInterval(intervalId)
  }, [])

  const toggleMinimal = () => {
    setIsMinimal((current) => {
      const next = !current
      localStorage.setItem('layout', next ? 'minimal' : 'full')
      return next
    })
  }

  const updateTabShift = () => {
    const strip = tabStripRef.current
    if (!strip) return
    setCanShiftLeft(strip.scrollLeft > 1)
    setCanShiftRight(strip.scrollLeft + strip.clientWidth < strip.scrollWidth - 1)
  }

  const shiftTabs = (direction: -1 | 1) => {
    tabStripRef.current?.scrollBy({ left: direction * 160, behavior: 'smooth' })
  }

  const centerContribution = () => {
    const el = contributionScrollRef.current
    if (!el) return
    el.scrollLeft = Math.max(0, (el.scrollWidth - el.clientWidth) / 2)
  }

  useEffect(() => {
    const updateProjectsScrollHeight = () => {
      if (window.innerWidth < 1024 || isMinimal) {
        setProjectsScrollHeight(null)
        return
      }

      const sidebar = leftSidebarRef.current
      const aboveTabs = centerAboveTabsRef.current
      const tabNav = tabNavRef.current

      if (!sidebar || !aboveTabs || !tabNav) return

      const height = sidebar.offsetHeight - aboveTabs.offsetHeight - tabNav.offsetHeight
      setProjectsScrollHeight(Math.max(height, 120))
    }

    updateProjectsScrollHeight()

    const resizeObserver = new ResizeObserver(updateProjectsScrollHeight)
    ;[leftSidebarRef, centerAboveTabsRef, tabNavRef, tabStripRef].forEach((ref) => {
      if (ref.current) resizeObserver.observe(ref.current)
    })

    window.addEventListener('resize', updateProjectsScrollHeight)
    updateTabShift()
    window.addEventListener('resize', updateTabShift)
    centerContribution()
    window.addEventListener('resize', centerContribution)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', updateProjectsScrollHeight)
      window.removeEventListener('resize', updateTabShift)
      window.removeEventListener('resize', centerContribution)
    }
  }, [commits.length, pullRequests.length, workflowRuns.length, currentContributionCount, selectedYear, activeTab, isMinimal])

  const showTab = (tabName: string) => {
    setActiveTab(tabName)
    if (projectsScrollRef.current) {
      projectsScrollRef.current.scrollTop = 0
    }
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'saas':
        return <SaaSTab />
      case 'projects':
        return (
          <ProjectsTab
            scrollRef={projectsScrollRef}
            maxHeight={isMinimal ? null : projectsScrollHeight}
            minVisible={isMinimal ? 5 : undefined}
          />
        )
      case 'hobby':
        return <HobbyTab />
      case 'books':
        return <BooksTab />
      case 'experience':
        return <ExperienceTab />
      case 'education':
        return <EducationTab />
      case 'blogs':
        return <BlogsTab posts={posts} />
      case 'mep':
        return <MEPTab />
      default:
        return <SaaSTab />
    }
  }

  return (
    <main className={`text-zinc-900 dark:text-zinc-100 max-w-7xl mx-auto px-4 py-10 flex flex-col bg-white dark:bg-zinc-900 min-h-screen overflow-x-hidden ${isMinimal ? 'layout-minimal' : ''}`}>
      <div className="flex gap-12 flex-1 min-h-0 flex-col lg:flex-row lg:items-stretch overflow-x-hidden">
        {/* Left Sidebar */}
        <div
          ref={leftSidebarRef}
          className="w-72 lg:flex-shrink-0 lg:self-stretch mb-8 lg:mb-0 flex flex-col lg:h-full lg:p-4"
        >
          {/* Profile Image */}
          <div className="mb-2 flex justify-center">
            <Image
              src="/assets/profile-optimized.webp"
              alt="Profile"
              width={160}
              height={160}
              className="w-40 h-40 rounded-full object-cover border-2 border-zinc-200 dark:border-zinc-700"
              priority={false}
            />
          </div>

          {/* Single Column Layout: Image → Name → Social Icons → Location + Animation → Time → Headline → Description */}
          <div className="lg:hidden text-center mb-4">
            {/* Name */}
            <h1 className="text-xl font-medium tracking-tight mb-3">Paras Parkash</h1>

            {/* Social Icons */}
            <div className="mb-3 flex justify-center">
              <SocialLinks variant="mobile" />
            </div>

            {/* Location + Building/Testing/Merging Animation */}
            <div className="flex flex-col items-center gap-2 mb-2">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Banjara Hills, Hyderabad, India 
              </p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-blink"></div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 font-bold">
                  <RotatingText items={['building', 'testing', 'merging']} />
                </p>
              </div>
            </div>

            {/* Time */}
            <IstClock className="text-xs text-zinc-500 dark:text-zinc-400 font-normal mb-3" />

            {/* Headline Text */}
            <p className="text-xs text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto mb-3 text-justify">
              Developing Quantitative Models for Hedging using Derivatives leveraging Agentic AI for Risk Management and Market Screening
            </p>

            {/* Description Text */}
            <p className="text-xs text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto mb-2 text-justify">
              Proficient in developing and implementing profitable High-Frequency Trading (HFT) and Medium-Frequency Trading (MFT) strategies, as well as portfolio construction, while incorporating ML/AI techniques for high accuracy. Proven ability to leverage advanced statistical methods, low-latency systems, and performance optimization for alpha generation and risk management.
            </p>

            {/* About Me Link - Mobile */}
            <div className="flex mb-4">
              <a
                href="/about"
                className="group inline-flex items-center gap-1 text-xs text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                title="View full About Me page"
              >
                <span className="font-semibold">About Me</span>
                <svg 
                  className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>

            {/* Eigenotes and Stoic Journal Links - Mobile */}
            <div className="flex flex-col items-start gap-2 mb-4 w-full max-w-xs">
              {resourceLinks.map((link) => (
                <div key={link.label} className="flex items-center gap-2 text-xs">
                  <span className="text-zinc-600 dark:text-zinc-400">{link.label} →</span>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2 py-0.5 text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors font-medium"
                    title={link.title}
                  >
                    {link.cta}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* About Me Section - Desktop only */}
          <h3 className="text-sm font-medium mb-2 text-zinc-900 dark:text-zinc-100 hidden lg:block">About Me</h3>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-2 text-justify hidden lg:block">
            {aboutMe}
          </p>

          {/* About Me Link - Desktop */}
          <div className="hidden lg:flex mb-3">
            <a
              href="/about"
              className="group inline-flex items-center gap-1 text-xs text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              title="View full About Me page"
            >
              <span className="font-semibold">Read more</span>
              <svg 
                className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>

          {/* Eigenotes and Stoic Journal Links - Desktop */}
          <div className="hidden lg:flex flex-col items-start gap-2 mt-3 mb-1">
            {resourceLinks.map((link) => (
              <div key={link.label} className="flex items-center gap-2 text-xs">
                <span className="text-zinc-600 dark:text-zinc-400">{link.label} →</span>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2 py-0.5 text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors font-medium"
                  title={link.title}
                >
                  {link.cta}
                </a>
              </div>
            ))}
          </div>

          <div className="border-b border-zinc-200 dark:border-zinc-700 mb-4"></div>

        {/* Current Company Section */}
        <div className="mb-4">
          <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-1">
            <span className="font-medium text-zinc-900 dark:text-zinc-100">Co-Founded</span> @QuantEdX Research
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">2023 - Present</p>
        </div>

        <div className="border-b border-zinc-200 dark:border-zinc-700 mb-4 hidden md:block"></div>

        {/* Left column from the two-column layout upward. The center copy is only for the single column. */}
        {workflowItems.length > 0 && (
          <div className="mb-4 hidden md:block">
            <ActivityList title="Actions" items={workflowItems} dotClassName="bg-amber-500" />
          </div>
        )}

        {commitItems.length > 0 && (
          <div className="mb-4 hidden md:block">
            <ActivityList title="Recent Commits" items={commitItems} dotClassName="bg-green-500" />
          </div>
        )}

        {pullRequestItems.length > 0 && (
          <div className="mb-4 hidden md:block">
            <ActivityList title="Recent Pull Requests" items={pullRequestItems} dotClassName="bg-purple-500" />
          </div>
        )}

        <div className="border-b border-zinc-200 dark:border-zinc-700 mb-4"></div>

          {/* Current Project Section */}
          <div className="mb-1 mt-auto">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-1.5 py-0.5 text-[10px] font-medium rounded">
                building
              </span>
              <h4 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">QuantBuilt</h4>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-3 text-justify">Investment optimization platform for Indian users to build and optimize portfolios with quantitative strategies, portfolio analytics and risk management tools</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-1.5 py-0.5 text-[10px] rounded">Portfolio Management</span>
              <span className="px-1.5 py-0.5 text-[10px] rounded">Investment</span>
              <span className="px-1.5 py-0.5 text-[10px] rounded">Optimization</span>
              <span className="px-1.5 py-0.5 text-[10px] rounded">Indian Markets</span>
            </div>
          </div>

      </div>

        {/* Center Content Area */}
        <div className="flex-1 flex flex-col min-h-full min-w-0">
          <div ref={centerAboveTabsRef} className="flex-shrink-0">
          {/* Header Section - Responsive layout */}
          <div className="animate-fade-in flex-shrink-0">
            <section className="mb-6">
              {/* Mobile: Show only description above tabs, name/location/icons are in sidebar */}
              <div className="hidden md:block animate-fade-in animate-delay-200">
                <div className="flex items-baseline justify-between gap-4 mb-4">
                  <h1 className="text-2xl font-medium tracking-tight flex items-center gap-2">
                    Paras Parkash
                    <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 font-bold leading-none">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-blink"></span>
                      <span className="leading-none">
                        <RotatingText items={['merging', 'testing', 'building']} />
                      </span>
                    </span>
                  </h1>
                  <div className="flex items-center gap-4">
                    <SocialLinks />
                    <div className="flex items-center">
                      <button
                        type="button"
                        onClick={toggleMinimal}
                        className="p-1.5 rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                        aria-label={isMinimal ? 'Show sidebars' : 'Minimal layout'}
                        title={isMinimal ? 'Show sidebars' : 'Minimal layout'}
                      >
                        <span className="flex h-5 w-5 items-center justify-center text-lg font-medium leading-none">
                          {isMinimal ? '+' : '−'}
                        </span>
                      </button>
                      <ThemeToggle className="!p-1.5" />
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 mb-2">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Banjara Hills, Hyderabad, India
                  </p>
                  <IstClock className="text-xs text-zinc-500 dark:text-zinc-400 font-normal" />
                </div>
              </div>

              <div className="hidden lg:block animate-fade-in animate-delay-300">
                <p className="text-xs text-zinc-600 dark:text-zinc-400 max-w-xl mb-4 text-justify">
                  Developing Quantitative Models for Hedging using Derivatives leveraging Agentic AI for Risk Management and Market Screening
                </p>
              </div>
            </section>
          </div>

          {isMinimal && (
            <section className="mb-4">
              <h3 className="mb-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">About Me</h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 text-justify">{aboutMe}</p>
            </section>
          )}

          {/* GitHub Contributions */}
          <section className="mb-4 flex w-full flex-shrink-0 flex-col items-start">
            <h3 className="text-left text-sm font-medium">GitHub Contributions</h3>
            <span className="mt-1 text-left text-xs text-zinc-600 dark:text-zinc-400">
              {currentContributionCount} total in {selectedYear}
            </span>
            <div className="mt-2 flex flex-wrap justify-start gap-2">
              {contributionYears.map((year) => (
                <button
                  key={year}
                  onClick={() => setSelectedYear(year)}
                  className={`px-3 py-1 text-xs rounded ${
                    selectedYear === year
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-medium'
                      : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>
            <a
              ref={contributionScrollRef}
              href={getContributionLink(selectedYear)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex w-full justify-center overflow-x-auto"
            >
              <GitHubContributionGraph year={selectedYear} />
            </a>
          </section>

          <AnalyticsVisitors />
          </div>

          {/* Tabs Section */}
          <div className="tab-scroll-container flex-1">
           <div ref={tabNavRef} className="animate-fade-in animate-delay-200 sticky top-0 bg-white dark:bg-zinc-900 z-10">
             <div className="mb-1 flex w-full items-center gap-1">
               <button
                 type="button"
                 aria-label="Show earlier sections"
                 onClick={() => shiftTabs(-1)}
                 disabled={!canShiftLeft}
                 className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 disabled:pointer-events-none disabled:opacity-30 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
               >
                 <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                 </svg>
               </button>
               <div
                 ref={tabStripRef}
                 onScroll={updateTabShift}
                 className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto scrollbar-hide"
               >
               {tabs.map((tab) => (
                 <button
                   key={tab.id}
                   onClick={() => showTab(tab.id)}
                   type="button"
                  className={`tab-button inline-flex shrink-0 items-center justify-center rounded-md px-2.5 py-1.5 text-xs whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'text-zinc-900 dark:text-zinc-100 font-medium lg:bg-zinc-50 lg:dark:bg-zinc-800/30'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 lg:dark:hover:bg-zinc-800/20'
                  }`}
                 >
                   {tab.label}
                 </button>
               ))}
               </div>
               <button
                 type="button"
                 aria-label="Show later sections"
                 onClick={() => shiftTabs(1)}
                 disabled={!canShiftRight}
                 className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 disabled:pointer-events-none disabled:opacity-30 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
               >
                 <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                 </svg>
               </button>
              </div>
              {/* Demarcating Line - Just below tab items with small gap */}
              <div className="border-b border-zinc-200 dark:border-zinc-700 mb-4"></div>
            </div>

            {/* Tab Content - Left aligned with minimal padding */}
            <div key={activeTab} className="pl-2 pb-12">
              {renderTabContent()}
            </div>
          </div>

          <div className="md:hidden mt-8 space-y-6">
            {workflowItems.length > 0 && (
              <ActivityList title="Actions" items={workflowItems} dotClassName="bg-amber-500" />
            )}
            {commitItems.length > 0 && (
              <ActivityList title="Recent Commits" items={commitItems} dotClassName="bg-green-500" />
            )}
            {pullRequestItems.length > 0 && (
              <ActivityList title="Recent Pull Requests" items={pullRequestItems} dotClassName="bg-purple-500" />
            )}
          </div>

          {isMinimal && (
            <footer className="mt-6 border-t border-zinc-200 pt-4 text-right text-xs text-zinc-400 dark:border-zinc-700 dark:text-zinc-500">
              <div>parasparkash@quantedx.com</div>
              <div>Design with nicotine and chai</div>
              <div>
                Words learned: {paralinumStats.languages.map((language) => `${language.name}: ${language.n}`).join(' · ')}
              </div>
              <div>Updated at: IST {updatedAt}</div>
            </footer>
          )}
        </div>

        {/* Right Sidebar - Hidden on tablet (md), visible on desktop (lg+) */}
        <div className="hidden lg:flex lg:flex-col lg:self-stretch w-72 lg:flex-shrink-0">
          <RecentPostsSidebar posts={posts} topPosts={topPosts} paralinumStats={paralinumStats} />
        </div>
      </div>
    </main>
  )
}

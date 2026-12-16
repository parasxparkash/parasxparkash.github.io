import visitorsData from '@/data/analytics/visitors.json'

type VisitorDay = { date: string; users: number; sessions: number }
type VisitorWeek = { week: string; start: string; users: number; sessions: number; complete: boolean }
type VisitorSite = {
  name: string
  host: string
  propertyId: string
  yesterday: VisitorDay
  last7Days: { users: number; sessions: number }
  previous7Days: { users: number; sessions: number }
  daily: VisitorDay[]
  weekly: VisitorWeek[]
}

const visitors = visitorsData as { updatedAt: string | null; sites: VisitorSite[] }

function formatCount(value: number) {
  return value.toLocaleString('en-IN')
}

function formatDay(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  })
}

function changeLabel(current: number, previous: number) {
  if (previous === 0) return current === 0 ? '0%' : 'new'
  const percent = Math.round(((current - previous) / previous) * 100)
  return `${percent > 0 ? '+' : ''}${percent}%`
}

function Bars({
  values,
  labels,
}: {
  values: number[]
  labels: string[]
}) {
  const peak = Math.max(...values, 1)

  return (
    <div className="flex h-6 items-end gap-0.5" aria-hidden="true">
      {values.map((value, index) => (
        <div
          key={labels[index]}
          title={`${labels[index]}: ${formatCount(value)} visitors`}
          className="w-1.5 rounded-sm bg-zinc-400 dark:bg-zinc-500"
          style={{ height: `${Math.max(2, Math.round((value / peak) * 24))}px` }}
        />
      ))}
    </div>
  )
}

export default function AnalyticsVisitors() {
  if (visitors.sites.length === 0) return null

  const updated = visitors.updatedAt
    ? new Date(visitors.updatedAt).toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone: 'Asia/Kolkata',
      })
    : null

  return (
    <section className="mb-4 w-full">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-sm font-medium">Visitors</h3>
        {updated && (
          <span className="text-[10px] text-zinc-500 dark:text-zinc-400">Updated {updated} IST</span>
        )}
      </div>
      <ul className="mt-3 space-y-3">
        {visitors.sites.map((site) => {
          const weekly = site.weekly[site.weekly.length - 1]
          const priorWeek = site.weekly[site.weekly.length - 2]
          return (
            <li key={site.propertyId} className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <div className="min-w-0">
                <a
                  href={`https://${site.host}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-100"
                >
                  {site.name}
                </a>
                <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                  {formatCount(site.yesterday.users)} yesterday
                  <span className="mx-1.5">·</span>
                  {formatCount(site.last7Days.users)} last 7 days
                  <span className="ml-1">
                    {changeLabel(site.last7Days.users, site.previous7Days.users)}
                  </span>
                  {weekly && (
                    <>
                      <span className="mx-1.5">·</span>
                      {formatCount(weekly.users)} week of {formatDay(weekly.start)}
                      {priorWeek && (
                        <span className="ml-1">{changeLabel(weekly.users, priorWeek.users)}</span>
                      )}
                    </>
                  )}
                </p>
              </div>
              <div className="flex shrink-0 items-end gap-2">
                <Bars
                  values={site.daily.map((day) => day.users)}
                  labels={site.daily.map((day) => formatDay(day.date))}
                />
                <div className="border-l border-zinc-200 pl-2 dark:border-zinc-700">
                  <Bars
                    values={site.weekly.map((week) => week.users)}
                    labels={site.weekly.map((week) => `Week of ${formatDay(week.start)}`)}
                  />
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

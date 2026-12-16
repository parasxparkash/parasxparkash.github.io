import HomePage from '@/components/HomePage'
import { getPostSummaries } from '@/lib/posts'
import commits from '@/data/github/commits.json'
import pullRequests from '@/data/github/pull-requests.json'
import workflowRuns from '@/data/github/actions.json'
import paralinumStats from '@/data/github/paralinum-stats.json'

export default function Page() {
  return (
    <HomePage
      posts={getPostSummaries()}
      commits={commits}
      pullRequests={pullRequests}
      workflowRuns={workflowRuns}
      paralinumStats={paralinumStats}
    />
  )
}

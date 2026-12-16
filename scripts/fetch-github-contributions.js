/**
 * Script to fetch GitHub contributions and commits, saving them as JSON files by year
 * Run: node scripts/fetch-github-contributions.js
 * 
 * Requirements:
 * 1. GitHub Actions provides GITHUB_TOKEN automatically
 * 2. Or set manually: Create a .env file with GITHUB_TOKEN=your_token_here
 * 3. Private commits, pull requests, and Actions need GH_PAT: a classic personal token
 *    with the repo scope, stored as the GH_PAT Actions secret (or in .env).
 *    GITHUB_TOKEN can only read this repository.
 */

require('dotenv').config();

const fs = require('fs');
const path = require('path');

const GITHUB_USERNAME = 'parasxparkash';
const GITHUB_REPO = 'parasxparkash.github.io';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GH_PAT = process.env.GH_PAT || '';
const PARALINUM_STATS_URL = 'https://paralinum.parasparkash.workers.dev/api/stats/7H9A8R9S';
const PARALINUM_STATS_ID = PARALINUM_STATS_URL.split('/').pop();

if (!GITHUB_TOKEN) {
  console.error('Error: GITHUB_TOKEN environment variable is not set');
  console.error('Create a token at: https://github.com/settings/tokens');
  process.exit(1);
}

async function fetchContributions(username, year) {
  const fromDate = `${year}-01-01T00:00:00Z`;
  const toDate = `${year}-12-31T23:59:59Z`;

  const query = `
    query($username: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $username) {
        contributionsCollection(from: $from, to: $to) {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                contributionCount
                date
                weekday
              }
            }
          }
        }
      }
    }
  `;

  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${GITHUB_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query,
      variables: { username, from: fromDate, to: toDate }
    })
  });

  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  
  if (data.errors) {
    throw new Error(`GraphQL errors: ${JSON.stringify(data.errors)}`);
  }

  return data.data.user.contributionsCollection.contributionCalendar;
}

async function fetchParalinumStats() {
  const response = await fetch(PARALINUM_STATS_URL);
  if (!response.ok) {
    throw new Error(`Paralinum stats API error: ${response.status} ${response.statusText}`);
  }

  const stats = await response.json();
  if (
    stats.id !== PARALINUM_STATS_ID ||
    !Array.isArray(stats.languages) ||
    !stats.languages.every((language) =>
      typeof language.code === 'string' &&
      typeof language.name === 'string' &&
      Number.isInteger(language.n) &&
      language.n >= 0
    )
  ) {
    throw new Error('Paralinum stats API returned an invalid response');
  }

  return stats;
}

function compactCalendar(calendar) {
  const days = calendar.weeks.flatMap((week) => week.contributionDays);

  return {
    total: calendar.totalContributions,
    start: days[0]?.date,
    weeks: calendar.weeks.map((week) => week.contributionDays.map((day) => day.contributionCount)),
  };
}

function dataDir() {
  const dir = path.join(process.cwd(), 'src', 'data', 'github');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return dir;
}

const BOT_COMMIT_PATTERN = /^(Update GitHub data|Update portfolio data)/i;

async function fetchRecentCommits(owner, repo) {
  const response = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/commits?per_page=30`,
    {
      headers: {
        'Authorization': `Bearer ${GITHUB_TOKEN}`,
        'Accept': 'application/vnd.github.v3+json',
      }
    }
  );

  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
  }

  const commits = await response.json();

  return commits
    .map(commit => ({
      sha: commit.sha.substring(0, 7),
      message: commit.commit.message.split('\n')[0],
      date: commit.commit.author.date,
      url: commit.html_url,
      author: commit.commit.author.name,
      repo,
      private: false
    }))
    .filter(commit => !BOT_COMMIT_PATTERN.test(commit.message))
    .slice(0, 2);
}

function actionHeaders(token) {
  const headers = {
    'Accept': 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

async function githubGet(url, token, allowPublicFallback = false) {
  let response = await fetch(url, { headers: actionHeaders(token) });
  // A repository-scoped Actions token can read this repo, but other public
  // repositories respond 403. Public workflow runs are readable without it.
  // Never drop the token when reading private repositories.
  if (
    allowPublicFallback &&
    token &&
    (response.status === 401 || response.status === 403 || response.status === 404)
  ) {
    response = await fetch(url, { headers: actionHeaders() });
  }
  return response;
}

async function listReposForActions() {
  const repos = [];

  for (let page = 1; page <= 5; page++) {
    const url = GH_PAT
      ? `https://api.github.com/user/repos?visibility=all&affiliation=owner&sort=pushed&per_page=100&page=${page}`
      : `https://api.github.com/users/${GITHUB_USERNAME}/repos?type=owner&sort=pushed&per_page=100&page=${page}`;
    const response = await githubGet(url, GH_PAT, !GH_PAT);

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
    }

    const pageRepos = await response.json();
    if (!Array.isArray(pageRepos) || pageRepos.length === 0) break;
    repos.push(...pageRepos);
    if (pageRepos.length < 100) break;
  }

  return repos.filter((repo) => !repo.archived);
}

async function mapPool(items, limit, fn) {
  const results = new Array(items.length);
  let index = 0;

  async function worker() {
    while (index < items.length) {
      const current = index++;
      results[current] = await fn(items[current]);
    }
  }

  const workers = Array.from({ length: Math.min(limit, items.length) }, () => worker());
  await Promise.all(workers);
  return results;
}

async function fetchCommitsAcrossRepos(repos) {
  const batches = await mapPool(repos, 8, async (repo) => {
    const response = await githubGet(
      `https://api.github.com/repos/${repo.full_name}/commits?per_page=5`,
      GH_PAT,
      !repo.private
    );
    if (!response.ok) return [];

    const commits = await response.json();
    if (!Array.isArray(commits)) return [];

    return commits.map((commit) => ({
      sha: commit.sha.substring(0, 7),
      message: commit.commit.message.split('\n')[0],
      date: commit.commit.author.date,
      url: commit.html_url,
      author: commit.commit.author?.name || commit.author?.login || 'unknown',
      repo: repo.name,
      private: Boolean(repo.private),
    }));
  });

  return batches
    .flat()
    .filter((commit) => commit.date && !BOT_COMMIT_PATTERN.test(commit.message))
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 2);
}

async function fetchPullsAcrossRepos(repos) {
  const batches = await mapPool(repos, 8, async (repo) => {
    const response = await githubGet(
      `https://api.github.com/repos/${repo.full_name}/pulls?state=all&per_page=2&sort=updated&direction=desc`,
      GH_PAT,
      !repo.private
    );
    if (!response.ok) return [];

    const pulls = await response.json();
    if (!Array.isArray(pulls)) return [];

    return pulls.map((pr) => ({
      number: pr.number,
      title: pr.title,
      state: pr.state,
      date: pr.updated_at,
      url: pr.html_url,
      author: pr.user?.login || 'unknown',
      repo: repo.name,
      private: Boolean(repo.private),
    }));
  });

  return batches
    .flat()
    .filter((pr) => pr.date)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 2);
}

async function fetchRecentWorkflowRuns(repos) {
  const runsByRepo = await mapPool(repos, 8, async (repo) => {
    const response = await githubGet(
      `https://api.github.com/repos/${repo.full_name}/actions/runs?per_page=5`,
      GH_PAT,
      !repo.private
    );
    if (!response.ok) return [];

    const data = await response.json();
    return (data.workflow_runs || []).map((run) => ({
      id: run.id,
      name: run.name || 'Workflow',
      repo: repo.name,
      private: Boolean(repo.private),
      status: run.status,
      conclusion: run.conclusion,
      date: run.updated_at || run.created_at,
      url: run.html_url,
    }));
  });

  return runsByRepo
    .flat()
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 1);
}

async function fetchRecentPullRequests(owner, repo) {
  const response = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/pulls?state=all&per_page=2&sort=updated&direction=desc`,
    {
      headers: {
        'Authorization': `Bearer ${GITHUB_TOKEN}`,
        'Accept': 'application/vnd.github.v3+json',
      }
    }
  );

  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
  }

  const pulls = await response.json();

  return pulls.map(pr => ({
    number: pr.number,
    title: pr.title,
    state: pr.state,
    date: pr.updated_at,
    url: pr.html_url,
    author: pr.user?.login || 'unknown',
    repo,
    private: false
  }));
}

async function saveContributions(year) {
  console.log(`Fetching contributions for ${year}...`);
  
  try {
    const contributions = compactCalendar(await fetchContributions(GITHUB_USERNAME, year));
    const filePath = path.join(dataDir(), `contributions-${year}.json`);
    fs.writeFileSync(filePath, JSON.stringify(contributions));

    console.log(`✓ Saved ${contributions.total} contributions for ${year}`);
    return contributions;
  } catch (error) {
    console.error(`✗ Error fetching contributions for ${year}:`, error.message);
    throw error;
  }
}

async function saveRepoActivity() {
  console.log('Fetching recent commits, pull requests, and Actions...');

  if (!GH_PAT) {
    console.log('GH_PAT is not set, so private commits, pull requests, and Actions are skipped.');
  }

  try {
    const repos = await listReposForActions();
    const privateCount = repos.filter((repo) => repo.private).length;
    console.log(`Checking ${repos.length} owned repositories (${privateCount} private)`);

    const commits = GH_PAT
      ? await fetchCommitsAcrossRepos(repos)
      : await fetchRecentCommits(GITHUB_USERNAME, GITHUB_REPO);
    const pullRequests = GH_PAT
      ? await fetchPullsAcrossRepos(repos)
      : await fetchRecentPullRequests(GITHUB_USERNAME, GITHUB_REPO);
    const runs = await fetchRecentWorkflowRuns(repos);

    fs.writeFileSync(path.join(dataDir(), 'commits.json'), JSON.stringify(commits, null, 2));
    fs.writeFileSync(path.join(dataDir(), 'pull-requests.json'), JSON.stringify(pullRequests, null, 2));
    fs.writeFileSync(path.join(dataDir(), 'actions.json'), JSON.stringify(runs, null, 2));

    console.log(`✓ Saved ${commits.length} commits, ${pullRequests.length} pull requests, ${runs.length} Actions runs`);
  } catch (error) {
    console.error('✗ Error fetching repository activity:', error.message);
    throw error;
  }
}

async function saveParalinumStats() {
  console.log('Fetching Paralinum word-learning stats...');

  try {
    const stats = await fetchParalinumStats();
    const filePath = path.join(dataDir(), 'paralinum-stats.json');
    fs.writeFileSync(filePath, JSON.stringify(stats, null, 2));
    console.log(`✓ Saved stats for ${stats.languages.length} languages`);
  } catch (error) {
    console.error('✗ Error fetching Paralinum stats:', error.message);
    console.error('Keeping the existing paralinum-stats.json snapshot so the site can still build.');
  }
}

async function main() {
  const currentYear = new Date().getFullYear();
  const years = [2023, 2024, 2025, 2026]; // Add more years as needed

  console.log('Starting GitHub data fetch...\n');

  // Fetch contributions
  for (const year of years) {
    if (year <= currentYear) {
      await saveContributions(year);
    } else {
      console.log(`⊘ Skipping ${year} (future year)`);
    }
  }

  // Commits, pull requests, and Actions across owned repositories, including private ones when GH_PAT is set
  await saveRepoActivity();

  // Fetch Paralinum word-learning stats
  await saveParalinumStats();

  console.log('\n✓ All data fetched successfully!');
}

main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});

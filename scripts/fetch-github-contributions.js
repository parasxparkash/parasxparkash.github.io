/**
 * Script to fetch GitHub contributions and commits, saving them as JSON files by year
 * Run: node scripts/fetch-github-contributions.js
 * 
 * Requirements:
 * 1. GitHub Actions provides GITHUB_TOKEN automatically
 * 2. Or set manually: Create a .env file with GITHUB_TOKEN=your_token_here
 */

require('dotenv').config();

const fs = require('fs');
const path = require('path');

const GITHUB_USERNAME = 'parasxparkash';
const GITHUB_REPO = 'parasxparkash.github.io';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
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

const BOT_COMMIT_PATTERN = /^Update GitHub data/i;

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
      author: commit.commit.author.name
    }))
    .filter(commit => !BOT_COMMIT_PATTERN.test(commit.message))
    .slice(0, 5);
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
    author: pr.user?.login || 'unknown'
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

async function saveCommits() {
  console.log(`Fetching recent commits...`);
  
  try {
    const commits = await fetchRecentCommits(GITHUB_USERNAME, GITHUB_REPO);
    const filePath = path.join(dataDir(), 'commits.json');
    fs.writeFileSync(filePath, JSON.stringify(commits, null, 2));
    
    console.log(`✓ Saved ${commits.length} recent commits`);
    return commits;
  } catch (error) {
    console.error(`✗ Error fetching commits:`, error.message);
    throw error;
  }
}

async function savePullRequests() {
  console.log(`Fetching recent pull requests...`);

  try {
    const pullRequests = await fetchRecentPullRequests(GITHUB_USERNAME, GITHUB_REPO);
    const filePath = path.join(dataDir(), 'pull-requests.json');
    fs.writeFileSync(filePath, JSON.stringify(pullRequests, null, 2));

    console.log(`✓ Saved ${pullRequests.length} recent pull requests`);
    return pullRequests;
  } catch (error) {
    console.error(`✗ Error fetching pull requests:`, error.message);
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

  // Fetch recent commits
  await saveCommits();

  // Fetch recent pull requests
  await savePullRequests();

  // Fetch Paralinum word-learning stats
  await saveParalinumStats();

  console.log('\n✓ All data fetched successfully!');
}

main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});

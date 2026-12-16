/**
 * Fetch GA4 daily and weekly visitor counts for the sites in analytics-sites.json.
 * Run: node scripts/fetch-analytics.js
 *
 * Auth: GA_SERVICE_ACCOUNT_JSON must be the full service-account key JSON.
 * Each propertyId is the numeric GA4 Property ID (Admin → Property settings),
 * and that service account needs Viewer access on every property.
 */

require('dotenv').config();

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const LOOKBACK_DAYS = 63;
const DAILY_BARS = 14;
const WEEKLY_BARS = 8;
const SITES_PATH = path.join(__dirname, 'analytics-sites.json');
const OUTPUT_PATH = path.join(process.cwd(), 'src', 'data', 'analytics', 'visitors.json');
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const SCOPE = 'https://www.googleapis.com/auth/analytics.readonly';

function loadSites() {
  const sites = JSON.parse(fs.readFileSync(SITES_PATH, 'utf8'));
  if (!Array.isArray(sites)) {
    throw new Error('analytics-sites.json must be an array');
  }

  return sites.map((site) => {
    const propertyId = String(site.propertyId || '').trim().replace(/^properties\//, '');
    if (propertyId.startsWith('G-')) {
      throw new Error(
        `${site.name}: "${propertyId}" is a Measurement ID. Use the numeric Property ID from Admin → Property settings.`
      );
    }
    if (propertyId && !/^\d+$/.test(propertyId)) {
      throw new Error(`${site.name}: propertyId must be numeric, got "${propertyId}"`);
    }
    return {
      name: site.name,
      host: site.host,
      propertyId,
    };
  });
}

function loadPrevious() {
  try {
    const previous = JSON.parse(fs.readFileSync(OUTPUT_PATH, 'utf8'));
    return Array.isArray(previous.sites) ? previous.sites : [];
  } catch {
    return [];
  }
}

function base64url(value) {
  return Buffer.from(value).toString('base64url');
}

async function getAccessToken(serviceAccount) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = base64url(JSON.stringify({
    iss: serviceAccount.client_email,
    scope: SCOPE,
    aud: TOKEN_URL,
    iat: now,
    exp: now + 3600,
  }));
  const unsigned = `${header}.${claim}`;
  const signature = crypto
    .createSign('RSA-SHA256')
    .update(unsigned)
    .sign(serviceAccount.private_key)
    .toString('base64url');

  const response = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${unsigned}.${signature}`,
    }),
  });

  const payload = await response.json();
  if (!response.ok) {
    throw new Error(`Google token error: ${payload.error || response.status} ${payload.error_description || ''}`.trim());
  }
  return payload.access_token;
}

function formatDate(date) {
  return date.toISOString().slice(0, 10);
}

function addDays(dateString, days) {
  const date = new Date(`${dateString}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return formatDate(date);
}

function isoWeek(dateString) {
  const date = new Date(`${dateString}T00:00:00Z`);
  const thursday = new Date(date);
  thursday.setUTCDate(thursday.getUTCDate() + 4 - (thursday.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(thursday.getUTCFullYear(), 0, 1));
  const week = Math.ceil((((thursday - yearStart) / 86400000) + 1) / 7);
  const monday = new Date(date);
  monday.setUTCDate(monday.getUTCDate() - ((monday.getUTCDay() || 7) - 1));
  return {
    week: `${thursday.getUTCFullYear()}-W${String(week).padStart(2, '0')}`,
    start: formatDate(monday),
  };
}

function sum(days, key) {
  return days.reduce((total, day) => total + day[key], 0);
}

function summarize(rows) {
  const byDate = new Map(rows.map((row) => [row.date, row]));
  const dates = [...byDate.keys()].sort();
  if (dates.length === 0) {
    throw new Error('GA4 returned no dates');
  }

  const daily = [];
  for (let date = dates[0]; date <= dates[dates.length - 1]; date = addDays(date, 1)) {
    daily.push(byDate.get(date) || { date, users: 0, sessions: 0 });
  }

  const recent = daily.slice(-DAILY_BARS);
  const last7 = recent.slice(-7);
  const previous7 = daily.slice(-14, -7);
  const weeks = new Map();

  for (const day of daily) {
    const { week, start } = isoWeek(day.date);
    const bucket = weeks.get(week) || { week, start, users: 0, sessions: 0, days: 0 };
    bucket.users += day.users;
    bucket.sessions += day.sessions;
    bucket.days += 1;
    weeks.set(week, bucket);
  }

  const weekly = [...weeks.values()]
    .sort((a, b) => a.start.localeCompare(b.start))
    .slice(-WEEKLY_BARS)
    .map(({ week, start, users, sessions, days }) => ({
      week,
      start,
      users,
      sessions,
      complete: days === 7,
    }));

  return {
    yesterday: last7[last7.length - 1] || { date: dates[dates.length - 1], users: 0, sessions: 0 },
    last7Days: { users: sum(last7, 'users'), sessions: sum(last7, 'sessions') },
    previous7Days: { users: sum(previous7, 'users'), sessions: sum(previous7, 'sessions') },
    daily: recent,
    weekly,
  };
}

async function fetchProperty(accessToken, propertyId) {
  const response = await fetch(
    `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        dateRanges: [{ startDate: `${LOOKBACK_DAYS}daysAgo`, endDate: 'yesterday' }],
        dimensions: [{ name: 'date' }],
        metrics: [{ name: 'activeUsers' }, { name: 'sessions' }],
        orderBys: [{ dimension: { dimensionName: 'date' } }],
        limit: LOOKBACK_DAYS + 5,
      }),
    }
  );

  const payload = await response.json();
  if (!response.ok) {
    const message = payload.error?.message || response.statusText;
    throw new Error(`GA4 property ${propertyId}: ${message}`);
  }

  const rows = (payload.rows || []).map((row) => {
    const rawDate = row.dimensionValues[0].value;
    return {
      date: `${rawDate.slice(0, 4)}-${rawDate.slice(4, 6)}-${rawDate.slice(6, 8)}`,
      users: Number(row.metricValues[0].value) || 0,
      sessions: Number(row.metricValues[1].value) || 0,
    };
  });

  return summarize(rows);
}

async function main() {
  const sites = loadSites();
  const configured = sites.filter((site) => site.propertyId);

  if (configured.length === 0) {
    console.log('No property IDs in scripts/analytics-sites.json yet. Nothing to fetch.');
    return;
  }

  if (!process.env.GA_SERVICE_ACCOUNT_JSON) {
    throw new Error('GA_SERVICE_ACCOUNT_JSON is not set');
  }

  let serviceAccount;
  try {
    serviceAccount = JSON.parse(process.env.GA_SERVICE_ACCOUNT_JSON);
  } catch {
    throw new Error('GA_SERVICE_ACCOUNT_JSON is not valid JSON');
  }

  if (!serviceAccount.client_email || !serviceAccount.private_key) {
    throw new Error('GA_SERVICE_ACCOUNT_JSON is missing client_email or private_key');
  }

  console.log(`Fetching GA4 data for ${configured.length} site(s)...`);
  const accessToken = await getAccessToken(serviceAccount);
  const previous = loadPrevious();
  const results = [];

  for (const site of configured) {
    try {
      const stats = await fetchProperty(accessToken, site.propertyId);
      results.push({ ...site, ...stats });
      console.log(`✓ ${site.name}: ${stats.yesterday.users} users yesterday, ${stats.last7Days.users} in the last 7 days`);
    } catch (error) {
      const kept = previous.find((entry) => entry.propertyId === site.propertyId);
      console.error(`✗ ${site.name}: ${error.message}`);
      if (kept) {
        results.push(kept);
        console.error(`  Kept the previous snapshot for ${site.name}.`);
      }
    }
  }

  if (results.length === 0) {
    throw new Error('Every property failed and there is no previous snapshot to keep.');
  }

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, `${JSON.stringify({
    updatedAt: new Date().toISOString(),
    sites: results,
  }, null, 2)}\n`);
  console.log(`\n✓ Saved ${results.length} site(s) to src/data/analytics/visitors.json`);
}

if (require.main === module) {
  main().catch((error) => {
    console.error('Fatal error:', error.message);
    process.exit(1);
  });
}

module.exports = { summarize, isoWeek };

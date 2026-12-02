/**
 * Bookmark launches and zip downloads written by functions/_middleware.ts to Analytics Engine.
 *
 *   npm run stats            # last 30 days
 *   npm run stats -- 7       # last 7 days (Analytics Engine keeps 90)
 *
 * Token: CF_ANALYTICS_TOKEN, with Account → Account Analytics → Read. Not CLOUDFLARE_API_TOKEN:
 * Wrangler prefers that variable over `wrangler login`, and deploys would run with the read-only token.
 */
import { execFileSync } from 'node:child_process'

/** `setx` writes HKCU\Environment, which terminals started earlier do not see until restart. */
function savedWindowsVariable(name) {
  if (process.platform !== 'win32') return undefined
  try {
    const out = execFileSync('reg', ['query', 'HKCU\\Environment', '/v', name], { encoding: 'utf-8', stdio: ['ignore', 'pipe', 'ignore'] })
    return out.match(new RegExp(`${name}\\s+REG_\\w+\\s+(.+)`))?.[1].trim()
  } catch {
    return undefined
  }
}

const ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID || '8623920833d385e8ab05872277d7181e'
const TOKEN = process.env.CF_ANALYTICS_TOKEN || savedWindowsVariable('CF_ANALYTICS_TOKEN')
const DATASET = 'vue_inspector_usage'
const days = Math.min(90, Math.max(1, Number(process.argv[2]) || 30))

if (!TOKEN) {
  console.error('Set CF_ANALYTICS_TOKEN (Account → Account Analytics → Read).')
  process.exit(1)
}

async function query(sql) {
  const response = await fetch(`https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/analytics_engine/sql`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}` },
    body: `${sql} FORMAT JSON`,
  })
  const text = await response.text()
  if (!response.ok) throw new Error(`${response.status}: ${text}`)
  return JSON.parse(text).data
}

const period = `timestamp > NOW() - INTERVAL '${days}' DAY`
const humans = `${period} AND blob4 = 'human'`

const [totals, daily, versions, countries, bots] = await Promise.all([
  query(`SELECT blob1 AS event, SUM(_sample_interval) AS count FROM ${DATASET} WHERE ${humans} GROUP BY event ORDER BY event`),
  query(`SELECT formatDateTime(toStartOfInterval(timestamp, INTERVAL '1' DAY), '%Y-%m-%d') AS day,
      SUM(if(blob1 = 'bookmarklet', _sample_interval, 0)) AS bookmarklet,
      SUM(if(blob1 = 'download', _sample_interval, 0)) AS download
    FROM ${DATASET} WHERE ${humans} GROUP BY day ORDER BY day`),
  query(`SELECT blob2 AS version, SUM(_sample_interval) AS downloads FROM ${DATASET}
    WHERE ${humans} AND blob1 = 'download' GROUP BY version ORDER BY version DESC`),
  query(`SELECT blob3 AS country, SUM(_sample_interval) AS total,
      SUM(if(blob1 = 'bookmarklet', _sample_interval, 0)) AS bookmarklet,
      SUM(if(blob1 = 'download', _sample_interval, 0)) AS download
    FROM ${DATASET} WHERE ${humans} GROUP BY country ORDER BY total DESC LIMIT 15`),
  query(`SELECT blob1 AS event, SUM(_sample_interval) AS count FROM ${DATASET}
    WHERE ${period} AND blob4 = 'bot' GROUP BY event ORDER BY event`),
])

function print(title, rows) {
  console.log(title)
  if (rows.length) console.table(rows)
  else console.log('  no data\n')
}

console.log(`\nLast ${days} days (bots excluded)\n`)
if (!totals.length && !bots.length) {
  console.log('No events yet. Data appears about a minute after the first /loader.js or zip request on the deployed site.')
  process.exit(0)
}
print('Totals', totals)
print('By day', daily)
print('Downloads by version', versions)
print('Top countries', countries)
print('Bots and scripts (not counted above)', bots)

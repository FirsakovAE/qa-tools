/**
 * Bookmark launches and zip downloads written by functions/_middleware.ts to Analytics Engine.
 *
 *   CLOUDFLARE_API_TOKEN=... npm run stats            # last 30 days
 *   CLOUDFLARE_API_TOKEN=... npm run stats -- 7       # last 7 days (Analytics Engine keeps 90)
 *
 * The token needs Account → Account Analytics → Read.
 */
const ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID || '8623920833d385e8ab05872277d7181e'
const TOKEN = process.env.CLOUDFLARE_API_TOKEN
const DATASET = 'vue_inspector_usage'
const days = Math.min(90, Math.max(1, Number(process.argv[2]) || 30))

if (!TOKEN) {
  console.error('Set CLOUDFLARE_API_TOKEN (Account → Account Analytics → Read).')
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

console.log(`\nLast ${days} days (bots excluded)\n`)
console.log('Totals'); console.table(totals)
console.log('By day'); console.table(daily)
console.log('Downloads by version'); console.table(versions)
console.log('Top countries'); console.table(countries)
console.log('Bots and scripts (not counted above)'); console.table(bots)

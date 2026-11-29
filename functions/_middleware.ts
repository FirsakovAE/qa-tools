/**
 * Counts bookmark launches (`/loader.js`) and extension zip downloads (`/releases/qa-tools-v*.zip`)
 * in Workers Analytics Engine, then serves the static file.
 * Runs only on the paths listed in `_routes.json` (written by vite.config.ts → prepare-site).
 *
 * Data point: index1 = event; blob1 = event, blob2 = version, blob3 = country, blob4 = 'bot' | 'human'.
 * Read with `npm run stats` (scripts/usageStats.mjs).
 */

const ZIP_PATH = /^\/releases\/qa-tools-v(\d+\.\d+\.\d+)\.zip$/
const BOT_UA = /bot|crawl|spider|slurp|curl|wget|python|headless/i

function usageEvent(pathname: string): { event: string; version: string } | null {
  if (pathname === '/loader.js') return { event: 'bookmarklet', version: '' }
  const zip = ZIP_PATH.exec(pathname)
  if (zip) return { event: 'download', version: zip[1] }
  return null
}

/** A resumed or split download sends several requests; only the one from byte 0 counts. */
function isFirstChunk(request: Request): boolean {
  const range = request.headers.get('range')
  return !range || /^bytes=0-/.test(range)
}

export const onRequest: PagesFunction<Env> = async (context) => {
  const { request, env } = context
  const usage = usageEvent(new URL(request.url).pathname)

  if (usage && request.method === 'GET' && isFirstChunk(request)) {
    try {
      const country = (request.cf?.country as string | undefined) ?? ''
      const agent = BOT_UA.test(request.headers.get('user-agent') ?? '') ? 'bot' : 'human'
      env.USAGE.writeDataPoint({
        indexes: [usage.event],
        blobs: [usage.event, usage.version, country, agent],
        doubles: [1],
      })
    } catch (error) {
      console.error('[functions/_middleware] writeDataPoint failed:', error)
    }
  }

  // `_headers` is not applied to responses that pass through a Function.
  const response = await context.next()
  const withCors = new Response(response.body, response)
  withCors.headers.set('Access-Control-Allow-Origin', '*')
  return withCors
}

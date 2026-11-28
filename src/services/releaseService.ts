/**
 * Release info service
 *
 * Reads the static release feed published with the site (`{site}/releases/*.json`, see
 * `scripts/releaseFeed.ts`).
 */

export interface Release {
  tag_name: string
  name: string
  body: string
  published_at: string
  assets: Array<{
    browser_download_url: string
    name: string
    size: number
  }>
}

export interface ReleaseResult {
  release: Release | null
  error: string | null
}

export interface ReleaseDisplayInfo {
  type: 'release-notes' | 'update-available' | 'up-to-date'
  body: string
  version: string
  downloadUrl: string | null
  error?: string | null
}

/** Site on Cloudflare Pages (`wrangler.jsonc`), no trailing slash. */
export const SITE_ROOT = 'https://vue-inspector.dev'

/**
 * English docs entry: home page is the introduction (VitePress `base` = `/docs/`).
 */
export function getPublishedDocsIntroductionUrl(): string {
  return `${SITE_ROOT}/docs/index.html`
}

const RELEASE_FEED_ROOT = `${SITE_ROOT}/releases`

async function fetchRelease(url: string): Promise<ReleaseResult> {
  try {
    const response = await fetch(url)

    if (!response.ok) {
      return {
        release: null,
        error: response.status === 404
          ? 'Release not found.'
          : `Release request failed: ${response.status} ${response.statusText}`,
      }
    }

    const release: Release = await response.json()
    release.assets = (release.assets ?? []).map(asset => ({
      ...asset,
      browser_download_url: new URL(asset.browser_download_url, url).href,
    }))

    return { release, error: null }
  } catch (error) {
    console.error('[services/releaseService] fetchRelease failed:', url, error)
    return {
      release: null,
      error: error instanceof Error ? error.message : 'Network error',
    }
  }
}

export function fetchReleaseByTag(version: string): Promise<ReleaseResult> {
  const tag = `v${version.replace(/^v/, '')}`
  return fetchRelease(`${RELEASE_FEED_ROOT}/${tag}.json`)
}

export function fetchLatestRelease(): Promise<ReleaseResult> {
  return fetchRelease(`${RELEASE_FEED_ROOT}/latest.json`)
}

export function compareVersions(version1: string, version2: string): number {
  const parts1 = version1.split('.').map(Number)
  const parts2 = version2.split('.').map(Number)
  const maxLength = Math.max(parts1.length, parts2.length)

  for (let i = 0; i < maxLength; i++) {
    const part1 = parts1[i] || 0
    const part2 = parts2[i] || 0

    if (part1 > part2) return 1
    if (part1 < part2) return -1
  }

  return 0
}

/**
 * Site landing outside VitePress `base` (`{prefix}/docs/`).
 * Extensionless: Cloudflare Pages answers `/index.html` with a 308 to `/`.
 */
export function resolveRootLandingHref(siteBase: string): string {
  const prefix = siteBase.replace(/\/docs\/$/, '/')
  return prefix === '/' ? '/' : `${prefix.replace(/\/$/, '')}/`
}

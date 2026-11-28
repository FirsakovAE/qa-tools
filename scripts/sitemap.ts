/**
 * `sitemap.xml` + `robots.txt` at the site root (Bing / search engines): the landing page and every
 * VitePress page under `docs/`. Run after the VitePress build.
 * URLs are extensionless: Cloudflare Pages answers `*.html` with a 308 to the clean path, and search
 * engines treat redirecting sitemap entries as errors.
 */
import { readdirSync, statSync, writeFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

interface SitemapOptions {
  siteDir: string
  origin: string
  docsDir?: string
}

function collectHtml(dir: string): string[] {
  return readdirSync(dir).flatMap(name => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return collectHtml(path)
    return name.endsWith('.html') ? [path] : []
  })
}

function pagePath(siteDir: string, file: string): string {
  const rel = relative(siteDir, file).split(sep).join('/')
  if (rel === 'index.html') return '/'
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'index.html'.length)}`
  return `/${rel.slice(0, -'.html'.length)}`
}

function escapeXml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

export function writeSitemap({ siteDir, origin, docsDir = 'docs' }: SitemapOptions): void {
  const docsFiles = collectHtml(join(siteDir, docsDir)).filter(file => !file.endsWith(`${sep}404.html`))
  const paths = ['/', ...docsFiles.map(file => pagePath(siteDir, file)).sort()]

  const urls = paths
    .map(path => `  <url>\n    <loc>${escapeXml(origin + path)}</loc>\n  </url>`)
    .join('\n')
  writeFileSync(
    join(siteDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    'utf-8',
  )

  writeFileSync(join(siteDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`, 'utf-8')
}

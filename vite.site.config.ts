import { createReadStream, existsSync, statSync } from 'node:fs'
import { extname, join, normalize, sep } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

const projectRoot = fileURLToPath(new URL('.', import.meta.url))
const siteRoot = fileURLToPath(new URL('./src/site', import.meta.url))

const CONTENT_TYPES: Record<string, string> = {
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.json': 'application/json',
}

/** Dev server mirrors the Cloudflare site root: standalone files and extension icons. */
function siteStatic(): Plugin {
  function resolveFile(urlPath: string): string | null {
    if (urlPath.includes('..') || urlPath.includes('\0')) return null
    if (urlPath === '/favicon.ico') {
      const favicon = join(projectRoot, 'public', 'icons', 'icon32.png')
      return existsSync(favicon) ? favicon : null
    }
    const base = urlPath.startsWith('/icons/')
      ? join(projectRoot, 'public')
      : join(projectRoot, 'public', 'standalone')
    const file = normalize(join(base, urlPath.replace(/^\//, '')))
    if (file !== base && !file.startsWith(base + sep)) return null
    if (!existsSync(file) || !statSync(file).isFile()) return null
    return file
  }

  return {
    name: 'site-static',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const urlPath = (req.url ?? '').split('?')[0]
        if (!urlPath || urlPath === '/' || urlPath.startsWith('/@') || urlPath.startsWith('/src/') || urlPath.startsWith('/node_modules/')) {
          next()
          return
        }
        let decoded = urlPath
        try {
          decoded = decodeURIComponent(urlPath)
        } catch {
          next()
          return
        }
        const file = resolveFile(decoded)
        if (!file) {
          next()
          return
        }
        const contentType = urlPath === '/favicon.ico'
          ? 'image/png'
          : CONTENT_TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream'
        res.setHeader('Content-Type', contentType)
        createReadStream(file).pipe(res)
      })
    },
  }
}

export default defineConfig({
  root: siteRoot,
  base: './',
  publicDir: false,
  plugins: [vue(), tailwindcss(), siteStatic()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5174,
    strictPort: true,
  },
  build: {
    outDir: fileURLToPath(new URL('./dist-site', import.meta.url)),
    emptyOutDir: true,
  },
})

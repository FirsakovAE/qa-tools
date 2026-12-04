import { defineConfig } from 'vitepress'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { resolveRootLandingHref } from './rootLandingNav'

const SITE_ORIGIN = 'https://vue-inspector.dev'

const __dirname = dirname(fileURLToPath(import.meta.url))

/**
 * URL prefix where the VitePress app is mounted on the site root (Cloudflare Pages: /docs/).
 * Override with VITEPRESS_BASE=/other/docs/ when needed.
 */
function vitepressBase(): string {
  const fromEnv = process.env.VITEPRESS_BASE?.trim()
  if (fromEnv) return fromEnv.endsWith('/') ? fromEnv : `${fromEnv}/`
  return '/docs/'
}

const base = vitepressBase()

/** Site-root landing `/` (outside VitePress `…/docs/`). Logo uses raw href; nav uses `VPNavBarRootLandingLink`. */
function landingHref(): string {
  return resolveRootLandingHref(base)
}

const sharedTheme = {
  /** `documentation/public/icons/` → `{base}icons/icon32.png` (VPImage applies `withBase`). */
  logo: { src: '/icons/icon32.png', alt: 'Vue Inspector' },
  logoLink: { link: landingHref(), target: '_self', rel: 'noopener' } as const,
  siteTitle: 'Vue Inspector',
}

const sidebarEn = [
  {
    text: 'Getting started',
    items: [
      { text: 'Introduction', link: '/' },
      { text: 'Installation', link: '/install' },
      { text: 'General UI principles', link: '/general_principles' },
    ],
  },
  {
    text: 'Network',
    items: [
      { text: 'Working with requests', link: '/network/general' },
      { text: 'Advanced capture mode', link: '/network/advanced' },
      { text: 'Traffic interception', link: '/network/traffic' },
      { text: 'Export collections', link: '/network/export' },
    ],
  },
  {
    text: 'Props',
    items: [
      { text: 'Overview', link: '/props/general' },
      { text: 'Inspect', link: '/props/inspect' },
      { text: 'Favorites', link: '/props/favorite' },
      { text: 'Blacklist', link: '/props/blacklist' },
    ],
  },
  {
    text: 'Store',
    items: [
      { text: 'Overview', link: '/store/general' },
      { text: 'State', link: '/store/state' },
      { text: 'Getters', link: '/store/getters' },
      { text: 'Favorites', link: '/store/favorite' },
    ],
  },
  {
    text: 'Logs',
    items: [
      { text: 'Working with logs', link: '/logs/general' },
      { text: 'Export', link: '/logs/export' },
      { text: 'Logs settings', link: '/logs/settings' },
    ],
  },
  {
    text: 'AI',
    items: [
      { text: 'Assistant', link: '/ai/general' },
      { text: 'AI settings', link: '/ai/settings' },
    ],
  },
  {
    text: 'Options',
    items: [
      { text: 'Display modes', link: '/options/display_mode' },
      { text: 'JSON Mode', link: '/options/json_mode' },
      { text: 'Customize', link: '/options/customize' },
      { text: 'Update settings', link: '/options/update_settings' },
      { text: 'Auto run', link: '/options/auto_run' },
      { text: 'Settings management', link: '/options/settings_management' },
      { text: 'About', link: '/options/about' },
    ],
  },
  {
    text: 'Releases',
    items: [{ text: 'Release notes', link: '/releases/history' }],
  },
]

/** Absolute-from-host paths (include VitePress `base`) — icons under `documentation/public/icons/`. */
function faviconHead(): [string, Record<string, string>][] {
  const prefix = base.replace(/\/$/, '')
  return [
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: `${prefix}/icons/icon32.png` }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '16x16', href: `${prefix}/icons/icon16.png` }],
    ['link', { rel: 'apple-touch-icon', href: `${prefix}/icons/icon48.png` }],
  ]
}

/** `store/state.md` → `/docs/store/state`, `ru/index.md` → `/docs/ru/`. */
function canonicalPath(page: string): string {
  const withoutExt = page.replace(/\\/g, '/').replace(/\.md$/, '')
  if (withoutExt === 'index') return '/docs/'
  if (withoutExt.endsWith('/index')) return `/docs/${withoutExt.slice(0, -'index'.length)}`
  return `/docs/${withoutExt}`
}

/** Path of the English page that corresponds to this URL, without `/docs/`. */
function englishRest(path: string): string {
  const rest = path.slice('/docs/'.length)
  if (rest === 'ru' || rest === 'ru/') return ''
  if (rest.startsWith('ru/')) return rest.slice('ru/'.length)
  return rest
}

export default defineConfig({
  base,
  /**
   * Links omit `.html`. Cloudflare Pages still stores `*.html` and 308s a request for
   * `page.html` to `page`; linking the clean URL is what gets indexed.
   */
  cleanUrls: true,
  outDir: resolve(__dirname, '../../.cloudflare/site/docs'),
  vite: {
    /** `install/*.svg` + `icons/*.png` (PNG duplicated from `public/icons` for one `publicDir`). */
    publicDir: resolve(__dirname, '../public'),
  },
  head: faviconHead(),
  ignoreDeadLinks: [/^\.\/?(\.\.\/)+index(\.html)?$/, /^\/#/],
  transformHead(context) {
    if (context.page === '404.md') return
    const path = canonicalPath(context.page)
    const rest = englishRest(path)
    const enPath = rest ? `/docs/${rest}` : '/docs/'
    const ruPath = rest ? `/docs/ru/${rest}` : '/docs/ru/'
    const docsRoot = resolve(__dirname, '..')
    const head: [string, Record<string, string>][] = [
      ['link', { rel: 'canonical', href: `${SITE_ORIGIN}${path}` }],
    ]
    if (existsSync(resolve(docsRoot, rest ? `${rest}.md` : 'index.md'))) {
      head.push(
        ['link', { rel: 'alternate', hreflang: 'en', href: `${SITE_ORIGIN}${enPath}` }],
        ['link', { rel: 'alternate', hreflang: 'x-default', href: `${SITE_ORIGIN}${enPath}` }],
      )
    }
    if (existsSync(resolve(docsRoot, rest ? `ru/${rest}.md` : 'ru/index.md'))) {
      head.push(['link', { rel: 'alternate', hreflang: 'ru', href: `${SITE_ORIGIN}${ruPath}` }])
    }
    return head
  },
  /**
   * Local search must live here, not under `locales[*].themeConfig.search`,
   * or the search box / Ctrl+K won’t render (vitepress#3141).
   * Per-locale UI strings: `options.locales`.
   */
  themeConfig: {
    search: {
      provider: 'local',
      options: {
        detailedView: true,
        locales: {
          ru: {
            translations: {
              button: {
                buttonText: 'Поиск',
                buttonAriaLabel: 'Поиск по документации (Ctrl+K)',
              },
              modal: {
                displayDetails: 'Показать контекст',
                resetButtonTitle: 'Очистить запрос',
                backButtonTitle: 'Назад',
                noResultsText: 'Ничего не найдено',
                footer: {
                  selectText: 'открыть',
                  selectKeyAriaLabel: 'Enter — открыть выбранный результат',
                  navigateText: 'навигация',
                  navigateUpKeyAriaLabel: 'Стрелка вверх',
                  navigateDownKeyAriaLabel: 'Стрелка вниз',
                  closeText: 'закрыть',
                  closeKeyAriaLabel: 'Escape — закрыть',
                },
              },
            },
          },
        },
      },
    },
  },
  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      title: 'Vue Inspector',
      description: 'Vue Inspector documentation — inspect and control Vue apps in real time.',
      themeConfig: {
        ...sharedTheme,
        nav: [
          { component: 'VPNavBarRootLandingLink', props: { text: 'Home' } },
        ],
        sidebar: sidebarEn,
        footer: { message: 'GPL-3.0 licensed.' },
      },
    },
    ru: {
      label: 'Русский',
      lang: 'ru-RU',
      link: '/ru/',
      title: 'Vue Inspector',
      description:
        'Документация Vue Inspector — инспекция и управление Vue-приложениями в реальном времени.',
      themeConfig: {
        ...sharedTheme,
        nav: [
          { component: 'VPNavBarRootLandingLink', props: { text: 'Главная' } },
        ],
        sidebar: [
          {
            text: 'Приступая к изучению',
            items: [
              { text: 'Введение', link: '/ru/' },
              { text: 'Установка', link: '/ru/install' },
              { text: 'Общие принципы интерфейса', link: '/ru/general_principles' },
            ],
          },
          {
            text: 'Network',
            items: [
              { text: 'Работа с запросами', link: '/ru/network/general' },
              { text: 'Расширенный режим (Advanced)', link: '/ru/network/advanced' },
              { text: 'Подмена трафика', link: '/ru/network/traffic' },
              { text: 'Экспорт коллекций', link: '/ru/network/export' },
            ],
          },
          {
            text: 'Props',
            items: [
              { text: 'Основные возможности', link: '/ru/props/general' },
              { text: 'Инспектор', link: '/ru/props/inspect' },
              { text: 'Избранное', link: '/ru/props/favorite' },
              { text: 'Черный список', link: '/ru/props/blacklist' },
            ],
          },
          {
            text: 'Store',
            items: [
              { text: 'Основные возможности', link: '/ru/store/general' },
              { text: 'Работа со State', link: '/ru/store/state' },
              { text: 'Работа с Getters', link: '/ru/store/getters' },
              { text: 'Избранное', link: '/ru/store/favorite' },
            ],
          },
          {
            text: 'Logs',
            items: [
              { text: 'Работа с логами', link: '/ru/logs/general' },
              { text: 'Экспорт', link: '/ru/logs/export' },
              { text: 'Настройки логов', link: '/ru/logs/settings' },
            ],
          },
          {
            text: 'AI',
            items: [
              { text: 'Ассистент', link: '/ru/ai/general' },
              { text: 'Настройки AI', link: '/ru/ai/settings' },
            ],
          },
          {
            text: 'Options',
            items: [
              { text: 'Режимы отображения', link: '/ru/options/display_mode' },
              { text: 'Режим JSON', link: '/ru/options/json_mode' },
              { text: 'Персонализация', link: '/ru/options/customize' },
              { text: 'Параметры обновления', link: '/ru/options/update_settings' },
              { text: 'Автозапуск', link: '/ru/options/auto_run' },
              { text: 'Менеджер настроек', link: '/ru/options/settings_management' },
              { text: 'About', link: '/ru/options/about' },
            ],
          },
          {
            text: 'Релизы',
            items: [{ text: 'История релизов', link: '/ru/releases/history' }],
          },
        ],
        footer: { message: 'Лицензия GPL-3.0.' },
      },
    },
  },
})

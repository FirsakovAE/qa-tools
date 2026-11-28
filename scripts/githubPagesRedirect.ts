/**
 * Temporary: GitHub Pages (`docs/` on master) only forwards visitors to the Cloudflare site.
 * - Every page, including missing paths served via 404.html, redirects to the same path without
 *   the `/{repo}` prefix.
 * - `loader.js` (and the older `standalone/loader.js`) is a shim: bookmarklets saved from github.io
 *   start the inspector from the Cloudflare site instead.
 * - `storage/` stays so the Cloudflare storage page can copy the user's data from this origin
 *   (`migrateFromLegacyOrigin` in src/storage/main.ts).
 * Remove this step together with GitHub Pages.
 */
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const RUNTIME_ENTRIES = ['storage', 'assets']

/** Native browser dialogs (alert/confirm/prompt): no page can edit the user's bookmarks itself. */
function dialogTexts(targetOrigin: string) {
  return {
    en: {
      bookmark:
        `Vue Inspector has moved to ${targetOrigin}\n\n` +
        'This bookmark still uses the old address (GitHub Pages), which will stop working soon.\n\n' +
        'OK: open the new site and drag the updated bookmark to the bookmarks bar.\n' +
        'Cancel: continue without updating.',
      copy: 'Copy the new address of Vue Inspector:',
      site: `Vue Inspector has moved to ${targetOrigin}\n\nIf you saved this site in bookmarks, update it to the new address.`,
    },
    ru: {
      bookmark:
        `Vue Inspector переехал на ${targetOrigin}\n\n` +
        'Эта закладка ведёт на старый адрес (GitHub Pages), он скоро перестанет работать.\n\n' +
        'OK: открыть новый сайт и перетащить обновлённую закладку на панель закладок.\n' +
        'Отмена: продолжить без обновления.',
      copy: 'Скопируйте новый адрес Vue Inspector:',
      site: `Vue Inspector переехал на ${targetOrigin}\n\nЕсли этот сайт сохранён у вас в закладках, замените его на новый адрес.`,
    },
  }
}

const PICK_TEXTS = 'var t = /^ru\\b/i.test(navigator.language || "") ? texts.ru : texts.en;'

function loaderShim(targetOrigin: string): string {
  return `// Vue Inspector moved to ${targetOrigin}: bookmarklets saved from GitHub Pages load it from there.
(function () {
  var base = '${targetOrigin}';
  var texts = ${JSON.stringify(dialogTexts(targetOrigin))};
  ${PICK_TEXTS}
  if (window.confirm(t.bookmark)) {
    var url = base + '/#installation';
    var tab = null;
    try { tab = window.open(url, '_blank'); } catch (e) {}
    if (tab) tab.opener = null;
    else window.prompt(t.copy, url);
  }
  window.__VUE_INSPECTOR_CONFIG__ = { baseURL: base };
  var s = document.createElement('script');
  s.src = base + '/loader.js';
  s.onerror = function () { alert('Vue Inspector: Failed to load from ' + base); };
  document.head.appendChild(s);
})();
`
}

function redirectPage(targetOrigin: string, repoPrefix: string): string {
  const prefixPattern = `^\\/${repoPrefix}(?=\\/|$)`
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Vue Inspector has moved</title>
  <meta name="robots" content="noindex">
  <link rel="canonical" href="${targetOrigin}/">
  <script>
    (function () {
      var texts = ${JSON.stringify(dialogTexts(targetOrigin))};
      ${PICK_TEXTS}
      if (window.top === window) window.alert(t.site);
      var path = location.pathname.replace(/${prefixPattern}/, '') || '/';
      location.replace('${targetOrigin}' + path + location.search + location.hash);
    })();
  </script>
  <meta http-equiv="refresh" content="0; url=${targetOrigin}/">
</head>
<body>
  <p>Vue Inspector has moved to <a href="${targetOrigin}/">${targetOrigin}</a>.</p>
</body>
</html>
`
}

export function writeGithubPagesRedirect(opts: {
  siteDir: string
  outDir: string
  targetOrigin: string
  repoPrefix: string
}): void {
  rmSync(opts.outDir, { recursive: true, force: true })
  mkdirSync(opts.outDir, { recursive: true })
  // Jekyll skips `_*.js` files (Rollup `_commonjsHelpers-….js`), which breaks injected_ui with 404.
  writeFileSync(join(opts.outDir, '.nojekyll'), '', 'utf-8')

  for (const entry of RUNTIME_ENTRIES) {
    const src = join(opts.siteDir, entry)
    if (existsSync(src)) cpSync(src, join(opts.outDir, entry), { recursive: true, force: true })
  }

  const page = redirectPage(opts.targetOrigin, opts.repoPrefix)
  writeFileSync(join(opts.outDir, 'index.html'), page, 'utf-8')
  writeFileSync(join(opts.outDir, '404.html'), page, 'utf-8')

  const shim = loaderShim(opts.targetOrigin)
  writeFileSync(join(opts.outDir, 'loader.js'), shim, 'utf-8')
  mkdirSync(join(opts.outDir, 'standalone'), { recursive: true })
  writeFileSync(join(opts.outDir, 'standalone', 'loader.js'), shim, 'utf-8')
}

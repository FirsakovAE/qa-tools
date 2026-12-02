/** Same bookmarklet the monolithic page installed: drag the link onto the bookmarks bar. */
export function createBookmarkletHref(): string {
  const baseURL = new URL('.', location.href).href.replace(/\/$/, '').replace(/'/g, '')
  const code =
    "(function(){if(window.__VUE_INSPECTOR_INITIALIZED__)return;var b='" +
    baseURL +
    "';window.__VUE_INSPECTOR_CONFIG__={baseURL:b};window.__VUE_INSPECTOR_INITIALIZED__=true;var s=document.createElement('script');s.src=b+'/loader.js';s.onerror=function(){alert('Vue Inspector: Failed to load from '+b)};document.head.appendChild(s);})();"
  return 'javascript:' + encodeURIComponent(code)
}

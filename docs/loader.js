// Vue Inspector moved to https://vue-inspector.pages.dev: bookmarklets saved from GitHub Pages load it from there.
(function () {
  var base = 'https://vue-inspector.pages.dev';
  var texts = {"en":{"bookmark":"Vue Inspector has moved to https://vue-inspector.pages.dev\n\nThis bookmark still uses the old address (GitHub Pages), which will stop working soon.\n\nOK: open the new site and drag the updated bookmark to the bookmarks bar.\nCancel: continue without updating.","copy":"Copy the new address of Vue Inspector:","site":"Vue Inspector has moved to https://vue-inspector.pages.dev\n\nIf you saved this site in bookmarks, update it to the new address."},"ru":{"bookmark":"Vue Inspector переехал на https://vue-inspector.pages.dev\n\nЭта закладка ведёт на старый адрес (GitHub Pages), он скоро перестанет работать.\n\nOK: открыть новый сайт и перетащить обновлённую закладку на панель закладок.\nОтмена: продолжить без обновления.","copy":"Скопируйте новый адрес Vue Inspector:","site":"Vue Inspector переехал на https://vue-inspector.pages.dev\n\nЕсли этот сайт сохранён у вас в закладках, замените его на новый адрес."}};
  var t = /^ru\b/i.test(navigator.language || "") ? texts.ru : texts.en;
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

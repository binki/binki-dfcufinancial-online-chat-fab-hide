// ==UserScript==
// @name binki-dfcufinancial-online-chat-fab-hide
// @version 1.0.0
// @homepageURL https://github.com/binki/binki-dfcufinancial-online-chat-fab-hide
// @description Hide the Glia-powered “salemove” chat box floating action button which covers the Menu button on Android.
// @match https://online.dfcufinancial.com/dfcufinancialonline/uux.aspx
// @require https://github.com/binki/binki-userscript-when-element-query-selector-async/raw/0a9c204bdc304a9e82f1c31d090fdfdf7b554930/binki-userscript-when-element-query-selector-async.js
// ==/UserScript==

(async () => {
  (await whenElementQuerySelectorAsync(document.body, '#salemove')).remove();
})();

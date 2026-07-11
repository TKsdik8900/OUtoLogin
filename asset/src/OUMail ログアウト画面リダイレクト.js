// ==UserScript==
// @name         OUMail ログアウト画面リダイレクト
// @version      1.0.1
// @author       T.K. (Twitter: @TKpolaris28)
// @description  Outlookリダイレクト
// @match        *://login.microsoftonline.com/*logout*
// @run-at       document-start
// ==/UserScript==

(function() {
  'use strict';
  const redirectUrl = 'https://outlook.office365.com/mail/';
  console.log('[Redirect Script] running on:', location.href);

  // 少し待ってからリダイレクト
  setTimeout(() => {
    location.replace(redirectUrl);
  }, 10); // 0.01秒後に実行
})();
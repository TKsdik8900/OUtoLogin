// ==UserScript==
// @name         KOAN メインページリダイレクト
// @version      1.0.1
// @author       T.K. (Twitter: @TKpolaris28)
// @description  KOANメインページからリダイレクト
// @match        https://koan.osaka-u.ac.jp/campusweb/campusportal.do?page=main
// @match        https://koan.osaka-u.ac.jp/campusweb/campusportal.do?page=main&tabId=home
// @run-at       document-start
// ==/UserScript==

(function() {
  'use strict';
  const redirectUrl = 'https://koan.osaka-u.ac.jp/campusweb/campusportal.do?page=main&tabId=rs';
  console.log('[Redirect Script] running on:', location.href);

  // 少し待ってからリダイレクト
  setTimeout(() => {
    location.replace(redirectUrl);
  }, 10); // 0.01秒後に実行
})();
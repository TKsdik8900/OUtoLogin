// ==UserScript==
// @name         CLE メインページリダイレクト
// @version      1.0.1
// @author       T.K. (Twitter: @TKpolaris28)
// @description  CLEメインページからリダイレクト
// @match        https://www.cle.osaka-u.ac.jp/ultra/institution-page
// @match        https://www.cle.osaka-u.ac.jp/ultra/
// @run-at       document-start
// ==/UserScript==

(function() {
  'use strict';
  const redirectUrl = 'https://www.cle.osaka-u.ac.jp/ultra/course';
  console.log('[Redirect Script] running on:', location.href);

  // 少し待ってからリダイレクト
  setTimeout(() => {
    location.replace(redirectUrl);
  }, 10); // 0.01秒後に実行
})();
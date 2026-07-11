// ==UserScript==
// @name        CLE ログインボタン自動クリック
// @description CLE
// @version     1.0.1
// @author      T.K. (Twitter: @TKpolaris28)
// @include     https://www.cle.osaka-u.ac.jp/*
// ==/UserScript==

setTimeout(() => {
  const btn = document.getElementById("loginsaml");
  if (btn) btn.click();
}, 10); // 0.01秒待ってからクリック
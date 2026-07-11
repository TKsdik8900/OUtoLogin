// ==UserScript==
// @name        阪大認証 自動ログイン
// @description 大阪大学 全学 IT 認証基盤サービス
// @version     1.0.1
// @author      T.K. (Twitter: @TKpolaris28)
// @include     https://ou-idp.auth.osaka-u.ac.jp/*
// ==/UserScript==

function fillWhenReady() {
  let userIdField = document.getElementById("USER_ID");
  let passwordField = document.getElementById("USER_PASSWORD");

  if (userIdField && passwordField) {
    userIdField.value = "YOUR_ID_HERE";
    passwordField.value = "YOUR_PASSWORD_HERE";
    // 少し待ってからログイン
      setTimeout(() => {
        if (typeof LoginSubmit === "function") {
          LoginSubmit('ログイン');
        }
      }, 10);
  } else {
    setTimeout(fillWhenReady, 10); // 0.01秒ごとに再試行
  }
}
fillWhenReady();
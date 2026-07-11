chrome.storage.local.get([
  'waitTime', 'userId', 'password',
  'enableOutlook', 'enableKoanExtend', 'enableKoanRedirect',
  'enableCleClick', 'enableCleRedirect', 'enableAuthLogin'
], (items) => {
  const waitTime = items.waitTime || 10;
  const currentUrl = location.href;

  // 1. Outlookログアウト画面からリダイレクト
  if (items.enableOutlook !== false && currentUrl.startsWith('https://login.microsoftonline.com/common/oauth2/v2.0/logout')) {
    (function() {
      'use strict';
      const redirectUrl = 'https://outlook.office365.com/mail/';
      console.log('[Redirect Script] running on:', location.href);

      // 少し待ってからリダイレクト
      setTimeout(() => {
        location.replace(redirectUrl);
      }, waitTime); // 設定画面の待機時間(waitTime)で実行
    })();
  }

  // KOAN関連
  if (currentUrl.startsWith('https://koan.osaka-u.ac.jp/')) {
    // 2. セッション自動延長
    if (items.enableKoanExtend !== false) {
      (function() {
        'use strict';

        const script = document.createElement('script');
        script.src = chrome.runtime.getURL('inject.js');
        
        script.onload = function() {
          this.remove(); // 読み込み終わったらタグ自体は消しとく
        };
        
        (document.head || document.documentElement).appendChild(script);
      })();
    }

    // 3. メインページリダイレクト
    if (items.enableKoanRedirect !== false && (currentUrl.includes('page=main&tabId=home') || currentUrl.endsWith('page=main'))) {
      setTimeout(() => { location.replace('https://koan.osaka-u.ac.jp/campusweb/campusportal.do?page=main&tabId=rs'); }, waitTime);
    }
  }

  // CLE関連
  if (currentUrl.startsWith('https://www.cle.osaka-u.ac.jp/')) {
    // 4. メインページリダイレクト
    if (items.enableCleRedirect !== false && (currentUrl.includes('/ultra/institution-page') || currentUrl.endsWith('/ultra') || currentUrl.endsWith('/ultra/'))) {
      setTimeout(() => { location.replace('https://www.cle.osaka-u.ac.jp/ultra/course'); }, waitTime);
    } 
    // 5. ログインボタンクリック
    else if (items.enableCleClick !== false) {
      setTimeout(() => {
        const btn = document.getElementById("loginsaml");
        if (btn) btn.click();
      }, waitTime);
    }
  }

  // 6. 阪大認証自動ログイン
  if (items.enableAuthLogin !== false && currentUrl.startsWith('https://ou-idp.auth.osaka-u.ac.jp/')) {
    const userId = items.userId;
    const password = items.password;
    if (!userId || !password) return;

    const autoLogin = () => {
      let uField = document.getElementById("USER_ID");
      let pField = document.getElementById("USER_PASSWORD");
      let btn = document.querySelector('input[name="cmdForm.Submit"]');

      if (uField && pField && btn) {
        // 値を入力
        uField.value = userId;
        pField.value = password;

        // イベントを発火させてシステムに認識させる
        uField.dispatchEvent(new Event('input', { bubbles: true }));
        uField.dispatchEvent(new Event('change', { bubbles: true }));
        pField.dispatchEvent(new Event('input', { bubbles: true }));
        pField.dispatchEvent(new Event('change', { bubbles: true }));

        // 待機時間後にクリック
        setTimeout(() => { btn.click(); }, waitTime);
      } else {
        setTimeout(autoLogin, 100);
      }
    };
    
    // ページの読み込み完了を待ってから実行
    if (document.readyState === 'complete') {
      autoLogin();
    } else {
      window.addEventListener('load', autoLogin);
    }
  }
});
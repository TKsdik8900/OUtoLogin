chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    // インストール時に設定画面を自動で開く
    chrome.runtime.openOptionsPage();
  }
});
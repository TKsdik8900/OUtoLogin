const features = [
  'enableAuthLogin', 'enableCleClick', 'enableCleRedirect',
  'enableKoanExtend', 'enableKoanRedirect', 'enableOutlook'
];

// --- メッセージ表示ロジック ---
function showMessage() {
  const popup = document.getElementById('status-popup');
  popup.classList.add('show'); // パッと表示
  
  setTimeout(() => {
    popup.classList.remove('show'); // 0.8秒くらいでうっすら消える
  }, 1500);
}

// --- チュートリアルロジック ---
let currentPage = 1;
const overlay = document.getElementById('tutorial-overlay');
const pages = document.querySelectorAll('.tutorial-page');
const dots = document.querySelectorAll('.dot');
const nextBtn = document.getElementById('nextPage');
const prevBtn = document.getElementById('prevPage');
const finishBtn = document.getElementById('finishTutorial');

function updateTutorial() {
  pages.forEach(p => p.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));
  
  document.querySelector(`.tutorial-page[data-page="${currentPage}"]`).classList.add('active');
  dots[currentPage - 1].classList.add('active');

  prevBtn.style.visibility = (currentPage === 1) ? 'hidden' : 'visible';
  
  if (currentPage === 3) {
    nextBtn.style.display = 'none';
    finishBtn.style.display = 'block';
  } else {
    nextBtn.style.display = 'block';
    finishBtn.style.display = 'none';
  }
}

nextBtn.addEventListener('click', () => { currentPage++; updateTutorial(); });
prevBtn.addEventListener('click', () => { currentPage--; updateTutorial(); });

finishBtn.addEventListener('click', () => {
  chrome.storage.local.set({ tutorialComplete: true }, () => {
    overlay.classList.remove('active');
  });
});

// --- 保存ロジック ---
document.getElementById('saveBtn').addEventListener('click', () => {
  const settings = {
    userId: document.getElementById('userId').value,
    password: document.getElementById('password').value,
    waitTime: parseInt(document.getElementById('waitTime').value, 10) || 10
  };

  features.forEach(id => {
    settings[id] = document.getElementById(id).checked;
  });

  chrome.storage.local.set(settings, () => {
    showMessage();
  });
});

// --- 初期化ロード ---
document.addEventListener('DOMContentLoaded', () => {
  chrome.storage.local.get(['userId', 'password', 'waitTime', 'tutorialComplete', ...features], (items) => {
    
    // チュートリアル表示判定
    if (!items.tutorialComplete) {
      overlay.classList.add('active');
    }

    // 値の復元（デフォルト値の考慮）
    if (items.userId) document.getElementById('userId').value = items.userId;
    if (items.password) document.getElementById('password').value = items.password;
    
    // 待機時間（未設定なら10）
    document.getElementById('waitTime').value = (items.waitTime !== undefined) ? items.waitTime : 10;
    
    // 各機能（未設定ならfalse）
    features.forEach(id => {
      document.getElementById(id).checked = items[id] === true;
    });
  });
});
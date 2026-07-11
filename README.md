# OUtoLogin - 阪大システム自動化ツール
KOAN や CLE、Outlook などのログイン・リダイレクトを自動化します。

<img width="557" alt="設定画面" src="https://github.com/user-attachments/assets/6d3980d7-0c89-494e-adcc-cd5871b887e5" />

## Overview, Features & Notice
<a href="https://chromewebstore.google.com/detail/mnfjlimnjlmnobkebklbikjabpklkogp">拡張機能のページ</a>を参照。
## Installation
通常の拡張機能と同様に、Chrome ウェブストアからインストールしてください。
## Usage
1. インストールが完了すると自動的に設定画面が開きますので、画面上の指示をお読みください。
2. 画面左側の「アカウント情報」の欄に大阪大学個人 ID とパスワードを入力し、画面右側の「有効にする機能」から使いたい機能を選択してください。
3. 左下の「設定を保存」をクリックしてください。
## Q&A
### 入力された個人 ID とパスワードの保存先は？
この拡張機能はストレージ（chrome.storage.local）を利用しているため、chrome.storage に保存されています。このうち、ID とパスワードに当たるキー（Key）はそれぞれ「userId」と「password」です。これらの値（Value）を参照するには、<code>DevTools > Application > Storage > Extension Storage > OUtoLogin - 阪大システム自動化ツール</code> から、対応する値を確認してください。
## Repository
```
asset/
  materials/  # ウェブストアに公開する時につくった素材
  src/        # content.js のもとになった諸々のソースコード
Extension/    # 各 Release ごとの拡張機能の梱包
README.md
```
## How to Use on a Smartphone
この拡張機能は PC 向けですが、スマートフォンでも使用は可能です。iOS の場合は導入がやや面倒ですが、<code>... > asset > src</code> にあるスクリプトをダウンロードすることで iPhone などでも使用できます。
### iOS (Safari)
iOS ではデフォルトブラウザである Safari の拡張機能として、カスタム CSS や JS を導入できる「<a href="https://apps.apple.com/jp/app/userscripts/id1463298887">Userscripts</a>」がありますので、この拡張機能を活用します。
1. <code>... > asset > src</code> から、スマホで使いたいスクリプトをダウンロードしてください。
2. <code>阪大認証 自動ログイン.js</code> を使いたい場合は、当該スクリプト内の <code>YOUR_ID_HERE</code> および <code>YOUR_PASSWORD_HERE</code> を、それぞれ自分の大阪大学個人 ID とパスワードで置き換えてください。
3. <a href="https://apps.apple.com/jp/app/userscripts/id1463298887">Userscripts</a> をインストールしてください。
4. Userscripts を開き、「Set Userscripts Directory」を押してスクリプトを格納するディレクトリを選択してください。
5. Safari を開き、拡張機能を有効にしてください。
6. さきほどダウンロードしたスクリプトを、手順4で選択したディレクトリに移動させてください。
7. Safari を再起動してください。
### Android
モバイル版の Google Chrome の場合、拡張機能を使うことができないため、ユーザースクリプトを自動実行する方法はありません。そのため、Android では Chromium ベースで Chrome 拡張機能に対応している <a href="https://play.google.com/store/apps/details?id=com.microsoft.emmx">Microsoft Edge</a> や Kiwi Browser、あるいは <a href="https://play.google.com/store/apps/details?id=org.mozilla.firefox">Firefox</a> にブラウザを変更したうえで、この拡張機能を利用してください。

なお、カスタム JS を導入できる「Tampermonkey」（<a href="https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo">Chromium</a>, <a href="https://addons.mozilla.org/ja/android/addon/tampermonkey/">Firefox</a>）を活用することもできます。導入方法は通常の PC 版の Tampermonkey と同様なので、ここでは割愛します。この場合は、iOS（手段1・2）と同じく、まず使いたい JS ファイルをダウンロードして中身をコピーし、<code>阪大認証 自動ログイン.js</code> を使いたい場合はスクリプト内部のコードを各自で置き換えてください。
## License
ほぼほぼ AI に放り投げただけなので、パブリックドメインです。どこか別のツールに組み込むなら、何かしら Attribution を表示してもらえると気持ち的には嬉しいですが、お任せします。煮るなり焼くなりご自由にどうぞ。
## Author
T.K. (Twitter: <a href="https://x.com/TKpolaris28">@TKpolaris28</a>); supported by Gemini 3.5 Flash.
## References
* <a href="https://chromewebstore.google.com/detail/mnfjlimnjlmnobkebklbikjabpklkogp?utm_source=item-share-cb">OUtoLogin - 阪大システム自動化ツール</a> - Chrome ウェブストア

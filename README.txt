AI 聖經 PWA

A. 上架（GitHub Pages）
  1. github.com 建立 Public 儲存庫，例如 bible-ai。
  2. 上傳 index.html、config.js、sw.js、manifest.json、icon.png、icon-180.png。
  3. Settings > Pages > Deploy from a branch > main /(root) > Save。
   網址：https://你的帳號.github.io/bible-ai/
   到這裡就能用測試模式（貼自己的金鑰：aistudio.google.com/apikey）。

B0. 推薦：金鑰放後台（Cloudflare Worker）
  請看 worker/設定說明.txt（完整步驟），再修改 config.js 的 workerUrl。

B. 開啟多人模式（Firebase 方式，另一種選擇）
  1. console.firebase.google.com 建立專案（免費 Spark 方案，不要升級）。
  2. AI Services > AI Logic > Get started > 選 Gemini Developer API。
  3. 註冊 Web app，複製 firebaseConfig。
  4. 依畫面設定 App Check（reCAPTCHA Enterprise），
     網域填 你的帳號.github.io（不要加 localhost），取得 site key。
  5. 編輯 config.js：
       export const firebaseConfig = { ...貼上的內容... };
       export const recaptchaSiteKey = '你的 site key';
  6. 上傳新的 config.js。

C. 使用
  iPhone：Safari 開網址 > 分享 > 加入主畫面。
  電腦：用瀏覽器開網址。

D. 收藏同步（手機、電腦共用同一份收藏）
  使用和 AI 代理同一個 Cloudflare Worker，資料存在 Cloudflare KV。
  只有「收藏」會同步；閱讀位置、譯本、主題等設定仍各自存在各裝置。

  1. Cloudflare 後台 > Storage & Databases > KV > Create a namespace，
     例如命名為 bible-sync。
  2. 開啟 AI 聖經的 Worker > Settings > Bindings > Add > KV namespace：
     變數名稱填 SYNC，選擇剛才建立的 namespace（Production 環境一定要加）。
  3. 把新版 worker/worker.js 貼回 Worker 編輯器並 Deploy。
     （原本的 GEMINI_KEY、PASSCODES、ALLOWED_ORIGIN 不用改。）
  4. 上傳新版 index.html、sw.js、config.js，並確認 config.js 的 workerUrl 有值。
  5. 手機與電腦開啟網站 > 設定 > 收藏同步：
     - 第一台裝置按「產生同步碼並啟用」，複製顯示的同步碼。
     - 第二台裝置輸入同一組同步碼，按「啟用同步」。
     - 兩邊既有的收藏會自動合併；之後新增或取消收藏都會自動同步。
       （同一節以最後一次操作為準，所以在一台取消，另一台也會跟著取消。）

  注意：
  - 同步碼等於收藏的密碼，請勿公開；每個人用自己的同步碼，不要多人共用一組。
  - 停用同步只會清除該裝置的同步設定，本機收藏不會被刪除。
  - 離線時仍可新增／取消收藏，恢復連線後會自動補同步。

限制
  所有人共用同一份免費額度。
  Gemini 使用條款：不可提供給 18 歲以下；提供給歐洲經濟區、英國、瑞士使用者須用付費服務。
  免費層的提問與回覆會被 Google 用於改進產品。

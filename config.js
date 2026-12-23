// 多人使用：把 Firebase 的設定貼在這裡（見 README.txt）。
// 保持 null 時為測試模式，每個人要貼自己的 Gemini API 金鑰。
// 注意：不要把 Gemini API 金鑰寫在這個檔案。
export const firebaseConfig = null;
export const recaptchaSiteKey = '';

// 使用 Cloudflare Worker（金鑰放後台）：貼上 Worker 網址，例如
// export const workerUrl = 'https://ai-bible.你的子網域.workers.dev';
// 留空則回到「每人自貼金鑰」模式。
// 收藏同步也會用同一個 Worker（POST  workerUrl + '/sync'），需要在 Worker 綁定 KV 名稱空間 SYNC（見 README.txt）。
export const workerUrl = 'https://bible-ai.syshiu7413.workers.dev
';

# 米米學 IT（mikechan.net）

米米視角小站：機器部學徒成長日記（專注智能終端＋TP-Link 商用網絡／監控機器），同 [Candy 信箱](https://candyso.com) 聯動互 link。
純 HTML/CSS/JS，無 build step，任何靜態 hosting 都得。

## 頁面
- `index.html` — 米米 hero、最新日記、漫畫精選、去 Candy 信箱投稿 CTA
- `machines.html` — 米米睇機：智能終端＋TP-Link 商用產品線介紹（資料來自 mmtechhk.com，link 去官網）
- `diary.html` — 成長日記（內容喺 `js/data.js` 嘅 `DIARY`，加新篇喺陣列最前加一項）
- `comics.html` — 米米出現嘅漫畫（p1 圖，撳入去 candyso.com 睇全話；清單喺 `js/data.js` 嘅 `COMICS`）
- `about.html` — 米米介紹、Candy 關係、MM Technology Limited

## 部署步驟（等批准先做）
1. 將成個 folder 推上 GitHub repo（或直接上載去現有 server）。
2. GitHub Pages：Settings → Pages → Deploy from a branch → `main` / (root)。
3. Custom domain 填 `mikechan.net`（repo 內已有 `CNAME` 檔）。
4. DNS：apex A records 指去 GitHub Pages（185.199.108.153 / 185.199.109.153 / 185.199.110.153 / 185.199.111.153），`www` CNAME 指去 `<github-user>.github.io`。
5. DNS 生效後喺 Pages 設定開 Enforce HTTPS。
6. 如用自己 server（同 candyso.com 一樣）：將 folder 內容放去 web root，CNAME 檔可忽略，確保 HTTPS 證書包 mikechan.net。

## 注意
- 漫畫全話唔複製過嚟，只用 p1 圖 link 去 candyso.com，避免兩邊內容重複同更新唔同步。
- 新增漫畫時，喺 `js/data.js` 加一項並放 p1 圖入 `assets/comics/`。

## 故事設定（連載用）
- Candy 上把位：靚靚、叻、永遠 sure win，輕鬆救場，唔鬧人。
- 米米下把位：暗戀 Candy，成日想表現又成日做錯事，永遠冇一樣嘢做得好；但真心努力、惹人憐愛，唔好寫到討厭。
- 米米專注機器（售賣機、智能櫃、排隊叫號機、客製終端、Omada／VIGI／PTZ／戶外 AP）；Candy 全能。
- 每集結構：米米想表現 → 搞錯機器 → Candy 救場 → 米米學到機器知識＋心動收尾。
- 產品資料只可用 mmtechhk.com 寫明嘅，唔好作規格／價錢。
- 文案輕鬆搞笑，唔好過火，適合公司宣傳。詳見 story.html。

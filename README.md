# D2R 攻略網 — 暗黑破壞神 II：獄火重生

> Diablo II: Resurrected 完整中文／英文攻略資料庫（含《術士君臨 Reign of the Warlock》與 Patch 3.4）

## ✨ 特色

- 🎮 **33 顆完整符文** — El #1 → Zod #33，完整區分武器／防具／盾牌三部位效果、方塊升級路徑與關聯符文之語彈窗查詢
- ⚔️ **98 組全符文之語** — 收錄 78 經典 LoD + Patch 2.4 / 2.6 +《術士君臨 RotW》5 組新符文之語 + Patch 3.4 重製版 *Eternity 永恆*，支援孔數／底材／版本／符文反查篩選
- 🧮 **我的符文配裝計算機** — 勾選倉庫現有符文，即時計算「可直接製作」與「只差 1 顆符文」的目標（自動存於 `localStorage`）
- 🏆 **Chronicle 編年史收集追蹤** — 勾選已收集的符文與符文之語，即時顯示收集進度條與「僅顯示未收集」篩選
- 🧪 **赫拉迪姆方塊配方** — 33 符文升級總表、裝備打洞、暗金／套裝升級、手工項鍊與《術士君臨》甦醒破免板公式
- 📊 **8 職業檔位表 & 2026 新制導覽** — 含第 8 職業「術士」的 FCR / FHR / FBR 幀數表、巨像先祖 6 顆傳奇珠寶與新系統介紹
- 🌐 **雙語即時切換 & 快捷鍵** — 完整繁體中文／English 切換，支援 `/` 或 `Ctrl+K` 快速聚焦搜尋

## 🛠️ 技術棧

- **Vue 3.5+** — Composition API + `<script setup>` (`defineModel`, `useId`, `useTemplateRef`, Reactive Props Destructure)
- **Vite 6** — 極速開發體驗
- **Modern CSS** — 2026 Dark Gothic Bento 設計系統（`oklch` 色票、毛玻璃層次、無障礙對比與 `prefers-reduced-motion` 支援）

## 🚀 本地開發

```bash
npm install
npm run dev
```

## 📦 建置部署

```bash
npm run build
npm run preview   # 本地預覽建置結果
```

## 🌐 GitHub Pages 部署

Push 到 `main` 分支即透過 `.github/workflows/deploy.yml` 自動部署，或手動執行：

```bash
npm run deploy
```

## 📄 授權

遊戲內容與商標版權歸 Blizzard Entertainment 所有。本站為粉絲製作的非官方開源攻略。

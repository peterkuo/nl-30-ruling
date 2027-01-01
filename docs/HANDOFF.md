# nl-30-ruling 接手紀錄

## 專案定位與地區標記
- **產品名稱**：NL 30% Ruling Net Calc（荷蘭 30%（27%）外派減稅試算）
- **Slug / 預期 Repo**：`nl-30-ruling` / `peterkuo/nl-30-ruling`
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`NL`**（Netherlands，公開清單 `webApps` 標記 `data-region="NL"`）。
- **語系政策**：Beta 期產品內文 UI 提供 `nl` + `en`（其餘首選語系回退 `en`）；`tools/directory-names.json` 已填齊全 18 語系簡短名稱並附荷蘭地區標示。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首純文字顯示 `v001 · Beta by TaiOne`）。

## 預覽編號與離線單檔
- 已執行 `node tools/icons.mjs` 產生圖示、`node tools/prepare-preview.mjs` 確認 `v001` 並產出零 CDN 單檔 `offline.html`。
- 雙導流按鈕：`#moreApps`（固定指向 `https://peterkuo.github.io/webApps/`，無參數）置於「？」彈窗底部 `#feedback` 旁；分享按鈕（`#shareBtn`）依 R053 置於主頁結果區。`offline.html` 保留兩組白名單外部連結並包含完整 MIT License。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs nl-30-ruling --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs nl-30-ruling
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **本機 Git**：已初始化獨立 `main` 分支並完成乾淨本機提交（`git status --porcelain` 為空）。
- **待辦狀態**：**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**（依產線 GH 單線發布解耦規範，本開發對話不執行 `gh repo create` 或 `git push`）。
- **預計 Pages 正式網址**：`https://peterkuo.github.io/nl-30-ruling/`（公開清單 `webApps` 標記 `data-region="NL"`、`Beta`）。
- **Local 測試清單**：已透過 `catalog.mjs --add nl-30-ruling "NL 30% Ruling Net Calc"` 登記至 `webapp-kit/catalog.local`。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 `icons/app-180.png`、`192.png`、`512.png`）
- `node tools/prepare-preview.mjs`：PASS（`Preview v001`，產出 `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含 `calc.js` 門檻不足／部分適用／全額適用／WNT 上限／2027 27%／免門檻公式單元測試、`(A)` 類 `nl`+`en` 語系回退、18 語系 `directory-names.json`、離線單檔精確白名單與 SW 一致性）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs nl-30-ruling --strict`：PASS（0 error, 0 warn）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs nl-30-ruling`（於 `concurrency-gate` `--max 3` 槽位保護下執行並立即釋放）：PASS（5/5 gates）
- 無頭 Edge 深度互動與 Hit-Test（`1280x800` 與 `390x844`、`en`/`nl`、2027 切換、薪資微調、Reset+Undo、`?` 彈窗 `#moreApps` 檢查、`file://offline.html`）：ALL PASS（0 錯誤、0 溢位、0 遮擋、按鈕全數 ≥ 44×44px）

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律／稅務／薪資意見」。
- 模型依據 Belastingdienst 2025–2026 Box 1 級距、*Algemene heffingskorting*、*Arbeidskorting*、WNT Balkenende-norm（2025 `€246,000`／2026 `€262,000`）、最低應稅薪資門檻（2025 `€46,660` 一般／`€35,468` 30 歲以下碩士；2026 `€48,013` 一般／`€36,497` 30 歲以下碩士；研究員／醫師免門檻）與 2027 年 27% 過渡模擬。

## 已知限制與下一步
- 不含雇員退休金提撥（pensioenpremie）、健保（Zvw）與 Box 2/3 資產，亦不含 2023 年 12 月前適用者之過渡條款個別認定。
- 下一步由 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`；日後轉正式版（移除 `Beta`）前須補齊 18 語系 UI（或登記正式豁免）並通過 5 角色黑盒假人驗貨（Persona QA）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T21:04:36.596Z
- **GitHub 儲存庫**：https://github.com/peterkuo/nl-30-ruling（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/nl-30-ruling/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs nl-30-ruling --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。

## v004 T3-LOW 法規修復與 `calculator-kit v1.2` 升級（2027-01-01）
- **測試範圍設定**：[tools/test-profile.json](../tools/test-profile.json)（已確認 `v004`）。
- **法規規格書**：[docs/LAW-SPEC.md](./LAW-SPEC.md)（狀態 `R0-VERIFIED`，Section 5 歸零）。
- **關鍵修復**：修正 2026 部分 30% 減稅下限多加 €1 之誤差（€60,000 標準年薪免稅額正確為 `€11,987.00`、應稅薪資 `€48,013.00`），升級至 `calculator-kit v1.2`（`v1.1.0-shell`）單一真相源 `tools/calculator-kit/descriptor.json`（BigInt 整數歐分 `HALF_UP`），補齊 34 組獨立手算 Oracle、`en` / `nl` / `zh-TW` 三語介面與 CSV/A4 列印。

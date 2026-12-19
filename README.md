# 進階英文期末衝刺站 · Unit 7–8

Advanced English 期末考（2026/12/21 週一 16:10–17:20）互動複習網站。
範圍：Unit 7 *Cities and Communities*、Unit 8 *Lifestyle Choices* ＋ 老師 12/19 上課洩題的 16 組選項。

## 內容

- **學習路徑（13 步 / 4 階段）**：固定順序 暖身（老師洩題）→ Unit 7 → Unit 8 → 單字＋模考＋錯題，
  每一步自動依實際進度打勾（讀完教材、刷題正確率 ≥ 80%、單字卡看過 60 張、模考交卷、錯題清 0），首頁與「路徑」頁都只顯示「下一步」。
- **教材 15 頁**：老師洩題 16 組選項解析、7A–7F、8A–8F、Career Skills 3（Critical Thinking）。
- **單字卡 220 張**（43 張★老師洩題）：Leitner 盒 spaced repetition、發音（Web Speech API）、鍵盤 1/2/3。
- **題庫 294 題**：單字 136／片語 47／文法 61／字族 24／課文理解 26；其中★老師洩題 68 題。
  選項順序在建置時打亂並讓正解平均分布在 A–D；答錯馬上看中文解析，答錯自動進錯題本，答對兩次自動移除。
- **模考**：40 題（14 題★＋26 題單元題）、25 分鐘倒數、交卷後才有分數與全題解析。
- **我的**：錯題本、模考紀錄、單字進度、備份／清除。
- 固定淺色（米色紙張、朱紅點綴），不跟隨系統深色；手機版；進度存在 localStorage（key `ae78_v1`）。

## 檔案

```
content_vocab.py     單字卡、詞族表、片語動詞表
content_sections.py  教材 15 頁（blocks）
content_quiz.py      題庫 294 題
build.py             產生 js/data.js、index.html（版本字串自動更新）
index.template.html  外殼
assets/style.css     樣式
js/app.js            路由、單字卡、刷題、模考、錯題本
```

重新建置：`python3 build.py`（stdlib only）。

## 資料來源

- 課本照片（`期末英文` 資料夾，31 張）：Unit 7 pp.95–108、Unit 8 pp.113–126。
- 老師 2026/12/19 上課口述的單字／選項清單（使用者提供）。
- 註：老師筆記「cut down of」為筆誤，正確是 **cut down on**；課本 8B 圖表第 2 題（amount of fat）與 7B 第 2 題（Tokyo = less attractive）課本上手圈答案是錯的，網站已標註。

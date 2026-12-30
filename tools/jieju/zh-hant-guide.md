# 解句 JieJu · 本地優先的 PDF 與 EPUB 日語閱讀器

用解句開啟 PDF 或 EPUB。選中一句日語，就能在書頁旁檢視假名、譯文和語法。遇到想記住的詞，連同原句一起收藏。

- [JieJu](https://zhouyeyu.com/tools/jieju/zh-hant.html)
- [GitHub](https://github.com/zhouyeyu/JieJu)
- [v0.0.1 · 開發預覽](https://github.com/zhouyeyu/JieJu/releases/tag/v0.0.1) · JieJu-0.0.1-macOS-arm64.dmg
- macOS 14+ · Apple Silicon · Apache-2.0

## 如何使用

1. 讀原文 — 開啟含文字層的 PDF 或可重排的 EPUB。日文漢字可以加上假名，選中文字時不會連注音一起復制。
2. 看句子 — 先讀選區的譯文，再展開結構和語法。選詞、短語或整句，得到的解釋也不同。
3. 帶走語境 — 收藏生詞和當時的意思。溫習時從卡片回到原文，再讀一遍它出現的那一頁。

## 安裝前須知

Apple 晶片 Mac 可在發行頁下載開發預覽 DMG，並用同頁的 .sha256 檔案核對。原始碼建置需要 macOS 14 以上和 Xcode 16 以上。使用本地解析還要單獨安裝 Ollama 和模型。

v0.0.1 只有臨時簽署，未經 Apple 公證。系統可能阻止開啟，請保留系統安全保護。Windows 版需按開發指南自行建置。

## 常見問題

### 閱讀時會上傳整本書嗎？

預設連線本機 Ollama，解析只使用選區和有限上下文。主動改用遠端 OpenAI 相容服務時，這些文字會傳送到你填寫的服務地址。

### 掃描版 PDF 和 Windows 能用嗎？

PDF 需要可選中的文字層。Windows 屬於開發預覽，EPUB 可以分頁閱讀，PDF 體驗仍在完善。

### 為什麼開啟了書卻沒有 AI 解釋？

安裝包不附帶 Ollama 或模型。先啟動服務，安裝模型，在解句設定中測試連線。專案提供的一個模型示例是 qwen2.5:1.5b-instruct。

- [README](https://github.com/zhouyeyu/JieJu#readme)
- [Windows 開發指南](https://github.com/zhouyeyu/JieJu/blob/main/Apps/Windows/README.md)
- [建置指南](https://github.com/zhouyeyu/JieJu/blob/main/Docs/BUILDING.md)
- [隱私說明](https://github.com/zhouyeyu/JieJu/blob/main/PRIVACY.md)

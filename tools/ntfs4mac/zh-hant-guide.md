# NTFS4Mac · Mac 上的 NTFS 硬碟讀寫掛載工具

用 NTFS4Mac 找到接入的行動硬碟，核對卷名和容量，再把唯讀卷宗重新掛載為可讀寫。可以在Finder裡操作，也可以用命令列。

- [NTFS4Mac](https://zhouyeyu.com/tools/ntfs4mac/zh-hant.html)
- [GitHub](https://github.com/zhouyeyu/NTFS4Mac)
- [v1.0.0 · 正式版](https://github.com/zhouyeyu/NTFS4Mac/releases/tag/v1.0.0) · NTFS4Mac-1.0.0.dmg
- macOS 14+ · fuse-t · MIT

## 如何使用

1. 確認依賴 — 按專案說明準備 fuse-t 與 ntfs-3g。先核對 macOS 版本、元件來源和需要的權限。
2. 檢視卷宗 — 接入行動硬碟，對照卷名、容量與裝置標識，確認是要操作的 NTFS 卷宗。先備份重要內容。
3. 切換讀寫 — 關閉正在使用磁碟檔案的程式，確認後再切換讀寫。完成後在Finder中安全推出裝置。

## 安裝前須知

從發行頁取得 DMG。按倉庫文件準備依賴，將應用拖入「應用程式」。命令列工具另按 README 安裝，下面兩條命令只查詢裝置和掛載狀態。

專案標明測試環境為 macOS 26，部分較早版本未經完整測試。讀寫操作會影響真實資料。若磁碟異常、加密或休眠狀態未解除，先停止寫入並檢查磁碟。

## 常見問題

### 只下載 DMG 可以直接讀寫嗎？

還需要 fuse-t 和 ntfs-3g。請按倉庫說明核對元件和授權，確認你的系統支援後再掛載。

### 頁面上的按鈕能控制本機硬碟嗎？

不能。互動預覽使用虛構裝置演示狀態變化，不讀取本機檔案，不會掛載或修改磁碟。

### 如何判斷當前是否可寫？

在應用裡檢視選中的卷是否標記為 RW，也可以用 ntfs-cli status 檢視掛載狀態。若仍為唯讀，不要強制寫入。

- [README](https://github.com/zhouyeyu/NTFS4Mac#readme)
- [中文說明](https://github.com/zhouyeyu/NTFS4Mac/blob/main/README_CN.md)

# PodSwitch · 雙擊 Option 切換 AirPods 降噪與通透

PodSwitch 在 Mac 選單列裡。連按兩次任意一側的 Option 鍵，在 AirPods 通透和降噪模式之間切換，手不用離開鍵盤。

- [PodSwitch](https://zhouyeyu.com/tools/podswitch/zh-hant.html)
- [GitHub](https://github.com/zhouyeyu/PodSwitch)
- [v1.1.0 · 正式版](https://github.com/zhouyeyu/PodSwitch/releases/tag/v1.1.0) · PodSwitch-1.1.0-universal.zip
- macOS 13+ · Universal · MIT

## 如何使用

1. 接上耳機 — 佩戴支援降噪和通透的 AirPods，並在 Mac 聲音設定中選為當前輸出。
2. 連按兩次 — 按下並鬆開同一側 Option 鍵兩次。預設間隔 350 毫秒，也可以選擇 250 或 500 毫秒。
3. 隨時調整 — 從選單列調整當前模式、啟動項和語言。隱藏選單圖示後，可從 Spotlight 或Finder再次開啟設定。

## 安裝前須知

下載通用 ZIP，解壓縮後將 PodSwitch 拖入「應用程式」。如果正在升級，先退出舊版。校驗檔案和 ZIP 放在同一目錄，再執行下方命令。

使用臨時簽署，未經 Apple 公證。切換功能依賴未公開的 Core Audio 屬性，系統升級和耳機型號可能影響相容性。

## 常見問題

### 如果耳機現在處於自適應模式呢？

在自適應或關閉狀態下，首次雙擊會切到降噪。每次切換都會先讀取裝置當前狀態。

### 需要輔助功能權限嗎？

專案透過修飾鍵狀態和輸入事件計數識別雙擊，不讀取輸入的文字。專案說明寫明無需輔助功能或輸入監控權限。

### 切換失敗時先檢查什麼？

先確認 AirPods 是當前音訊輸出，再檢查快捷鍵是否暫停，嘗試把間隔調到 500 毫秒。部分裝置不提供所需的屬性。

- [README](https://github.com/zhouyeyu/PodSwitch#readme)
- [中文說明](https://github.com/zhouyeyu/PodSwitch/blob/main/README.zh-Hans.md)
- [使用指南](https://github.com/zhouyeyu/PodSwitch/blob/main/docs/guide.md)

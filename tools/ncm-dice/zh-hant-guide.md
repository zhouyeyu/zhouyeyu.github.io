# 雲音樂骰子 NCM Dice · Mac 版網易雲音樂真隨機與不連播

給 Mac 版網易雲音樂加兩種隨機模式。讓每首歌都有機會再次出現，或者跳過剛聽完的那首。喜歡這次的順序？用同一個種子再來一遍。

- [NCM Dice](https://zhouyeyu.com/tools/ncm-dice/zh-hant.html)
- [GitHub](https://github.com/zhouyeyu/NCM-Dice)
- [v0.3.0 · 開發預覽](https://github.com/zhouyeyu/NCM-Dice/releases/tag/v0.3.0) · NCM-Dice-0.3.0-macOS-arm64.zip
- macOS 13+ · Apple Silicon · MIT

## 如何使用

1. 五點 · 真隨機 — 每次點選下一首或曲目結束時，從整個佇列等機率抽取。剛聽完的曲目也有機會再次被選中。
2. 兩點 · 不連播 — 如果還有其他曲目，就把正在播放的那一首排除在本輪抽取之外。它仍有機會在之後的輪次出現。
3. 種子 · 可重現 — 在設定或右鍵選單中輸入種子。重置種子時保持佇列和模式相同。不連播模式還要從同一首開始。

## 安裝前須知

官方客戶端需安裝在 /Applications/NeteaseMusic.app。使用 ⌘Q 完全退出播放器，透過雲音樂骰子啟動。開啟原客戶端即可恢復原本的播放行為。預編譯版僅面向 Apple 晶片。

透過啟動器執行時會開啟本機 Chromium 除錯埠，其他本機程序可能訪問已登入的播放器。請只在可信的 Mac 上使用，完全退出播放器可關閉埠。預覽包未經 Apple 公證。

## 常見問題

### 怎麼切換兩種模式？

在原生播放欄裡找到「上一首」左側的播放模式按鈕。左鍵切換，右鍵直接選擇。

### 網頁演示會播放我的歌嗎？

不會。這裡使用五個虛構曲名在瀏覽器本地演示抽取規則，不連線賬號或播放音訊。網頁種子只用於重現本頁的佇列。

### 支援哪個版本的網易雲音樂？

專案在 Apple 晶片 Mac 上以網易雲音樂 3.1.15 驗證了設定導航，選歌邏輯使用模擬佇列測試。客戶端改版可能影響相容性。

- [README](https://github.com/zhouyeyu/NCM-Dice#readme)
- [安全說明](https://github.com/zhouyeyu/NCM-Dice/blob/main/SECURITY.md)
- [開發與測試](https://github.com/zhouyeyu/NCM-Dice/blob/main/Docs/Development.md)

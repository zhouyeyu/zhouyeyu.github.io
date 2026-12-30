# NCM Dice · Mac 版 NetEase Cloud Music のシャッフル再生

Mac 版 NetEase Cloud Music に二つのシャッフルモードを追加。全曲から選ぶか、今の一曲を除いて選ぶか。シードを使うと、同じ曲順をもう一度楽しめます。

- [NCM Dice](https://zhouyeyu.com/tools/ncm-dice/ja.html)
- [GitHub](https://github.com/zhouyeyu/NCM-Dice)
- [v0.3.0 · プレビュー版](https://github.com/zhouyeyu/NCM-Dice/releases/tag/v0.3.0) · NCM-Dice-0.3.0-macOS-arm64.zip
- macOS 13+ · Apple Silicon · MIT

## 使い方

1. 五つの目・ランダム — 次の曲を押したときや曲が終わったとき、直前の曲も含めた全曲から等確率で抽選します。
2. 二つの目・連続なし — 複数曲あるときは再生中の曲だけを候補から外します。その後の抽選ではまた選ばれることがあります。
3. シードで再現 — 設定または右クリックでシードを入力します。同じリストとモードを使い、連続なしの場合は同じ曲から開始します。

## インストールの前に

公式プレーヤーを /Applications/NeteaseMusic.app に置き、⌘Q で完全に終了してから NCM Dice で起動します。元の動作に戻すには公式アプリを直接起動します。配布版は Apple シリコン向けです。

起動中はローカルの Chromium デバッグポートが開くため、他のプロセスがログイン中のプレーヤーにアクセスできる場合があります。信頼できる Mac だけで使い、終了時はプレーヤーを完全に閉じてください。Apple の公証は受けていません。

## よくある質問

### モードの切り替え方は？

再生バーの「前の曲」の左にあるボタンを押します。右クリックで直接選ぶこともできます。

### このページで音楽が流れますか？

架空の曲名を使うデモです。音声は流れず、アカウントにも接続しません。シードで再現できるのはこのページの曲順です。

### 確認済みのバージョンは？

Apple シリコンの Mac でバージョン 3.1.15 の設定画面を確認し、選曲は模擬リストでテストしています。仕様変更の影響を受ける場合があります。

- [README](https://github.com/zhouyeyu/NCM-Dice#readme)
- [安全上の注意](https://github.com/zhouyeyu/NCM-Dice/blob/main/SECURITY.md)
- [開発とテスト](https://github.com/zhouyeyu/NCM-Dice/blob/main/Docs/Development.md)

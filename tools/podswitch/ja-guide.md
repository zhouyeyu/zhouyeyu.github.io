# PodSwitch · Option キーを二度押して AirPods のモードを切り替え

Mac のメニューバーで動く PodSwitch。左右どちらかの Option キーを続けて押すと、AirPods の外部音取り込みとノイズキャンセリングが切り替わります。

- [PodSwitch](https://zhouyeyu.com/tools/podswitch/ja.html)
- [GitHub](https://github.com/zhouyeyu/PodSwitch)
- [v1.1.0 · 正式版](https://github.com/zhouyeyu/PodSwitch/releases/tag/v1.1.0) · PodSwitch-1.1.0-universal.zip
- macOS 13+ · Universal · MIT

## 使い方

1. イヤホンを接続 — 両モードに対応した AirPods を装着し、Mac のサウンド出力に指定します。
2. 二度押しする — 同じ側の Option キーを続けて押して離します。標準の間隔は 350 ミリ秒。250 または 500 に変更できます。
3. 好みに合わせる — メニューからモード、自動起動、言語を変更できます。アイコンを隠したら Spotlight または Finder から再度開きます。

## インストールの前に

Intel と Apple シリコンに対応する ZIP をダウンロードします。旧版を終了し、解凍後にアプリケーションフォルダに移動します。検証時は ZIP とチェックサムを同じ場所に置いてください。

アドホック署名で Apple の公証は受けていません。非公開の Core Audio プロパティを使うため、OS や機種によって動作が変わることがあります。

## よくある質問

### 適応型オーディオを使用中の場合は？

適応型またはオフの場合、最初の二度押しでノイズキャンセリングになります。毎回現在の状態を読み取ります。

### アクセシビリティ権限は必要ですか？

修飾キーの状態とイベント数を使い、入力内容は読み取りません。公式の説明ではアクセシビリティと入力監視の権限は不要です。

### 反応しないときは？

出力先とショートカットの有効状態を確認し、間隔を 500 ミリ秒に変更してください。機種によって必要なプロパティがない場合もあります。

- [README](https://github.com/zhouyeyu/PodSwitch#readme)
- [中国語版 README](https://github.com/zhouyeyu/PodSwitch/blob/main/README.zh-Hans.md)
- [ユーザーガイド](https://github.com/zhouyeyu/PodSwitch/blob/main/docs/guide.md)

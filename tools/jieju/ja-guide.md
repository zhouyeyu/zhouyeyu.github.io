# 解句 JieJu · PDF と EPUB で日本語を学ぶためのリーダー

解句で PDF や EPUB を開き、気になる一文を選択。ふりがな、訳、文の構造を本の横で確認できます。覚えたい単語は例文と一緒に保存できます。

- [JieJu](https://zhouyeyu.com/tools/jieju/ja.html)
- [GitHub](https://github.com/zhouyeyu/JieJu)
- [v0.0.1 · プレビュー版](https://github.com/zhouyeyu/JieJu/releases/tag/v0.0.1) · JieJu-0.0.1-macOS-arm64.dmg
- macOS 14+ · Apple Silicon · Apache-2.0

## 使い方

1. 本を開く — テキストを選択できる PDF、またはリフロー型の EPUB を開きます。ふりがなはコピーした文章に混ざりません。
2. 文を選ぶ — 訳から読み始め、構文や活用を確認します。単語やフレーズだけを選ぶこともできます。
3. 文脈を残す — 単語とその場での意味を保存。復習カードから元のページに戻って読み直せます。

## インストールの前に

配布用 DMG は Apple シリコン向けです。同じページの .sha256 と照合してください。ビルドには macOS 14 以降と Xcode 16 以降が必要です。ローカル解析には Ollama とモデルを別途用意します。

アドホック署名のプレビュー版で、Apple の公証は受けていません。起動できない場合もシステムの保護は維持してください。Windows 版はソースからビルドします。

## よくある質問

### 本を丸ごと送信しますか？

標準ではローカルの Ollama に選択範囲と前後の一部だけを渡します。外部の OpenAI 互換サービスを設定した場合は、その範囲が指定のサービスに送られます。

### スキャンした PDF や Windows は使えますか？

PDF には選択可能な文字が必要です。Windows プレビュー版では EPUB をページ単位で読めます。PDF 対応は開発中です。

### 解説が表示されない場合は？

Ollama やモデルは同梱されていません。サービスを起動し、qwen2.5:1.5b-instruct などのモデルを入れて設定から接続を確認します。

- [README](https://github.com/zhouyeyu/JieJu#readme)
- [Windows ガイド](https://github.com/zhouyeyu/JieJu/blob/main/Apps/Windows/README.md)
- [ビルド手順](https://github.com/zhouyeyu/JieJu/blob/main/Docs/BUILDING.md)
- [プライバシー](https://github.com/zhouyeyu/JieJu/blob/main/PRIVACY.md)

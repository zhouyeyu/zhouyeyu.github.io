# NTFS4Mac · Mac で NTFS ドライブを読み書き

NTFS4Mac で接続したドライブを探し、ボリューム名と容量を確認。読み書きできる状態で再マウントして Finder で開きます。コマンドラインにも対応します。

- [NTFS4Mac](https://zhouyeyu.com/tools/ntfs4mac/ja.html)
- [GitHub](https://github.com/zhouyeyu/NTFS4Mac)
- [v1.0.0 · 正式版](https://github.com/zhouyeyu/NTFS4Mac/releases/tag/v1.0.0) · NTFS4Mac-1.0.0.dmg
- macOS 14+ · fuse-t · MIT

## 使い方

1. 依存関係を確認 — fuse-t と ntfs-3g の対応環境、入手先、必要な権限を確認します。
2. ボリュームを特定 — 名前、容量、デバイス識別子を照合します。重要なデータは先にバックアップしてください。
3. 読み書きに切り替え — 使用中のアプリを閉じ、対象を確認してから切り替えます。終了後は Finder から安全に取り出します。

## インストールの前に

DMG をダウンロードし、説明に従って依存ソフトを準備してからアプリケーションフォルダに移動します。CLI は README に従い別途インストールします。下の二つは状態の確認だけを行います。

テスト環境は macOS 26 です。以前の OS では未確認の部分があります。書き込みは実データに影響します。異常や暗号化、休止状態が解消されるまで書き込まないでください。

## よくある質問

### DMG だけで使えますか？

fuse-t と ntfs-3g も必要です。マウント前に対応環境と権限を確認してください。

### このページからディスクを操作できますか？

架空のボリュームを使ったデモです。実際のファイルやディスクにはアクセスしません。

### 書き込める状態か確認するには？

対象に RW と表示されるか、ntfs-cli status で確認します。読み取り専用のままなら無理に書き込まないでください。

- [README](https://github.com/zhouyeyu/NTFS4Mac#readme)
- [中国語版 README](https://github.com/zhouyeyu/NTFS4Mac/blob/main/README_CN.md)

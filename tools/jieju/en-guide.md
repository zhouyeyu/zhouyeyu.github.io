# JieJu · A local-first Japanese reader for PDF and EPUB

Open a PDF or EPUB in JieJu. Select a sentence to see readings, translation and grammar beside the page. Save a word with the line where you found it.

- [JieJu](https://zhouyeyu.com/tools/jieju/en.html)
- [GitHub](https://github.com/zhouyeyu/JieJu)
- [v0.0.1 · Preview](https://github.com/zhouyeyu/JieJu/releases/tag/v0.0.1) · JieJu-0.0.1-macOS-arm64.dmg
- macOS 14+ · Apple Silicon · Apache-2.0

## How it works

1. Open a book — Use a PDF with selectable text or a reflowable EPUB. Furigana stays out of the text you copy.
2. Select a sentence — Start with the translation, then explore its structure and verb forms. A single word gets a shorter explanation.
3. Save the context — Keep the word and its meaning here. Follow the saved passage back to the original page.

## Before you install

The preview DMG is for Apple silicon. Check it against the .sha256 file on the release page. Building from source requires macOS 14 or later and Xcode 16 or later. Install Ollama and a model separately for local analysis.

This preview is ad hoc signed and has no Apple notarization. macOS may block it. Keep system protections enabled. The Windows preview is available as source.

## FAQ

### Does JieJu upload my book?

The default Ollama service runs locally and receives the selection plus limited context. A remote OpenAI-compatible provider receives those excerpts if you configure one.

### Can I use a scanned PDF or Windows?

PDFs need selectable text. The Windows preview supports paginated EPUB reading. PDF support is still in development.

### Why are explanations missing?

The app ships without Ollama or a model. Start the service, install a model such as qwen2.5:1.5b-instruct and test the connection in settings.

- [README](https://github.com/zhouyeyu/JieJu#readme)
- [Windows guide](https://github.com/zhouyeyu/JieJu/blob/main/Apps/Windows/README.md)
- [Build guide](https://github.com/zhouyeyu/JieJu/blob/main/Docs/BUILDING.md)
- [Privacy](https://github.com/zhouyeyu/JieJu/blob/main/PRIVACY.md)

# 解句 JieJu · 本地优先的 PDF 与 EPUB 日语阅读器

用解句打开 PDF 或 EPUB。选中一句日语，就能在书页旁查看假名、译文和语法。遇到想记住的词，连同原句一起收藏。

- [JieJu](https://zhouyeyu.com/tools/jieju/)
- [GitHub](https://github.com/zhouyeyu/JieJu)
- [v0.0.1 · 开发预览](https://github.com/zhouyeyu/JieJu/releases/tag/v0.0.1) · JieJu-0.0.1-macOS-arm64.dmg
- macOS 14+ · Apple Silicon · Apache-2.0

## 如何使用

1. 读原文 — 打开含文字层的 PDF 或可重排的 EPUB。日文汉字可以加上假名，选中文本时不会连注音一起复制。
2. 看句子 — 先读选区的译文，再展开结构和语法。选词、短语或整句，得到的解释也不同。
3. 带走语境 — 收藏生词和当时的意思。温习时从卡片回到原文，再读一遍它出现的那一页。

## 安装前须知

Apple 芯片 Mac 可在发行页下载开发预览 DMG，并用同页的 .sha256 文件核对。源码构建需要 macOS 14 以上和 Xcode 16 以上。使用本地解析还要单独安装 Ollama 和模型。

v0.0.1 只有临时签名，未经 Apple 公证。系统可能阻止打开，请保留系统安全保护。Windows 版需按开发指南自行构建。

## 常见问题

### 阅读时会上传整本书吗？

默认连接本机 Ollama，解析只使用选区和有限上下文。主动改用远程 OpenAI 兼容服务时，这些文字会发送到你填写的服务地址。

### 扫描版 PDF 和 Windows 能用吗？

PDF 需要可选中的文字层。Windows 属于开发预览，EPUB 可以分页阅读，PDF 体验仍在完善。

### 为什么打开了书却没有 AI 解释？

安装包不附带 Ollama 或模型。先启动服务，安装模型，在解句设置中测试连接。项目提供的一个模型示例是 qwen2.5:1.5b-instruct。

- [README](https://github.com/zhouyeyu/JieJu#readme)
- [Windows 开发指南](https://github.com/zhouyeyu/JieJu/blob/main/Apps/Windows/README.md)
- [构建指南](https://github.com/zhouyeyu/JieJu/blob/main/Docs/BUILDING.md)
- [隐私说明](https://github.com/zhouyeyu/JieJu/blob/main/PRIVACY.md)

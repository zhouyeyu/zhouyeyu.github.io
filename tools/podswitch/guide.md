# PodSwitch · 双击 Option 切换 AirPods 降噪与通透

A native Mac menu bar app that reads the current AirPods listening mode and switches between Transparency and Noise Cancellation with a double tap of either Option key.

在 Mac 上双击任意一侧的 Option 键，在 AirPods 通透和降噪之间切换。刚在耳机上换过模式，快捷键也跟得上。

- 项目页 / Homepage: https://zhouyeyu.com/tools/podswitch/
- GitHub: https://github.com/zhouyeyu/PodSwitch
- 版本 / Release: [v1.1.0 · 正式发布](https://github.com/zhouyeyu/PodSwitch/releases/tag/v1.1.0)
- 安装包 / Package: PodSwitch-1.1.0-universal.zip
- 平台 / Platform: macOS 13+ · Universal
- 许可 / License: [MIT](https://github.com/zhouyeyu/PodSwitch/blob/main/LICENSE)

## 使用

1. 接上耳机 — 佩戴支持降噪和通透的 AirPods，并在 Mac 声音设置中选为当前输出。
2. 连按两次 — 按下并松开同一侧 Option 键两次。默认间隔 350 毫秒，也可以选择 250 或 500 毫秒。
3. 随时调整 — 从菜单栏调整当前模式、启动项和语言。隐藏菜单图标后，可从 Spotlight 或访达再次打开设置。

## 安装前检查

下载通用 ZIP，解压后将 PodSwitch 拖入「应用程序」。如果正在升级，先退出旧版。校验文件和 ZIP 放在同一目录，再执行下方命令。

使用临时签名，未经 Apple 公证。切换功能依赖未公开的 Core Audio 属性，系统升级和耳机型号可能影响兼容性。

## 常见问题

### 如果耳机现在处于自适应模式呢？

在自适应或关闭状态下，首次双击会切到降噪。每次切换都会先读取设备当前状态。

### 需要辅助功能权限吗？

项目通过修饰键状态和输入事件计数识别双击，不读取输入的文本。项目说明写明无需辅助功能或输入监控权限。

### 切换失败时先检查什么？

先确认 AirPods 是当前音频输出，再检查快捷键是否暂停，尝试把间隔调到 500 毫秒。部分设备不提供所需的属性。

## 文档

- [README](https://github.com/zhouyeyu/PodSwitch#readme)
- [中文说明](https://github.com/zhouyeyu/PodSwitch/blob/main/README.zh-Hans.md)
- [使用指南](https://github.com/zhouyeyu/PodSwitch/blob/main/docs/guide.md)

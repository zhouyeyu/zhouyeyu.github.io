# 云音乐骰子 NCM Dice · Mac 版网易云音乐真随机与不连播

A macOS launcher for NetEase Cloud Music. Draw a fresh random track at each skip, exclude immediate repeats or replay a sequence with a seed.

给 Mac 版网易云音乐的播放模式按钮加两颗骰子。每次切歌重新抽取，也可以跳过当前曲目，或用同一个种子重现顺序。

- 项目页 / Homepage: https://zhouyeyu.com/tools/ncm-dice/
- GitHub: https://github.com/zhouyeyu/NCM-Dice
- 版本 / Release: [v0.3.0 · 开发预览](https://github.com/zhouyeyu/NCM-Dice/releases/tag/v0.3.0)
- 安装包 / Package: NCM-Dice-0.3.0-macOS-arm64.zip
- 平台 / Platform: macOS 13+ · Apple Silicon
- 许可 / License: [MIT](https://github.com/zhouyeyu/NCM-Dice/blob/main/LICENSE)

## 使用

1. 五点 · 真随机 — 每次点击下一首或曲目结束时，从整个队列等概率抽取。刚听完的曲目也有机会再次被选中。
2. 两点 · 不连播 — 如果还有其他曲目，就把正在播放的那一首排除在本轮抽取之外。它仍有机会在之后的轮次出现。
3. 种子 · 可重现 — 在设置或右键菜单中输入种子。重置种子时保持队列和模式相同。不连播模式还要从同一首开始。

## 安装前检查

官方客户端需安装在 /Applications/NeteaseMusic.app。使用 ⌘Q 完全退出播放器，通过云音乐骰子启动。打开原客户端即可恢复原本的播放行为。预编译版仅面向 Apple 芯片。

通过启动器运行时会开启本机 Chromium 调试端口，其他本机进程可能访问已登录的播放器。请只在可信的 Mac 上使用，完全退出播放器可关闭端口。预览包未经 Apple 公证。

## 常见问题

### 怎么切换两种模式？

在原生播放栏里找到「上一首」左侧的播放模式按钮。左键切换，右键直接选择。

### 网页演示会播放我的歌吗？

不会。这里使用五个虚构曲名在浏览器本地演示抽取规则，不连接账号或播放音频。网页种子只用于重现本页的队列。

### 支持哪个版本的网易云音乐？

项目在 Apple 芯片 Mac 上以网易云音乐 3.1.15 验证了设置导航，选歌逻辑使用模拟队列测试。客户端改版可能影响兼容性。

## 文档

- [README](https://github.com/zhouyeyu/NCM-Dice#readme)
- [安全说明](https://github.com/zhouyeyu/NCM-Dice/blob/main/SECURITY.md)
- [开发与测试](https://github.com/zhouyeyu/NCM-Dice/blob/main/Docs/Development.md)

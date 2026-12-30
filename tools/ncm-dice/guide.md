# 云音乐骰子 NCM Dice · Mac 版网易云音乐真随机与不连播

给 Mac 版网易云音乐加两种随机模式。让每首歌都有机会再次出现，或者跳过刚听完的那首。喜欢这次的顺序？用同一个种子再来一遍。

- [NCM Dice](https://zhouyeyu.com/tools/ncm-dice/)
- [GitHub](https://github.com/zhouyeyu/NCM-Dice)
- [v0.3.0 · 开发预览](https://github.com/zhouyeyu/NCM-Dice/releases/tag/v0.3.0) · NCM-Dice-0.3.0-macOS-arm64.zip
- macOS 13+ · Apple Silicon · MIT

## 如何使用

1. 五点 · 真随机 — 每次点击下一首或曲目结束时，从整个队列等概率抽取。刚听完的曲目也有机会再次被选中。
2. 两点 · 不连播 — 如果还有其他曲目，就把正在播放的那一首排除在本轮抽取之外。它仍有机会在之后的轮次出现。
3. 种子 · 可重现 — 在设置或右键菜单中输入种子。重置种子时保持队列和模式相同。不连播模式还要从同一首开始。

## 安装前须知

官方客户端需安装在 /Applications/NeteaseMusic.app。使用 ⌘Q 完全退出播放器，通过云音乐骰子启动。打开原客户端即可恢复原本的播放行为。预编译版仅面向 Apple 芯片。

通过启动器运行时会开启本机 Chromium 调试端口，其他本机进程可能访问已登录的播放器。请只在可信的 Mac 上使用，完全退出播放器可关闭端口。预览包未经 Apple 公证。

## 常见问题

### 怎么切换两种模式？

在原生播放栏里找到「上一首」左侧的播放模式按钮。左键切换，右键直接选择。

### 网页演示会播放我的歌吗？

不会。这里使用五个虚构曲名在浏览器本地演示抽取规则，不连接账号或播放音频。网页种子只用于重现本页的队列。

### 支持哪个版本的网易云音乐？

项目在 Apple 芯片 Mac 上以网易云音乐 3.1.15 验证了设置导航，选歌逻辑使用模拟队列测试。客户端改版可能影响兼容性。

- [README](https://github.com/zhouyeyu/NCM-Dice#readme)
- [安全说明](https://github.com/zhouyeyu/NCM-Dice/blob/main/SECURITY.md)
- [开发与测试](https://github.com/zhouyeyu/NCM-Dice/blob/main/Docs/Development.md)

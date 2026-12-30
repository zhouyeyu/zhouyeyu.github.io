# NTFS4Mac · Mac 上的 NTFS 硬盘读写挂载工具

A macOS utility and command-line tool for detecting NTFS volumes and remounting them read-write with fuse-t and ntfs-3g.

在 Mac 上查看已连接的 NTFS 宗卷，确认目标后重新挂载为可读写，再从访达打开。也提供命令行工具。

- 项目页 / Homepage: https://zhouyeyu.com/tools/ntfs4mac/
- GitHub: https://github.com/zhouyeyu/NTFS4Mac
- 版本 / Release: [v1.0.0 · 正式发布](https://github.com/zhouyeyu/NTFS4Mac/releases/tag/v1.0.0)
- 安装包 / Package: NTFS4Mac-1.0.0.dmg
- 平台 / Platform: macOS 14+ · fuse-t
- 许可 / License: [MIT](https://github.com/zhouyeyu/NTFS4Mac/blob/main/LICENSE)

## 使用

1. 确认依赖 — 按项目说明准备 fuse-t 与 ntfs-3g。先核对 macOS 版本、组件来源和需要的权限。
2. 查看宗卷 — 接入移动硬盘，对照卷名、容量与设备标识，确认是要操作的 NTFS 宗卷。先备份重要内容。
3. 切换读写 — 关闭正在使用磁盘文件的程序，确认后再切换读写。完成后在访达中安全推出设备。

## 安装前检查

从发行页获取 DMG。按仓库文档准备依赖，将应用拖入「应用程序」。命令行工具另按 README 安装，下面两条命令只查询设备和挂载状态。

项目标明测试环境为 macOS 26，部分较早版本未经完整测试。读写操作会影响真实数据。若磁盘异常、加密或休眠状态未解除，先停止写入并检查磁盘。

## 常见问题

### 只下载 DMG 可以直接读写吗？

还需要 fuse-t 和 ntfs-3g。请按仓库说明核对组件和授权，确认你的系统支持后再挂载。

### 页面上的按钮能控制本机硬盘吗？

不能。交互预览使用虚构设备演示状态变化，不读取本机文件，不会挂载或修改磁盘。

### 如何判断当前是否可写？

在应用里查看选中的卷是否标记为 RW，也可以用 ntfs-cli status 查看挂载状态。若仍为只读，不要强制写入。

## 文档

- [README](https://github.com/zhouyeyu/NTFS4Mac#readme)
- [中文说明](https://github.com/zhouyeyu/NTFS4Mac/blob/main/README_CN.md)

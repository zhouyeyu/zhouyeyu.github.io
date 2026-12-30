# PodSwitch · Switch AirPods listening modes with a double tap on Mac

Double-tap either Option key to switch AirPods between Transparency and Noise Cancellation. PodSwitch lives in the Mac menu bar and reads the current mode before every switch.

- [PodSwitch](https://zhouyeyu.com/tools/podswitch/en.html)
- [GitHub](https://github.com/zhouyeyu/PodSwitch)
- [v1.1.0 · Stable release](https://github.com/zhouyeyu/PodSwitch/releases/tag/v1.1.0) · PodSwitch-1.1.0-universal.zip
- macOS 13+ · Universal · MIT

## How it works

1. Connect AirPods — Wear a pair that supports both modes. Choose them as your Mac’s current sound output.
2. Tap twice — Press and release the same Option key twice. The default window is 350 ms. Choose 250 or 500 ms if you prefer.
3. Make it yours — Adjust the mode, login item or language in the menu bar. If you hide the icon, reopen settings from Spotlight or Finder.

## Before you install

Download the universal ZIP for Intel and Apple silicon. Quit any older copy, unzip and drag PodSwitch to Applications. Place the ZIP and its checksum together before running the command.

The app is ad hoc signed and has no Apple notarization. It relies on undocumented Core Audio properties that may vary across devices and macOS versions.

## FAQ

### What if Adaptive Audio is on?

From Adaptive or Off, the first shortcut selects Noise Cancellation. PodSwitch reads the current mode every time.

### Does it need Accessibility access?

The project detects modifier state and event counts without reading the text you type. It requires neither Accessibility nor Input Monitoring according to its documentation.

### What if nothing changes?

Check the output device and confirm the shortcut is active. Try a 500 ms interval. Some devices lack the required audio properties.

- [README](https://github.com/zhouyeyu/PodSwitch#readme)
- [Chinese README](https://github.com/zhouyeyu/PodSwitch/blob/main/README.zh-Hans.md)
- [User guide](https://github.com/zhouyeyu/PodSwitch/blob/main/docs/guide.md)

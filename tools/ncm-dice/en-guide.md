# NCM Dice · Two shuffle modes for NetEase Cloud Music on Mac

Add two shuffle modes to NetEase Cloud Music on Mac. Give every song another chance, or skip the track you just heard. Use a seed to hear the same sequence again.

- [NCM Dice](https://zhouyeyu.com/tools/ncm-dice/en.html)
- [GitHub](https://github.com/zhouyeyu/NCM-Dice)
- [v0.3.0 · Preview](https://github.com/zhouyeyu/NCM-Dice/releases/tag/v0.3.0) · NCM-Dice-0.3.0-macOS-arm64.zip
- macOS 13+ · Apple Silicon · MIT

## How it works

1. Five dots · Random — Every skip or track ending draws from the entire queue with equal odds, including the current song.
2. Two dots · No repeats — When there is more than one track, exclude only the one playing now. It can still come back on a later draw.
3. Replay with a seed — Enter a seed in settings or the context menu. Keep the same queue and mode. For no repeats, start on the same song too.

## Before you install

Install the official player at /Applications/NeteaseMusic.app. Quit with ⌘Q and launch through NCM Dice. Launch the original app directly to restore its usual behavior. The prebuilt ZIP is for Apple silicon.

The launcher opens a local Chromium debugging port. Other processes on this Mac could access the signed-in player. Use a trusted computer and fully quit the player to close the port. This preview has no Apple notarization.

## FAQ

### How do I switch modes?

Click the playback mode button to the left of Previous. Right-click to choose a mode directly.

### Does this demo play my music?

No. Five fictional titles demonstrate the draw locally. The page never connects to your account or plays audio. The seed reproduces only this demo queue.

### Which player version was tested?

The project checked settings navigation with NetEase Cloud Music 3.1.15 on Apple silicon and tested track selection with a simulated queue. Client updates may affect compatibility.

- [README](https://github.com/zhouyeyu/NCM-Dice#readme)
- [Security](https://github.com/zhouyeyu/NCM-Dice/blob/main/SECURITY.md)
- [Development](https://github.com/zhouyeyu/NCM-Dice/blob/main/Docs/Development.md)

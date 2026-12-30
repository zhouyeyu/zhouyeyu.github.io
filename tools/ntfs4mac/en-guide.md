# NTFS4Mac · Mount NTFS drives for writing on macOS

Find a connected drive in NTFS4Mac. Check the volume name and capacity, then remount it for writing. Open the result in Finder or work from the command line.

- [NTFS4Mac](https://zhouyeyu.com/tools/ntfs4mac/en.html)
- [GitHub](https://github.com/zhouyeyu/NTFS4Mac)
- [v1.0.0 · Stable release](https://github.com/zhouyeyu/NTFS4Mac/releases/tag/v1.0.0) · NTFS4Mac-1.0.0.dmg
- macOS 14+ · fuse-t · MIT

## How it works

1. Check dependencies — Review system support, component sources and required permissions for fuse-t and ntfs-3g.
2. Identify the volume — Match the volume name, size and device identifier. Back up important data first.
3. Remount for writing — Close apps using the drive. Confirm the target before changing access, then safely eject in Finder when done.

## Before you install

Download the DMG and set up the dependencies in the project guide. Drag the app to Applications. Install the CLI separately as described in the README. Both commands below only inspect state.

The project was tested on macOS 26. Earlier releases have limited testing. Writes affect real data. Avoid writing to a damaged, encrypted or hibernated volume until its state is resolved.

## FAQ

### Is the DMG enough?

You also need fuse-t and ntfs-3g. Check their requirements and permissions before mounting.

### Can this demo change my drive?

No. It displays an imaginary volume and has no access to your files or disks.

### How can I tell if a drive is writable?

Look for RW beside your volume or run ntfs-cli status. If it is still read-only, avoid forcing a write.

- [README](https://github.com/zhouyeyu/NTFS4Mac#readme)
- [Chinese README](https://github.com/zhouyeyu/NTFS4Mac/blob/main/README_CN.md)

# ChatPM

你的本地 AI 对话管家。中英双语公开试用版 **0.1.1**，适用于 Apple 芯片 Mac，最低系统要求 macOS 15。

[下载公开试用版源码 ZIP](./ChatPM-0.1.1-source.zip?raw=true)

## 在自己的 Mac 上构建

1. 下载上面的源码包并解压，在 Codex 桌面端打开解压得到的 ChatPM 文件夹。
2. 告诉 Codex：「请先检查本机编译环境，再用 public-app/build-preview.sh 构建 ChatPM。完成后告诉我安装包在哪，不要覆盖已经安装的应用。」
3. 构建需要 Xcode 命令行工具。生成的安装包位于 releases/ChatPM-preview-arm64.dmg。

## Build on your Mac

Download and extract the source ZIP above. On an Apple silicon Mac running macOS 15 or later, install the Xcode Command Line Tools and run `bash public-app/build-preview.sh` from the extracted ChatPM folder. The resulting disk image is in `releases/`. The preview uses a local signature and is not notarized by Apple.

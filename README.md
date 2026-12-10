# ChatPM · 你的本地 AI 对话管家

昨天跟 Codex 说了句「这个 skill 不错，回头拿我的作品集试试」。今天再打开对话，还能找到那句话吗？

ChatPM 从旧对话里找出你提过的待办。你决定哪些值得跟进，它把目标和下一步留在任务卡上。隔天打开同一条对话，就知道从哪一步接着做。

**[下载 Mac 试用版](https://github.com/kahyee215/ChatPM/raw/refs/heads/main/docs/ChatPM-preview-arm64.dmg)** · [在浏览器里试一遍](https://kahyee215.github.io/ChatPM/#how) · [English demo](https://kahyee215.github.io/ChatPM/en.html#how) · [下载源码](./ChatPM-0.1.1-source.zip?raw=true)

公开试用版 **0.1.1**，支持中英文。桌面应用需要 Apple 芯片 Mac、macOS 15 或更高版本，以及 Codex 桌面端。浏览器演示可直接体验。如果 ChatPM 帮你找回了一件想做的事，欢迎点仓库右上角的 **☆ Star**。

## 从一句「回头试试」到下一步

| ① 从旧对话找回待办 | ② 在任务卡上接着做 |
| --- | --- |
| ![扫描找出的两条待确认任务](./pending-tasks.png) | ![作品集首页任务的目标、价值和当前步骤](./task-in-progress.png) |
| 扫描后先看候选。想做的点 ✓ 加入进行中，拿不准的点 ? 看详情。 | 每张任务卡对应一条对话。点击「推进」，回到 Codex 继续做，再把进展写回卡片。 |

**同时开着好几条对话？** 从菜单栏打开任务管理，在「对话总览」里看各条对话的待办和进行中任务，还可以置顶当前最重要的一项。[查看三个窗口的互动图解](https://kahyee215.github.io/ChatPM/#more)

## 第一次使用

1. **安装**　打开 DMG，把 ChatPM 拖进「应用程序」。试用版尚未经过 Apple 公证，也可以用下方源码在自己的 Mac 上构建。
2. **设置**　在菜单栏打开 ChatPM，设置「召唤键」，首次连接或切换主对话时使用。
3. **连接**　打开想整理的 Codex 对话，按召唤键，选择「加入并分析」。扫描完成后，在「待确认」里选出要跟进的任务。

## English

ChatPM helps you pick up where you left off in Codex. Scan a chat for unfinished work, choose what to keep, and open the task card next time to see your next step. Use the chat overview to see tasks across conversations and pin the ones you want to tackle first.

[Try the interactive walkthrough](https://kahyee215.github.io/ChatPM/en.html#how) · [Download for Mac](https://github.com/kahyee215/ChatPM/raw/refs/heads/main/docs/ChatPM-preview-arm64.dmg) · [Report an issue or share feedback](https://github.com/kahyee215/ChatPM/issues)

## 在自己的 Mac 上构建

1. 下载上面的源码包并解压，在 Codex 桌面端打开解压得到的 ChatPM 文件夹。
2. 告诉 Codex：「请先检查本机编译环境，再用 public-app/build-preview.sh 构建 ChatPM。完成后告诉我安装包在哪，不要覆盖已经安装的应用。」
3. 构建需要 Xcode 命令行工具。生成的安装包位于 releases/ChatPM-preview-arm64.dmg。

## Build on your Mac

Download and extract the source ZIP above. On an Apple silicon Mac running macOS 15 or later, install the Xcode Command Line Tools and run `bash public-app/build-preview.sh` from the extracted ChatPM folder. The resulting disk image is in `releases/`. The preview uses a local signature and is not notarized by Apple.

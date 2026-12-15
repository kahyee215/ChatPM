# ChatPM · 你的本地 AI 对话管家

**中文** · [English](./README.en.md)

ChatPM 帮你从 Codex 旧对话里找回待办，把目标和下一步留在任务卡上。隔天回来，还能接着做。

[下载 Codex 插件 0.3.0（ZIP）](https://kahyee215.github.io/ChatPM/ChatPM-Local-0.3.0.zip) · [安装说明](https://kahyee215.github.io/ChatPM/#plugin)

[![ChatPM 官网首页：我哪记得住每条 AI 对话！](./homepage-zh.png)](https://kahyee215.github.io/ChatPM/)

## [探索 ChatPM 完整官网 ↗](https://kahyee215.github.io/ChatPM/)

| 没有 ChatPM | 有 ChatPM |
| --- | --- |
| 翻聊天记录找那句「回头试试」，翻到怀疑人生。 | Pending 里躺着候选，你只需要点「跟进」或「算了」。 |
| 新开对话，把背景、目标、已经做过的事再解释一遍。 | 推进时带着卡片和原对话继续，不说第二遍背景。 |
| to-do 散在七八个窗口，没有一个地方说得清进度。 | 一个面板看全部：进行中、待确认、已归档，清清楚楚。 |
| 收藏夹越存越焦虑：存了 200 条，真正做完的没有几条。 | 每张卡都有下一步。收藏夹负责灵感，ChatPM 负责收尾。 |

[下载 Mac 试用版](https://github.com/kahyee215/ChatPM/raw/refs/heads/main/docs/ChatPM-preview-arm64.dmg) · [下载源码](./ChatPM-0.1.1-source.zip?raw=true)

公开试用版 **0.1.1**，支持中英文。桌面应用需要 Apple 芯片 Mac、macOS 15 或更高版本，以及 Codex 桌面端。浏览器演示可直接体验。如果 ChatPM 帮你找回了一件想做的事，欢迎点仓库右上角的 **☆ Star**。

**同时开着好几条对话？** 从菜单栏打开任务管理，在「对话总览」里看各条对话的待办和进行中任务，还可以置顶当前最重要的一项。

## 第一次使用

1. **安装**　打开 DMG，把 ChatPM 拖进「应用程序」。试用版尚未经过 Apple 公证，也可以用下方源码在自己的 Mac 上构建。
2. **设置**　在菜单栏打开 ChatPM，设置「召唤键」，首次连接或切换主对话时使用。
3. **连接**　打开想整理的 Codex 对话，按召唤键，选择「加入并分析」。扫描完成后，在「待确认」里选出要跟进的任务。

## 在自己的 Mac 上构建

1. 下载上面的源码包并解压，在 Codex 桌面端打开解压得到的 ChatPM 文件夹。
2. 告诉 Codex：「请先检查本机编译环境，再用 public-app/build-preview.sh 构建 ChatPM。完成后告诉我安装包在哪，不要覆盖已经安装的应用。」
3. 构建需要 Xcode 命令行工具。生成的安装包位于 releases/ChatPM-preview-arm64.dmg。


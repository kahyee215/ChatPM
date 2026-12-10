# ChatPM · A task manager for your AI chats

[中文](./README.md) · **English**

Pick up where you left off in Codex. ChatPM finds unfinished tasks in an old chat and keeps your next step on a task card.

[![ChatPM homepage with a portfolio chat and its task card](./homepage-en.png)](https://kahyee215.github.io/ChatPM/en.html#how)

## [▶ Try the interactive demo](https://kahyee215.github.io/ChatPM/en.html#how)

[Download for Mac](https://github.com/kahyee215/ChatPM/raw/refs/heads/main/docs/ChatPM-preview-arm64.dmg) · [Download the source](./ChatPM-0.1.1-source.zip?raw=true)

The demo runs in your browser. The bilingual desktop preview **0.1.1** requires an Apple silicon Mac running macOS 15 or later and the Codex desktop app. If ChatPM helped you pick up a forgotten task, give it a **☆ Star** on GitHub.

Working across several chats? Open **Manage Chats** from the menu bar to see their tasks together and pin the ones you want to tackle first. [Explore the task cards and chat overview](https://kahyee215.github.io/ChatPM/en.html#more).

## Get started

1. **Install.** Open the disk image and drag ChatPM into Applications. The preview has not been notarized by Apple.
2. **Set up.** Choose a summon shortcut in the ChatPM menu. Use it to connect your first chat or switch to another one.
3. **Connect.** Open a Codex chat, press your shortcut, and choose **Add and analyze**. Review the suggestions and select the tasks you want to keep.

## Build on your Mac

Download and extract the source ZIP above. On an Apple silicon Mac running macOS 15 or later, install the Xcode Command Line Tools and run `bash public-app/build-preview.sh` from the extracted ChatPM folder. The resulting disk image is in `releases/`. The preview uses a local signature and is not notarized by Apple.

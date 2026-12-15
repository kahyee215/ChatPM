# ChatPM · A task manager for your AI chats

[中文](./README.md) · **English**

Pick up where you left off in Codex. ChatPM finds unfinished tasks in an old chat and keeps your next step on a task card.

[Download the Codex plugin 0.3.0 (ZIP)](https://kahyee215.github.io/ChatPM/ChatPM-Local-0.3.0.zip) · [Installation guide](https://kahyee215.github.io/ChatPM/en.html#plugin)

[![ChatPM homepage with a portfolio chat and its task card](./homepage-en.png)](https://kahyee215.github.io/ChatPM/en.html)

## [Explore the ChatPM website ↗](https://kahyee215.github.io/ChatPM/en.html)

| Without ChatPM | With ChatPM |
| --- | --- |
| Scroll back through the chat to find that one “try it later.” | Review suggestions in Pending. Choose the ones worth following up. |
| Explain the background, goal and work so far in every new chat. | Continue in the original chat with the task and its context intact. |
| Tasks live in seven different windows. None tells the whole story. | See active, pending and archived tasks in one place. |
| Two hundred bookmarks. How many did you actually try? | Each card has a next step. Turn a saved idea into finished work. |

[Try the browser demo](https://kahyee215.github.io/ChatPM/en.html#how) · [Download for Mac](https://github.com/kahyee215/ChatPM/raw/refs/heads/main/docs/ChatPM-preview-arm64.dmg) · [Download the source](./ChatPM-0.1.1-source.zip?raw=true)

The demo runs in your browser. The bilingual desktop preview **0.1.1** requires an Apple silicon Mac running macOS 15 or later and the Codex desktop app. If ChatPM helped you pick up a forgotten task, give it a **☆ Star** on GitHub.

Working across several chats? Open **Manage Chats** from the menu bar to see their tasks together and pin the ones you want to tackle first. 

## Get started

1. **Install.** Open the disk image and drag ChatPM into Applications. The preview has not been notarized by Apple.
2. **Set up.** Choose a summon shortcut in the ChatPM menu. Use it to connect your first chat or switch to another one.
3. **Connect.** Open a Codex chat, press your shortcut, and choose **Add and analyze**. Review the suggestions and select the tasks you want to keep.

## Build on your Mac

Download and extract the source ZIP above. On an Apple silicon Mac running macOS 15 or later, install the Xcode Command Line Tools and run `bash public-app/build-preview.sh` from the extracted ChatPM folder. The resulting disk image is in `releases/`. The preview uses a local signature and is not notarized by Apple.

# Square

<p align="center">
  <a href="https://github.com/jiaoyingxing/square/releases">
    <img alt="Release downloads" src="https://img.shields.io/github/downloads/jiaoyingxing/square/total.svg?style=flat-square&label=Release%20downloads" />
  </a>
  <a href="https://github.com/jiaoyingxing/square/releases">
    <img alt="Latest release" src="https://img.shields.io/github/v/release/jiaoyingxing/square?style=flat-square&label=Latest%20release" />
  </a>
  <a href="https://community.obsidian.md/plugins/square">
    <img alt="Obsidian Plugin" src="https://img.shields.io/badge/Obsidian-Plugin-7c3aed?style=flat-square" />
  </a>
  <a href="./LICENSE">
    <img alt="License" src="https://img.shields.io/badge/License-Closed--source-lightgrey?style=flat-square" />
  </a>
  <a href="./README.md">
    <img alt="CN 中文版" src="https://img.shields.io/badge/CN-%E4%B8%AD%E6%96%87%E7%89%88-d32f2f?style=flat-square" />
  </a>
  <a href="./README-en.md">
    <img alt="EN English" src="https://img.shields.io/badge/EN-English-2f6fed?style=flat-square" />
  </a>
</p>

> Turn daily actions in Obsidian into small blocks you can see and tap.

Many people keep goals, reviews, journals, and project notes in Obsidian, but still use another app when it is time to check in.

Square is built for that gap. The things you want to continue appear as small blocks on a lightweight board, and every block stands for one Markdown project note. Open one, record what happened, and the result still goes back to ordinary Markdown notes.

Square is not mainly about reminders, streaks, leaderboards, or a habit community. It is a light, visual entry point on top of your notes: easier to see, easier to record, easier to review.

## 1. How It Works

One project equals one Markdown note. The small block is that note's daily entry point on the board.

Tapping a block opens the quick record modal; for a simple project it is close to a single confirmation. When you need more detail, you can add text, adjust the date, change the count, fill fixed fields, or attach something. After saving, the record is written back to the matching note.

When you want to look back, open the week or month view. Charts are not the main workload; they are a second layer for review.

## 2. Main Features

Features marked 🔒 require a license key; everything else is available right after installation.

| Feature | Description |
|:---|:---|
| 🟦 Project board | The main view shows one small block per project, so today's items are visible at a glance; blocks can be reordered by drag and can be dropped into the archive area |
| 📝 Quick record | Confirmations, counts, text, date adjustment, and attachments; each project can also define its own fixed fields in the note |
| 📊 Data views | Week and month views; the main area and the sidebar stats page share the same overview |
| 📅 Future planning 🔒 | Edit schedules for future dates in the month view; requires a license |
| 📄 Markdown write-back | Every record is saved as ordinary Markdown that coexists with your journals and reviews |
| 🏷️ Project templates | Choose the recording shape when a project is created, so daily use stays light |
| 🗄️ Archive | Move projects out of the daily view while keeping their history |

## 3. How It Differs From A Typical Habit App

| Square | Typical habit apps |
|:---|:---|
| Data stays in Obsidian Markdown | Data is locked into a standalone app or a cloud account |
| No reminders, points, or social feed | Pushy reminders, make-up check-ins, leaderboards, badges |
| A light main board; charts are only for review | Charts and notifications take over the app |
| Can record counts, text, and attachments | Usually a plain checkmark |

## 4. Who It Is For

- You already record life, goals, or projects inside Obsidian
- A task list feels too cold, but a standalone habit app feels too far away from your notes
- You want more than "did it happen" — you want to keep "how much" and "what was going through my head"

## 5. License And Privacy

| Status | Available features |
|:---|:---|
| 🔓 Free | Up to 2 projects, with the core flow available to try |
| 🔒 Licensed | No project-count limit, and future planning editing in the month view unlocked |

- License keys are stored through Obsidian's built-in SecretStorage and verified locally through signature validation
- Project records are Markdown notes in your vault; plugin settings stay in local Obsidian plugin data
- No client-side telemetry

> [!CAUTION]
> Do not publish `.obsidian/plugins/square/data.json`. It may contain local settings, license state, and legacy configuration data.

To get a license key, search for **焦应行** on Xiaohongshu.

## 6. Installation

Square requires Obsidian `1.11.4` or later.

### 6.1 Community Plugins (recommended)

1. Open Obsidian settings and go to **Community plugins**.
2. Search for `Square`.
3. Install and enable the plugin.

### 6.2 BRAT

1. Install **BRAT** from the community plugins.
2. Open BRAT → **Add Beta plugin**.
3. Enter `https://github.com/jiaoyingxing/square`.
4. Enable **Square** in Obsidian settings after installation.

> BRAT updates automatically from GitHub Releases, so files do not need to be replaced by hand.

### 6.3 Manual Install

1. Download `main.js`, `manifest.json`, and `styles.css` from [GitHub Releases](https://github.com/jiaoyingxing/square/releases).
2. Put the three files into `.obsidian/plugins/square/` in your vault.
3. Restart Obsidian, or reload community plugins.
4. Enable **Square**.

> Use the install files attached to Release assets, not GitHub's auto-generated source archive.

## 7. License

- Distributed as closed-source software; the source code is not public.
- No source-code license is granted, and modified redistribution is not allowed.
- See [LICENSE](./LICENSE) for the full terms.

## 8. Contact

- Bugs, reproducible issues, and feature requests: [GitHub Issues](https://github.com/jiaoyingxing/square/issues)
- License keys and community: search **焦应行** on Xiaohongshu 🔍

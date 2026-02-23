<div align="center">

<img src="public/application screenshot.png" alt="MarkMerge Screenshot" width="900" style="border-radius: 12px; margin-bottom: 24px;" />

<h1>⟨M⟩ MarkMerge</h1>

<p><strong>Combine multiple Markdown files into one — instantly, privately, offline.</strong></p>

<p>
  <img src="https://img.shields.io/badge/License-MIT-8b5cf6?style=flat-square" alt="License" />
  <img src="https://img.shields.io/badge/Version-1.0.0-2dd4bf?style=flat-square" alt="Version" />
  <img src="https://img.shields.io/badge/Built%20With-Vanilla%20JS-f59e0b?style=flat-square&logo=javascript&logoColor=white" alt="JS" />
  <img src="https://img.shields.io/badge/Zero%20Dependencies-✓-10b981?style=flat-square" alt="No dependencies" />
  <img src="https://img.shields.io/badge/Works%20Offline-✓-6366f1?style=flat-square" alt="Offline" />
  <img src="https://img.shields.io/badge/No%20Server%20Required-✓-ec4899?style=flat-square" alt="No server" />
</p>

<p>
  <a href="#-features">Features</a> ·
  <a href="#-getting-started">Getting Started</a> ·
  <a href="#-usage">Usage</a> ·
  <a href="#-architecture">Architecture</a> ·
  <a href="#-keyboard--accessibility">Accessibility</a> ·
  <a href="#-contributing">Contributing</a> ·
  <a href="#-license">License</a>
</p>

</div>

---

## 📖 Overview

**MarkMerge** is a fast, browser-native tool for merging multiple Markdown (`.md` / `.markdown`) files into a single, clean output file. It runs entirely in your browser with **no server, no backend, no installation, and no data ever leaving your machine** — making it the ideal tool for developers, technical writers, students, and anyone who works heavily with Markdown.

### Why MarkMerge?

Combining documentation chapters, study notes, API references, or wiki pages by hand is tedious and error-prone. MarkMerge solves this by letting you:

- Drop all your files in at once
- Visually arrange them in the exact order you need
- Pick how files are separated in the output
- Preview the result live, then download or copy with one click

All of this happens **instantly**, with no file size limits imposed by a server, no upload wait times, and no privacy concerns.

---

## ✨ Features

### 🗂 Smart File Upload
- **Drag-and-drop** from your file manager — drop multiple files at once
- **Click-to-browse** via native OS file picker (multi-select supported)
- Accepts `.md` and `.markdown` files only; other formats are gracefully rejected with a toast notification
- Duplicate filenames are automatically detected and skipped

### 🔀 Visual Reordering
- Each uploaded file appears as a **draggable card** in the File Order panel
- Simply drag cards up or down to change the merge order
- Order numbers (`#1`, `#2`, …) update in real time as you rearrange

### ⚙️ Flexible Separators
Choose how files are joined in the combined output:

| Option | What's inserted between files |
|---|---|
| **Blank line** | `\n\n` — clean and minimal |
| **Horizontal rule** | `\n\n---\n\n` — visible section break |
| **Heading divider** | `\n\n## ──────────\n\n` — named section marker |
| **None** | `\n` — direct concatenation |

### 👁 Live Preview
- The combined output is rendered in real time in a **monospace preview pane** as you upload, reorder, or change the separator
- Updates are debounced using `requestAnimationFrame` for buttery-smooth, zero-jank rendering
- Live **line count** is shown in the preview header

### 📊 Real-Time Statistics
The stats bar shows:
- **File count** — how many files are currently loaded
- **Total characters** — combined character count across all files
- **Total lines** — combined line count

### 📥 One-Click Output
- **Download** — exports a single `.md` file named `combined_YYYYMMDD_HHMM.md` using a `Blob` URL (no server round-trip)
- **Copy to clipboard** — writes the full combined content to the clipboard via the Clipboard API
- **Clear all** — removes all uploaded files in one action

### 🔔 Toast Notifications
Contextual, animated notifications appear for every meaningful action:
- ✅ Green for successful operations (file added, download started, copy successful)
- ❌ Red for errors or warnings (invalid file type, duplicates, clipboard failure)
- ℹ️ Purple for informational events (file removed, cleared)

### 🎨 Premium UI
- Deep dark theme with a **navy/charcoal** base
- **Glassmorphism** cards with `backdrop-filter: blur`
- **Purple → teal** gradient accents
- Smooth micro-animations: fade-slide-in on file cards, hover lifts on buttons, animated drop-zone icon
- Fully **responsive** — adapts from wide desktop two-column layout to a stacked single-column on mobile
- Custom styled scrollbars in the preview pane

---

## 🚀 Getting Started

MarkMerge has **zero dependencies** and requires no installation, build step, or server. It runs directly in any modern browser as a static HTML file.

### Prerequisites

| Requirement | Minimum version |
|---|---|
| Any modern browser | Chrome 90+, Firefox 88+, Safari 14+, Edge 90+ |
| JavaScript | Enabled (required) |

> MarkMerge uses the **File API**, **FileReader API**, **Blob URLs**, **Clipboard API**, and **Drag and Drop API** — all natively supported in modern browsers with no polyfills needed.

### Installation

**Option 1 — Clone with Git**

```bash
git clone https://github.com/your-username/markmerge.git
cd markmerge
```

**Option 2 — Download ZIP**

Download the repository as a ZIP and extract it anywhere on your machine.

**Option 3 — Copy the three files**

The entire application is just three files. Copy them anywhere and open `index.html`:

```
index.html
styles.css
app.js
```

### Running

Simply open `index.html` in your browser:

- **Windows:** Double-click `index.html`, or right-click → *Open with* → your browser
- **macOS / Linux:** `open index.html` or drag the file into your browser

No `npm install`, no `npm run dev`, no localhost server required.

---

## 📋 Usage

### Step-by-Step

#### 1. Upload Your Files

Drop one or more `.md` files directly onto the **Upload Files** zone, or click anywhere in the zone to open the native file picker.

```
Supported: .md  .markdown
Rejected:  .txt  .pdf  .docx  (any non-Markdown format)
```

Files are read with `FileReader` as UTF-8 text strings — large files are handled gracefully without freezing the UI.

#### 2. Reorder (if needed)

Each file appears as a card in the **File Order** panel, numbered `#1`, `#2`, etc. Drag any card to change its position in the merge sequence. The live preview updates immediately.

#### 3. Choose a Separator

Select how the files should be separated in the output from the **Separator between files** dropdown:

- Use **Blank line** for seamless prose documents
- Use **Horizontal rule** to add visual `---` breaks between sections
- Use **Heading divider** for a structured document with section markers
- Use **None** for a raw, direct concatenation

#### 4. Preview

The **Live Preview** pane on the right shows the exact content that will be in your output file, rendered in a monospace font. The line count is displayed in the panel header.

#### 5. Download or Copy

- Click **⬇ Download .md** to save the file to your Downloads folder, named `combined_YYYYMMDD_HHMM.md`
- Click **⎘ Copy** to copy the entire content to your clipboard
- Click **✕ Clear** to remove all files and start fresh

---

## 🏗 Architecture

MarkMerge is intentionally minimal — no frameworks, no bundlers, no build pipeline. The entire application is ~800 lines of hand-written, clean vanilla JavaScript, HTML, and CSS.

### File Structure

```
markmerge/
├── index.html              # App shell — layout, semantic HTML
├── styles.css              # Design system — tokens, components, animations
├── app.js                  # Application logic — 3 focused classes
└── public/
    └── application screenshot.png
```

### JavaScript Architecture

The application is split into three focused, single-responsibility classes:

```
┌─────────────────────────────────────────────────────┐
│                    UIController                      │
│  Wires all DOM events to FileManager and Toast.      │
│  Orchestrates rendering on every state change.       │
└───────────────────┬─────────────────┬───────────────┘
                    │                 │
        ┌───────────▼──────┐  ┌───────▼───────┐
        │   FileManager    │  │     Toast      │
        │                  │  │                │
        │ - addFiles()     │  │ - show()       │
        │ - removeById()   │  │   (success/    │
        │ - reorder()      │  │    error/info) │
        │ - combine()      │  └───────────────┘
        │ - clear()        │
        └──────────────────┘
```

#### `FileManager`
Tracks the file list as an ordered array of `{ id, file, name, size, content }` entries. Exposes methods for adding, removing, reordering, and combining files. Fires an `onChange` callback whenever the state changes.

#### `UIController`
The main orchestrator. Holds references to all DOM elements and binds event listeners on construction. Calls `_render()` on every `FileManager.onChange` event, which in turn calls four atomic render methods: `_renderList()`, `_renderStats()`, `_renderPreview()`, and `_renderButtons()`.

#### `Toast`
A lightweight, self-managing notification system. Creates animated toast elements, appends them to a fixed `#toast-container`, and removes them after a configurable duration.

### Performance Decisions

| Decision | Rationale |
|---|---|
| `FileReader` with async/await | Non-blocking; keeps the UI responsive while reading large files |
| `requestAnimationFrame` debounce on preview | Prevents redundant re-renders during rapid state changes |
| `Blob` URL for download | No server round-trip; works offline; handles arbitrarily large files |
| `textContent` for preview | No HTML parsing or sanitization needed; safe and fast for raw Markdown |
| `e.stopPropagation()` on list-item drop | Prevents file-reorder drags from accidentally triggering the OS-drop handler |

### CSS Design System

All design tokens are defined as CSS custom properties on `:root`:

```css
--bg           Deep navy background
--bg-card      Glassmorphism card surface (rgba, 4% white)
--purple       #8b5cf6  — primary accent
--teal         #2dd4bf  — secondary accent
--border       Subtle 7% white border
--radius       14px card corner radius
--transition   0.2s cubic-bezier easing for all transitions
```

---

## ⌨️ Keyboard & Accessibility

MarkMerge is built with accessibility as a first-class concern:

| Element | Accessible feature |
|---|---|
| Drop zone | `role="button"`, `tabindex="0"`, descriptive `aria-label` |
| File list | `aria-label="Uploaded files, drag to reorder"` |
| Stat badges | `aria-live="polite"` for screen reader announcements |
| Toast container | `aria-live="assertive"`, `aria-atomic="true"` |
| Remove buttons | Unique `aria-label="Remove [filename]"` per file |
| Action buttons | `aria-label` attributes on all three buttons |
| Preview | `aria-label="Combined markdown preview"` on the `<pre>` element |

---

## 🗺 Roadmap

The following enhancements are planned for future releases:

- [ ] **Rendered HTML preview** — toggle between raw Markdown and rendered HTML preview
- [ ] **Custom filename** — allow the user to specify the output filename before downloading
- [ ] **Persistent order** — save the file list to `localStorage` so it survives page refreshes
- [ ] **Prefix/suffix injection** — optionally prepend a filename heading above each file's content
- [ ] **Merge history** — keep a log of the last N combine operations with re-download links
- [ ] **PWA support** — add a `manifest.json` and service worker for fully installable offline app
- [ ] **CLI version** — a Node.js CLI wrapper (`npx markmerge file1.md file2.md -o out.md`)

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

### Getting Started

```bash
# Fork the repository, then clone your fork
git clone https://github.com/your-username/markmerge.git
cd markmerge

# Create a feature branch
git checkout -b feature/my-new-feature

# Make your changes (no build step needed!)
# Open index.html in a browser to test

# Commit using conventional commits
git commit -m "feat: add rendered HTML preview toggle"

# Push and open a pull request
git push origin feature/my-new-feature
```

### Commit Convention

This project uses [Conventional Commits](https://www.conventionalcommits.org/):

| Prefix | Use for |
|---|---|
| `feat:` | New features |
| `fix:` | Bug fixes |
| `style:` | CSS / visual changes |
| `docs:` | Documentation updates |
| `refactor:` | Code restructuring without behavior change |
| `chore:` | Maintenance tasks |

### Code Style

- Vanilla JavaScript only — no frameworks or build tools
- `'use strict'` at the top of every JS file
- Descriptive variable names; no single-letter variables outside loops
- Comments for every non-obvious logic block
- CSS custom properties for all design tokens — no hardcoded color values

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.

```
MIT License

Copyright (c) 2026 MarkMerge Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

---

## 🙏 Acknowledgements

- Inspired by the Markdown ecosystem and the need for fast, private, local tooling
- Typography powered by [Inter](https://rsms.me/inter/) and [JetBrains Mono](https://www.jetbrains.com/lp/mono/) via Google Fonts
- Design influenced by modern glassmorphism UI trends

---

<div align="center">
  <sub>Built with ❤️ by developers, for developers — no clouds required.</sub>
</div>

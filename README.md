![README Studio Banner](./assets/banner.svg)

# README Studio

> **Visually architect star-worthy GitHub Project & Profile READMEs with modular drag-and-drop sections, a Shields.io badge workshop, a live GitHub-accurate Markdown preview, and a built-in custom SVG Hero Banner generator.**

[![License: MIT](https://img.shields.io/badge/License-MIT-0969DA.svg?style=flat-square)](./LICENSE)
[![Zero Build](https://img.shields.io/badge/Build-Zero_Dependencies-10B981.svg?style=flat-square)](#quick-start)
[![Offline First](https://img.shields.io/badge/Runtime-100%25_Client_Side-0F172A.svg?style=flat-square)](#features)
[![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-FB7185.svg?style=flat-square)](#contributing)

---

## Why README Studio?

Your `README.md` is your repository's landing page — yet most open-source tools ship with empty markdown skeletons or bloated, inconsistent copy-pasted templates. **README Studio** gives you a zero-build documentation workbench right in your browser:

- **Dual Mode Architecture** — Craft **Project READMEs** (Open-Source Library, Web App, CLI Tool, AI/ML Project) or a **GitHub Profile README** (`username/username`) in one click.
- **Modular Section Composer** — Toggle, edit, and reorder blocks via **Drag-and-Drop** or **Up/Down** controls: Hero Header, Badge Row, Feature Grid, Quick Start, Usage Example, Screenshot Slot, Architecture Diagram (Mermaid or ASCII), Roadmap Checklist, Contributing & License, plus Profile Bio / Stats / Tech Stack.
- **Built-In Custom SVG Hero Banner Generator** — Design a crisp `1200×400` `banner.svg` with 4 architectural layouts (*Editorial Grid*, *Terminal Window*, *Minimal Swiss*, *Geometric Waves*) and 6 curated color palettes. Download `banner.svg` in one click and automatically wire `![Banner](./assets/banner.svg)` into your README.
- **Interactive Shields.io Badge Workshop** — Add presets (MIT License, Stars, Forks, Build Passing, PRs Welcome, Version, JS/TS/Python/Rust) or build custom badges (`flat`, `flat-square`, `for-the-badge`) with instant local SVG preview.
- **Live GitHub-Accurate Split Preview** — Side-by-side **Rendered Preview** (with Light & Dark GitHub themes) and **Raw Markdown** view, powered by a safe, zero-dependency Markdown renderer.
- **README Quality Score** — Real-time 0–100 score checklist verifying banner, badges, quick start, features, usage example, visual demo slot, architecture/roadmap, and license.

---

## Quick Start

No Node.js build pipeline, no bundler, no external CDNs:

```bash
git clone https://github.com/YOUR_USERNAME/readme-studio.git
cd readme-studio
# Open index.html directly in your browser, or run a static server:
npx serve .
```

### Deploy Free on GitHub Pages

1. Push or fork this repository to GitHub.
2. Open **Settings → Pages**.
3. Set **Source** to **Deploy from a branch** → `main` → `/ (root)`.
4. Click **Save**. Your live README Studio workbench will deploy automatically at `https://YOUR_USERNAME.github.io/readme-studio/`.

---

## Generated Workflow

```text
1. Pick Mode & Template  ──►  Project (Library / Web / CLI / AI) or GitHub Profile
2. Design Hero Banner    ──►  Customize layout & palette  ──►  Download assets/banner.svg
3. Compose & Reorder     ──►  Drag modular blocks + craft Shields.io badges
4. Verify Quality Score  ──►  Hit 100/100 in GitHub Light/Dark preview
5. Export                ──►  Copy Markdown or Download README.md
```

---

## Contributing

Contributions, new templates, and SVG banner layouts are welcome! Fork the repo, make your changes to `index.html`, `styles.css`, or `app.js`, and open a Pull Request.

## License

MIT © 2026 — Free to use, fork, and deploy.

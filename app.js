(() => {
  "use strict";

  const STORAGE_KEY = "readme_studio_v1";

  const PALETTES = [
    { id: "midnight-coral", name: "Midnight Coral", bg1: "#0B1120", bg2: "#111827", surface: "#1E293B", border: "#334155", text: "#FFFFFF", muted: "#94A3B8", accent1: "#38BDF8", accent2: "#FB7185" },
    { id: "github-slate", name: "GitHub Slate", bg1: "#0D1117", bg2: "#161B22", surface: "#21262D", border: "#30363D", text: "#F0F6FC", muted: "#8B949E", accent1: "#58A6FF", accent2: "#3FB950" },
    { id: "emerald-paper", name: "Emerald Paper", bg1: "#FAF7F0", bg2: "#EFE9DC", surface: "#FFFFFF", border: "#D3C8B4", text: "#1A1916", muted: "#5C574E", accent1: "#1B6B4A", accent2: "#A63429" },
    { id: "arctic-sky", name: "Arctic Sky", bg1: "#F0F9FF", bg2: "#E0F2FE", surface: "#FFFFFF", border: "#BAE6FD", text: "#0C4A6E", muted: "#335C7A", accent1: "#0284C7", accent2: "#2563EB" },
    { id: "obsidian-gold", name: "Obsidian Gold", bg1: "#121212", bg2: "#1C1917", surface: "#292524", border: "#44403C", text: "#FAFAF9", muted: "#A8A29E", accent1: "#F59E0B", accent2: "#FBBF24" },
    { id: "sunset-ember", name: "Sunset Ember", bg1: "#1E1024", bg2: "#2C1329", surface: "#3B1B37", border: "#5B2A55", text: "#FFF5F7", muted: "#D8B4CE", accent1: "#F97316", accent2: "#EC4899" }
  ];

  const BADGE_PRESETS = [
    { label: "License", message: "MIT", color: "0969DA", style: "flat-square", link: "./LICENSE" },
    { label: "GitHub Stars", message: "1.2k", color: "F59E0B", style: "flat-square", link: "https://github.com/username/repo/stargazers" },
    { label: "GitHub Forks", message: "240", color: "6366F1", style: "flat-square", link: "https://github.com/username/repo/network/members" },
    { label: "Build", message: "Passing", color: "1A7F37", style: "flat-square", link: "#" },
    { label: "PRs", message: "Welcome", color: "E11D48", style: "flat-square", link: "#contributing" },
    { label: "Version", message: "v1.0.0", color: "0284C7", style: "flat-square", link: "#" },
    { label: "Made With", message: "JavaScript", color: "D97706", style: "flat-square", link: "#" },
    { label: "Made With", message: "TypeScript", color: "3178C6", style: "flat-square", link: "#" },
    { label: "Made With", message: "Python", color: "3776AB", style: "flat-square", link: "#" },
    { label: "Made With", message: "Rust", color: "B7410E", style: "flat-square", link: "#" },
    { label: "Dependencies", message: "Zero", color: "0F172A", style: "flat-square", link: "#" },
    { label: "Coverage", message: "98%", color: "16A34A", style: "flat-square", link: "#" }
  ];

  const QUICK_SWATCHES = ["0969DA", "1A7F37", "E11D48", "F59E0B", "7C3AED", "0284C7", "0F172A", "EA580C", "0D9488", "4F46E5"];

  // =========================================================================
  // Templates (4 Project Templates + 1 GitHub Profile Template)
  // =========================================================================
  function createProjectTemplate(key) {
    const basePresets = {
      library: {
        banner: {
          enabled: true,
          title: "pulse-cache",
          tagline: "ZERO-DEPENDENCY · TYPESCRIPT",
          subtitle: "Sub-millisecond, memory-bounded LRU & TTL cache for Node.js, Edge Workers, and browsers.",
          layout: "editorial",
          palette: "midnight-coral",
          dimensions: "1200x400"
        },
        badges: [
          { label: "License", message: "MIT", color: "0969DA", style: "flat-square", link: "./LICENSE" },
          { label: "Build", message: "Passing", color: "1A7F37", style: "flat-square", link: "#" },
          { label: "Version", message: "v2.1.0", color: "0284C7", style: "flat-square", link: "#" },
          { label: "Dependencies", message: "Zero", color: "0F172A", style: "flat-square", link: "#" },
          { label: "PRs", message: "Welcome", color: "E11D48", style: "flat-square", link: "#contributing" }
        ],
        sections: [
          {
            id: "hero",
            kind: "hero",
            label: "Hero Header & Tagline",
            enabled: true,
            title: "pulse-cache",
            tagline: "Predictable, O(1) memory-bounded caching with automatic TTL eviction and zero runtime dependencies.",
            align: "left"
          },
          {
            id: "badges",
            kind: "badges",
            label: "Shields.io Badge Row",
            enabled: true
          },
          {
            id: "features",
            kind: "features",
            label: "Feature Grid",
            enabled: true,
            heading: "Features",
            format: "table",
            items: [
              "O(1) Operations | Doubly-linked list + Map lookups keep get/set constant-time under heavy load.",
              "Deterministic TTL | Lazy & sweep expiration guarantees stale entries never leak past budget.",
              "Edge & Browser Ready | 1.8 kB gzipped ESM with strict TypeScript definitions and zero Node polyfills.",
              "Built-in Telemetry | Track hit ratio, evictions, and memory footprint with a single `.stats()` call."
            ].join("\n")
          },
          {
            id: "quickstart",
            kind: "quickstart",
            label: "Quick Start / Installation",
            enabled: true,
            heading: "Quick Start",
            intro: "Install with your preferred package manager:",
            lang: "bash",
            code: "npm install pulse-cache\n# or\npnpm add pulse-cache"
          },
          {
            id: "usage",
            kind: "usage",
            label: "Usage Code Example",
            enabled: true,
            heading: "Usage",
            intro: "Create a typed cache instance with an explicit entry cap and default TTL:",
            lang: "ts",
            code: "import { PulseCache } from 'pulse-cache';\n\nconst cache = new PulseCache<string, User>({\n  maxEntries: 1000,\n  ttlMs: 60_000,\n});\n\ncache.set('usr_42', { name: 'Ada', role: 'admin' });\nconst user = cache.get('usr_42');\nconsole.log(cache.stats()); // { hits: 1, misses: 0, size: 1 }"
          },
          {
            id: "screenshot",
            kind: "screenshot",
            label: "Benchmark / Demo Slot",
            enabled: true,
            heading: "Benchmarks & Preview",
            caption: "Drop a screenshot or benchmark chart into ./assets/demo.png",
            imagePath: "./assets/demo.png",
            altText: "pulse-cache throughput benchmark comparison"
          },
          {
            id: "architecture",
            kind: "architecture",
            label: "Architecture Diagram",
            enabled: true,
            heading: "Architecture",
            diagramMode: "mermaid",
            mermaidCode: "flowchart LR\n  Client[Caller get/set] --> Map[Hash Index O(1)]\n  Map --> DLL[Recency Doubly-Linked List]\n  DLL --> Evict{Over maxEntries?}\n  Evict -- Yes --> Tail[Evict LRU Tail]\n  Evict -- No --> Stats[Update Hit/Miss Counters]",
            asciiCode: "Caller get/set ──► Hash Index O(1) ──► Recency Doubly-Linked List\n                                              │\n                                   [Over maxEntries?]\n                                    ├─ Yes ──► Evict LRU Tail\n                                    └─ No  ──► Update Hit/Miss Counters"
          },
          {
            id: "roadmap",
            kind: "roadmap",
            label: "Roadmap Checklist",
            enabled: true,
            heading: "Roadmap",
            items: [
              "[x] O(1) LRU + per-key TTL overrides",
              "[x] Zero-dependency ESM + CJS dual build",
              "[ ] Optional byte-size weight budgets",
              "[ ] Stale-while-revalidate async loader helper"
            ].join("\n")
          },
          {
            id: "contributing",
            kind: "contributing",
            label: "Contributing & License",
            enabled: true,
            heading: "Contributing & License",
            contributingText: "Pull requests are welcome! Run `npm test` before opening a PR, and open an issue first for major API changes.",
            licenseName: "MIT",
            licenseYear: "2026",
            author: "Your Name"
          }
        ]
      },
      webapp: {
        banner: {
          enabled: true,
          title: "CanvasBoard",
          tagline: "LOCAL-FIRST · ZERO LOGIN",
          subtitle: "Infinite whiteboard & architecture sketchpad that stores everything in your browser with instant SVG export.",
          layout: "waves",
          palette: "arctic-sky",
          dimensions: "1200x400"
        },
        badges: [
          { label: "License", message: "MIT", color: "0969DA", style: "flat-square", link: "./LICENSE" },
          { label: "Deploy", message: "GitHub Pages", color: "1A7F37", style: "flat-square", link: "#" },
          { label: "Offline", message: "100% Ready", color: "0284C7", style: "flat-square", link: "#" },
          { label: "Made With", message: "TypeScript", color: "3178C6", style: "flat-square", link: "#" }
        ],
        sections: [
          {
            id: "hero",
            kind: "hero",
            label: "Hero Header & Tagline",
            enabled: true,
            title: "CanvasBoard",
            tagline: "Fast, privacy-first visual diagramming in your browser — no account wall, no cloud lock-in.",
            align: "left"
          },
          { id: "badges", kind: "badges", label: "Shields.io Badge Row", enabled: true },
          {
            id: "features",
            kind: "features",
            label: "Feature Grid",
            enabled: true,
            heading: "Highlights",
            format: "bullets",
            items: [
              "Local-First Persistence | Auto-saves every stroke to IndexedDB so your boards survive refreshes offline.",
              "Crisp Vector Exports | Export publication-ready SVG, PNG, or clean JSON snapshots in one click.",
              "Keyboard-Driven Flow | First-class shortcuts (`R` rectangle, `A` arrow, `Cmd+K` command bar).",
              "Dark & Light Themes | Adaptive canvas contrast designed for docs, slides, and READMEs."
            ].join("\n")
          },
          {
            id: "screenshot",
            kind: "screenshot",
            label: "App Screenshot Slot",
            enabled: true,
            heading: "Live Interface",
            caption: "Replace ./assets/screenshot.png with a crisp 16:9 screenshot of your app.",
            imagePath: "./assets/screenshot.png",
            altText: "CanvasBoard workspace screenshot"
          },
          {
            id: "quickstart",
            kind: "quickstart",
            label: "Quick Start / Local Dev",
            enabled: true,
            heading: "Quick Start",
            intro: "Clone the repository and start the local development server:",
            lang: "bash",
            code: "git clone https://github.com/username/canvasboard.git\ncd canvasboard\nnpm install && npm run dev"
          },
          {
            id: "usage",
            kind: "usage",
            label: "Embed / Configuration Example",
            enabled: true,
            heading: "Configuration",
            intro: "Customize default canvas settings via `canvas.config.ts`:",
            lang: "ts",
            code: "export default {\n  gridSize: 16,\n  snapToGrid: true,\n  exportScale: 2,\n  theme: 'system',\n};"
          },
          {
            id: "architecture",
            kind: "architecture",
            label: "Architecture Diagram",
            enabled: true,
            heading: "Architecture",
            diagramMode: "ascii",
            mermaidCode: "flowchart TD\n  UI[Canvas UI] --> Store[Reactive State]\n  Store --> IDB[(IndexedDB)]\n  Store --> Export[SVG / PNG Exporter]",
            asciiCode: "┌───────────────┐     ┌────────────────┐     ┌──────────────────┐\n│  Pointer UI   │ ──► │ Reactive Store │ ──► │  SVG / PNG Core  │\n└───────────────┘     └───────┬────────┘     └──────────────────┘\n                              ▼\n                       [ IndexedDB ]"
          },
          {
            id: "roadmap",
            kind: "roadmap",
            label: "Roadmap Checklist",
            enabled: true,
            heading: "Roadmap",
            items: [
              "[x] Infinite pan & zoom canvas",
              "[x] Smart elbow connectors & SVG export",
              "[ ] Optional WebRTC peer-to-peer multiplayer",
              "[ ] Mermaid import/export bridge"
            ].join("\n")
          },
          {
            id: "contributing",
            kind: "contributing",
            label: "Contributing & License",
            enabled: true,
            heading: "Contributing & License",
            contributingText: "Bug reports, UI polish, and feature PRs are warmly welcomed. Check the `good first issue` label to jump in.",
            licenseName: "MIT",
            licenseYear: "2026",
            author: "Your Name"
          }
        ]
      },
      cli: {
        banner: {
          enabled: true,
          title: "envguard",
          tagline: "CLI TOOL · ZERO CONFIG",
          subtitle: "Validate .env files against typed schemas, catch leaked secrets, and prevent broken deploys in 15ms.",
          layout: "terminal",
          palette: "github-slate",
          dimensions: "1200x400"
        },
        badges: [
          { label: "License", message: "MIT", color: "0969DA", style: "flat-square", link: "./LICENSE" },
          { label: "Made With", message: "Rust", color: "B7410E", style: "flat-square", link: "#" },
          { label: "Version", message: "v1.4.2", color: "1A7F37", style: "flat-square", link: "#" },
          { label: "PRs", message: "Welcome", color: "E11D48", style: "flat-square", link: "#contributing" }
        ],
        sections: [
          {
            id: "hero",
            kind: "hero",
            label: "Hero Header & Tagline",
            enabled: true,
            title: "envguard",
            tagline: "Catch missing environment variables and accidental secret leaks before CI even starts.",
            align: "left"
          },
          { id: "badges", kind: "badges", label: "Shields.io Badge Row", enabled: true },
          {
            id: "features",
            kind: "features",
            label: "Feature Grid",
            enabled: true,
            heading: "Why envguard?",
            format: "table",
            items: [
              "Schema Diffing | Compare `.env` against `.env.example` with type & regex rules.",
              "Secret Entropy Scan | Flags high-entropy tokens accidentally committed to git.",
              "CI Exit Codes | Returns crisp non-zero exit codes with GitHub Actions annotations.",
              "Single Binary | Zero runtime setup — runs locally in under 15 milliseconds."
            ].join("\n")
          },
          {
            id: "quickstart",
            kind: "quickstart",
            label: "Installation",
            enabled: true,
            heading: "Installation",
            intro: "Install via Homebrew, Cargo, or run directly with `npx`:",
            lang: "bash",
            code: "brew install username/tap/envguard\n# or\ncargo install envguard"
          },
          {
            id: "usage",
            kind: "usage",
            label: "CLI Usage & Flags",
            enabled: true,
            heading: "Usage",
            intro: "Run `envguard check` in any project directory or wire it into a pre-commit hook:",
            lang: "bash",
            code: "$ envguard check --schema .env.example --strict\n\n  ✓ DATABASE_URL       (url)\n  ✓ STRIPE_SECRET_KEY  (prefix: sk_)\n  ✗ REDIS_HOST         missing required variable\n\nFailed 1 check in 11ms (exit code 1)"
          },
          {
            id: "screenshot",
            kind: "screenshot",
            label: "Terminal Demo GIF Slot",
            enabled: true,
            heading: "Terminal Demo",
            caption: "Record a short asciinema / VHS GIF and save it to ./assets/cli-demo.gif",
            imagePath: "./assets/cli-demo.gif",
            altText: "envguard CLI terminal walkthrough"
          },
          {
            id: "architecture",
            kind: "architecture",
            label: "Architecture Pipeline",
            enabled: true,
            heading: "Pipeline",
            diagramMode: "ascii",
            mermaidCode: "flowchart LR\n  Env[.env] --> Parser[Zero-Copy Parser]\n  Schema[.env.example] --> Parser\n  Parser --> Rules[Type & Secret Rules]\n  Rules --> Report[TTY / JSON / SARIF]",
            asciiCode: ".env + .env.example ──► Parser ──► Type & Secret Rules ──► TTY / JSON / SARIF"
          },
          {
            id: "roadmap",
            kind: "roadmap",
            label: "Roadmap Checklist",
            enabled: true,
            heading: "Roadmap",
            items: [
              "[x] Strict `.env.example` schema validation",
              "[x] GitHub Actions SARIF output",
              "[ ] Interactive `envguard init` wizard",
              "[ ] Encrypted `.env.vault` diff mode"
            ].join("\n")
          },
          {
            id: "contributing",
            kind: "contributing",
            label: "Contributing & License",
            enabled: true,
            heading: "Contributing & License",
            contributingText: "Issues and PRs are welcome! Run `cargo test` and `cargo clippy` before submitting.",
            licenseName: "MIT",
            licenseYear: "2026",
            author: "Your Name"
          }
        ]
      },
      aiml: {
        banner: {
          enabled: true,
          title: "tiny-eval",
          tagline: "AI / ML · REPRODUCIBLE EVALS",
          subtitle: "Lightweight, deterministic LLM prompt & model evaluation harness with side-by-side diff reports.",
          layout: "swiss",
          palette: "obsidian-gold",
          dimensions: "1200x400"
        },
        badges: [
          { label: "License", message: "MIT", color: "0969DA", style: "flat-square", link: "./LICENSE" },
          { label: "Made With", message: "Python", color: "3776AB", style: "flat-square", link: "#" },
          { label: "Coverage", message: "98%", color: "16A34A", style: "flat-square", link: "#" },
          { label: "Version", message: "v0.9.0", color: "F59E0B", style: "flat-square", link: "#" }
        ],
        sections: [
          {
            id: "hero",
            kind: "hero",
            label: "Hero Header & Tagline",
            enabled: true,
            title: "tiny-eval",
            tagline: "Measure prompt regressions, latency, and token cost across models in a single YAML suite.",
            align: "left"
          },
          { id: "badges", kind: "badges", label: "Shields.io Badge Row", enabled: true },
          {
            id: "features",
            kind: "features",
            label: "Feature Grid",
            enabled: true,
            heading: "Key Capabilities",
            format: "table",
            items: [
              "Deterministic Grading | Mix exact-match, JSON schema validation, and LLM-as-a-judge rubrics.",
              "Provider Agnostic | Benchmark OpenAI, Anthropic, Gemini, and local Ollama models side-by-side.",
              "Zero-Boilerplate Reports | Outputs clean Markdown & HTML regression tables for every Pull Request.",
              "Cached Runs | Content-addressed response cache saves API spend during prompt iteration."
            ].join("\n")
          },
          {
            id: "quickstart",
            kind: "quickstart",
            label: "Quick Start / Installation",
            enabled: true,
            heading: "Quick Start",
            intro: "Install with `uv` or `pip` (Python 3.10+):",
            lang: "bash",
            code: "uv pip install tiny-eval\n# Initialize a sample eval suite\ntiny-eval init"
          },
          {
            id: "usage",
            kind: "usage",
            label: "Usage Code Example",
            enabled: true,
            heading: "Usage",
            intro: "Define test cases in Python or YAML and run across multiple models:",
            lang: "python",
            code: "from tiny_eval import Suite, exact_match, json_valid\n\nsuite = Suite('extraction-v1')\nsuite.add(\n    prompt='Extract invoice total as JSON: Total due $142.50',\n    checks=[json_valid(), exact_match('142.50', key='total')],\n)\n\nreport = suite.run(models=['gemini-2.5-flash', 'gpt-4o-mini'])\nreport.print_table()"
          },
          {
            id: "screenshot",
            kind: "screenshot",
            label: "Eval Report Preview Slot",
            enabled: true,
            heading: "Regression Matrix Preview",
            caption: "Save an exported evaluation matrix screenshot at ./assets/eval-matrix.png",
            imagePath: "./assets/eval-matrix.png",
            altText: "tiny-eval model accuracy and latency comparison chart"
          },
          {
            id: "architecture",
            kind: "architecture",
            label: "Architecture Diagram",
            enabled: true,
            heading: "Evaluation Pipeline",
            diagramMode: "mermaid",
            mermaidCode: "flowchart LR\n  Dataset[YAML / JSONL Cases] --> Runner[Async Concurrent Runner]\n  Runner --> Cache[(Disk Response Cache)]\n  Runner --> Graders[Deterministic + Rubric Graders]\n  Graders --> Diff[PR Markdown Diff Table]",
            asciiCode: "Dataset ──► Async Runner ──► Disk Cache ──► Graders ──► PR Diff Table"
          },
          {
            id: "roadmap",
            kind: "roadmap",
            label: "Roadmap Checklist",
            enabled: true,
            heading: "Roadmap",
            items: [
              "[x] Content-addressed disk caching",
              "[x] Markdown & JSON diff reports",
              "[ ] Multi-turn agent trajectory assertions",
              "[ ] Built-in latency percentile sparklines"
            ].join("\n")
          },
          {
            id: "contributing",
            kind: "contributing",
            label: "Contributing & License",
            enabled: true,
            heading: "Contributing & License",
            contributingText: "New graders and model adapters are welcome! See `CONTRIBUTING.md` and run `pytest` before opening a PR.",
            licenseName: "MIT",
            licenseYear: "2026",
            author: "Your Name"
          }
        ]
      }
    };

    const chosen = basePresets[key] || basePresets.library;
    return JSON.parse(JSON.stringify(chosen));
  }

  function createProfileTemplate() {
    return {
      banner: {
        enabled: true,
        title: "Hi, I'm Alex Rivera",
        tagline: "FULL-STACK ENGINEER · OPEN SOURCE",
        subtitle: "Building fast developer tools, local-first web apps, and thoughtful UI systems.",
        layout: "editorial",
        palette: "sunset-ember",
        dimensions: "1200x400"
      },
      badges: [
        { label: "Location", message: "Remote / Worldwide", color: "0969DA", style: "flat-square", link: "#" },
        { label: "Focus", message: "DevTools & AI", color: "7C3AED", style: "flat-square", link: "#" },
        { label: "Open Source", message: "Maintainer", color: "1A7F37", style: "flat-square", link: "#" },
        { label: "Portfolio", message: "alexrivera.dev", color: "E11D48", style: "flat-square", link: "https://github.com/username" }
      ],
      sections: [
        {
          id: "hero",
          kind: "hero",
          label: "Profile Greeting & Bio",
          enabled: true,
          title: "Hey there, I'm Alex",
          tagline: "Software engineer obsessed with zero-latency developer tools, clean APIs, and shipping useful open source.",
          align: "left"
        },
        { id: "badges", kind: "badges", label: "Social & Status Badges", enabled: true },
        {
          id: "about",
          kind: "about",
          label: "Currently Working On",
          enabled: true,
          heading: "About Me",
          items: [
            "Currently building **local-first developer workbenches** and lightweight CLI tools",
            "Writing about **systems performance, TypeScript, and interface craft**",
            "Always happy to collaborate on **open-source DX & tooling**",
            "Fun fact: I keep every side project under 0 external runtime dependencies"
          ].join("\n")
        },
        {
          id: "techstack",
          kind: "techstack",
          label: "Tech Stack",
          enabled: true,
          heading: "Tech Stack",
          items: [
            "Languages | TypeScript, Rust, Python, Go, SQL",
            "Frontend | React, Vanilla Web Components, SVG, CSS Architecture",
            "Backend & Edge | Node.js, Cloudflare Workers, PostgreSQL, SQLite",
            "Tooling | Git, Docker, GitHub Actions, Linux"
          ].join("\n")
        },
        {
          id: "featured",
          kind: "features",
          label: "Featured Projects",
          enabled: true,
          heading: "Featured Projects",
          format: "table",
          items: [
            "[pulse-cache](https://github.com/username/pulse-cache) | Zero-dependency O(1) LRU & TTL cache for TypeScript & Edge.",
            "[envguard](https://github.com/username/envguard) | Blazing-fast Rust CLI to validate `.env` schemas in CI.",
            "[readme-studio](https://github.com/username/readme-studio) | Visual GitHub README architect & custom SVG banner generator."
          ].join("\n")
        },
        {
          id: "stats",
          kind: "stats",
          label: "GitHub Profile Stats",
          enabled: true,
          heading: "GitHub Snapshot",
          username: "octocat",
          theme: "tokyonight",
          showStreak: true,
          showTopLangs: true
        },
        {
          id: "roadmap",
          kind: "roadmap",
          label: "2026 Goals Checklist",
          enabled: true,
          heading: "2026 Focus",
          items: [
            "[x] Ship 3 zero-dependency open-source developer utilities",
            "[x] Publish technical deep dives on SVG & browser performance",
            "[ ] Speak at a local web engineering meetup",
            "[ ] Contribute to 5 community-maintained OSS repos"
          ].join("\n")
        },
        {
          id: "contributing",
          kind: "contributing",
          label: "Connect & Collab",
          enabled: true,
          heading: "Let's Connect",
          contributingText: "DMs and GitHub Discussions are always open! Reach out if you want to pair on open-source tooling or swap notes on developer experience.",
          licenseName: "MIT",
          licenseYear: "2026",
          author: "Alex Rivera"
        }
      ]
    };
  }

  // =========================================================================
  // Application State
  // =========================================================================
  let state = {
    mode: "project",
    templateKey: "library",
    previewTab: "rendered",
    previewTheme: "light",
    activeLeftTab: "sections",
    expandedIds: ["hero"],
    projectDoc: createProjectTemplate("library"),
    profileDoc: createProfileTemplate()
  };

  let dragSourceId = null;
  const el = {};

  function activeDoc() {
    return state.mode === "profile" ? state.profileDoc : state.projectDoc;
  }

  function cacheDom() {
    const ids = [
      "btnModeProject", "btnModeProfile", "templatePickerWrap", "templateSelect",
      "scoreWrap", "btnScoreToggle", "scoreDot", "scoreValue", "scorePopover", "scoreSummaryLabel", "scoreList",
      "btnResetDraft", "btnCopyMarkdown", "btnDownloadReadme",
      "tabSectionCount", "tabBadgeCount", "tabPanelSections", "tabPanelBanner", "tabPanelBadges",
      "btnExpandCollapseAll", "sectionsList",
      "bannerAutoInsert", "bannerPreviewFrame", "btnCopySvgCode", "btnDownloadBanner",
      "bannerTitle", "bannerTagline", "bannerSubtitle", "bannerLayout", "bannerDimensions", "bannerPaletteGrid",
      "btnClearBadges", "activeBadgesList", "badgePresetsGrid", "customBadgePreview",
      "badgeLabel", "badgeMessage", "badgeStyle", "badgeColorPicker", "badgeColorHex", "badgeLink",
      "badgeQuickSwatches", "btnAddCustomBadge",
      "btnViewPreview", "btnViewRaw", "docStats", "previewThemeToggle",
      "renderedPane", "ghModeTag", "markdownPreview", "rawPane", "btnCopyRawInline", "rawMarkdownOutput", "toast"
    ];
    for (const id of ids) {
      el[id] = document.getElementById(id);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      // Ignore storage failures
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.projectDoc && parsed.profileDoc) {
          state = {
            ...state,
            ...parsed,
            expandedIds: Array.isArray(parsed.expandedIds) ? parsed.expandedIds : ["hero"]
          };
          return;
        }
      }
    } catch (_err) {
      // Use defaults
    }
  }

  // =========================================================================
  // Escaping & Safe URL Helpers
  // =========================================================================
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeXml(str) {
    return escapeHtml(str);
  }

  function sanitizeHref(url) {
    const trimmed = String(url || "").trim();
    if (!trimmed) return "#";
    if (/^(https?:\/\/|mailto:|#|\.\/|\/)/i.test(trimmed)) {
      return trimmed.replace(/"/g, "%22");
    }
    return "#";
  }

  function sanitizeHex(hex, fallback = "0969DA") {
    const cleaned = String(hex || "").replace(/[^0-9a-fA-F]/g, "").slice(0, 6);
    return cleaned.length === 6 || cleaned.length === 3 ? cleaned.toUpperCase() : fallback;
  }

  // =========================================================================
  // Local SVG Shields.io Badge Renderer (Zero External Requests!)
  // =========================================================================
  function buildShieldsUrl(badge) {
    const enc = (s) => encodeURIComponent(String(s || "").trim().replace(/-/g, "--").replace(/_/g, "__").replace(/\s+/g, "_"));
    const label = enc(badge.label);
    const msg = enc(badge.message);
    const color = sanitizeHex(badge.color, "0969DA");
    const style = ["flat", "flat-square", "for-the-badge"].includes(badge.style) ? badge.style : "flat-square";
    return `https://img.shields.io/badge/${label}-${msg}-${color}?style=${style}`;
  }

  function buildBadgeMarkdown(badge) {
    const url = buildShieldsUrl(badge);
    const alt = `${badge.label}: ${badge.message}`.trim();
    const img = `![${alt}](${url})`;
    const link = String(badge.link || "").trim();
    return link ? `[${img}](${link})` : img;
  }

  function renderLocalBadgeSvg(label, message, hexColor, style = "flat-square") {
    const isForTheBadge = style === "for-the-badge";
    const isFlat = style === "flat";
    const leftText = isForTheBadge ? String(label || "").toUpperCase() : String(label || "");
    const rightText = isForTheBadge ? String(message || "").toUpperCase() : String(message || "");
    const charW = isForTheBadge ? 7.6 : 6.7;
    const padX = isForTheBadge ? 14 : 10;
    const h = isForTheBadge ? 28 : 20;
    const rx = isFlat ? 3 : 0;

    const leftW = leftText ? Math.round(leftText.length * charW + padX * 2) : 0;
    const rightW = Math.round(Math.max(24, rightText.length * charW + padX * 2));
    const totalW = leftW + rightW;
    const color = "#" + sanitizeHex(hexColor, "0969DA");
    const fontSize = isForTheBadge ? 10.5 : 11;
    const textY = isForTheBadge ? 17.5 : 14;

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${totalW}" height="${h}" viewBox="0 0 ${totalW} ${h}" role="img" aria-label="${escapeXml(label)}: ${escapeXml(message)}">
      <clipPath id="r_${totalW}_${h}_${rx}"><rect width="${totalW}" height="${h}" rx="${rx}" fill="#fff"/></clipPath>
      <g clip-path="url(#r_${totalW}_${h}_${rx})">
        ${leftW > 0 ? `<rect width="${leftW}" height="${h}" fill="#555555"/>` : ""}
        <rect x="${leftW}" width="${rightW}" height="${h}" fill="${color}"/>
        ${isFlat ? `<rect width="${totalW}" height="${h}" fill="rgba(255,255,255,0.08)"/>` : ""}
      </g>
      <g fill="#ffffff" text-anchor="middle" font-family="Verdana, Geneva, DejaVu Sans, -apple-system, sans-serif" font-size="${fontSize}" font-weight="${isForTheBadge ? "700" : "500"}">
        ${leftW > 0 ? `<text x="${(leftW / 2).toFixed(1)}" y="${textY}">${escapeXml(leftText)}</text>` : ""}
        <text x="${(leftW + rightW / 2).toFixed(1)}" y="${textY}" font-weight="700">${escapeXml(rightText)}</text>
      </g>
    </svg>`;
  }

  function tryParseShieldsUrl(url) {
    const match = String(url || "").match(/^https?:\/\/img\.shields\.io\/badge\/([^?]+)(?:\?(.+))?$/i);
    if (!match) return null;
    const rawPath = match[1].replace(/\.svg$/i, "");
    const queryStr = match[2] || "";
    const styleMatch = queryStr.match(/style=([a-z-]+)/i);
    const style = styleMatch ? styleMatch[1] : "flat";

    // Split on single hyphen (not double hyphen)
    const tokens = rawPath.split(/(?<!-)-(?!-)/);
    if (tokens.length < 2) return null;
    const decodePart = (s) => {
      try {
        return decodeURIComponent(s).replace(/--/g, "-").replace(/__/g, "\u0000").replace(/_/g, " ").replace(/\u0000/g, "_");
      } catch (_e) {
        return s.replace(/_/g, " ");
      }
    };

    const color = tokens[tokens.length - 1];
    const message = decodePart(tokens[tokens.length - 2]);
    const label = tokens.length >= 3 ? decodePart(tokens.slice(0, -2).join("-")) : "";
    return { label, message, color, style };
  }

  // =========================================================================
  // Built-In Custom SVG Hero Banner Generator
  // =========================================================================
  function getPalette(id) {
    return PALETTES.find((p) => p.id === id) || PALETTES[0];
  }

  function wrapLines(text, maxChars) {
    const words = String(text || "").trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return [];
    const lines = [];
    let current = "";
    for (const w of words) {
      if ((current + " " + w).trim().length <= maxChars) {
        current = (current + " " + w).trim();
      } else {
        if (current) lines.push(current);
        current = w;
      }
      if (lines.length === 2) break;
    }
    if (current && lines.length < 2) lines.push(current);
    return lines;
  }

  function generateBannerSvg(cfg) {
    const [wStr, hStr] = String(cfg.dimensions || "1200x400").split("x");
    const W = parseInt(wStr, 10) || 1200;
    const H = parseInt(hStr, 10) || 400;
    const p = getPalette(cfg.palette);
    const title = String(cfg.title || "Untitled Project").trim();
    const tagline = String(cfg.tagline || "OPEN SOURCE").trim();
    const subtitleLines = wrapLines(cfg.subtitle || "", W >= 1150 ? 58 : 48);
    const layout = cfg.layout || "editorial";

    const titleSize = title.length > 22 ? Math.round(H * 0.13) : Math.round(H * 0.155);
    const pillW = Math.min(W - 140, Math.max(130, tagline.length * 8.2 + 36));

    if (layout === "terminal") {
      const winX = 48;
      const winY = 34;
      const winW = W - 96;
      const winH = H - 68;
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${escapeXml(title)}">
  <defs>
    <linearGradient id="tBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${p.bg1}"/>
      <stop offset="100%" stop-color="${p.bg2}"/>
    </linearGradient>
    <linearGradient id="tAcc" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${p.accent1}"/>
      <stop offset="100%" stop-color="${p.accent2}"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#tBg)"/>
  <rect x="${winX}" y="${winY}" width="${winW}" height="${winH}" rx="12" fill="${p.surface}" stroke="${p.border}" stroke-width="1.5"/>
  <rect x="${winX}" y="${winY}" width="${winW}" height="38" rx="12" fill="${p.bg2}"/>
  <rect x="${winX}" y="${winY + 26}" width="${winW}" height="12" fill="${p.bg2}"/>
  <line x1="${winX}" y1="${winY + 38}" x2="${winX + winW}" y2="${winY + 38}" stroke="${p.border}" stroke-width="1"/>
  <circle cx="${winX + 24}" cy="${winY + 19}" r="6" fill="#FB7185"/>
  <circle cx="${winX + 44}" cy="${winY + 19}" r="6" fill="#FBBF24"/>
  <circle cx="${winX + 64}" cy="${winY + 19}" r="6" fill="#34D399"/>
  <text x="${W / 2}" y="${winY + 23}" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="12" fill="${p.muted}">bash — ${escapeXml(title.toLowerCase().replace(/\s+/g, "-"))}</text>
  <g transform="translate(${winX + 42}, ${winY + 96})">
    <text x="0" y="0" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" font-weight="700" fill="${p.accent1}">$ init --tag "${escapeXml(tagline)}"</text>
    <text x="0" y="${Math.round(titleSize * 1.15)}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="${titleSize}" font-weight="800" fill="${p.text}">${escapeXml(title)}<tspan fill="${p.accent2}">_</tspan></text>
    ${subtitleLines.map((ln, idx) => `<text x="0" y="${Math.round(titleSize * 1.15 + 42 + idx * 28)}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="19" fill="${p.muted}">${escapeXml(ln)}</text>`).join("\n    ")}
  </g>
  <rect x="${winX}" y="${winY + winH - 5}" width="${winW}" height="5" rx="2.5" fill="url(#tAcc)"/>
</svg>`;
    }

    if (layout === "swiss") {
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${escapeXml(title)}">
  <rect width="${W}" height="${H}" fill="${p.bg1}"/>
  <rect x="0" y="0" width="22" height="${H}" fill="${p.accent1}"/>
  <rect x="22" y="0" width="8" height="${H}" fill="${p.accent2}"/>
  <line x1="72" y1="${H - 64}" x2="${W - 72}" y2="${H - 64}" stroke="${p.border}" stroke-width="1.5"/>
  <g transform="translate(76, 86)">
    <text x="0" y="0" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" font-weight="700" letter-spacing="2.6" fill="${p.accent1}">${escapeXml(tagline.toUpperCase())}</text>
    <text x="0" y="${Math.round(titleSize * 1.25)}" font-family="-apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif" font-size="${Math.round(titleSize * 1.08)}" font-weight="800" letter-spacing="-2" fill="${p.text}">${escapeXml(title)}</text>
    ${subtitleLines.map((ln, idx) => `<text x="0" y="${Math.round(titleSize * 1.25 + 44 + idx * 28)}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="19.5" fill="${p.muted}">${escapeXml(ln)}</text>`).join("\n    ")}
  </g>
  <text x="76" y="${H - 32}" font-family="ui-monospace, monospace" font-size="12" font-weight="600" letter-spacing="1.4" fill="${p.muted}">README STUDIO EDITION</text>
  <text x="${W - 72}" y="${H - 32}" text-anchor="end" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="${p.accent2}">${W} × ${H}</text>
</svg>`;
    }

    if (layout === "waves") {
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${escapeXml(title)}">
  <defs>
    <linearGradient id="wBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${p.bg1}"/>
      <stop offset="100%" stop-color="${p.bg2}"/>
    </linearGradient>
    <linearGradient id="wWave" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${p.accent1}" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="${p.accent2}" stop-opacity="0.28"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#wBg)"/>
  <path d="M 0 ${Math.round(H * 0.72)} C ${Math.round(W * 0.25)} ${Math.round(H * 0.50)}, ${Math.round(W * 0.55)} ${Math.round(H * 0.94)}, ${W} ${Math.round(H * 0.62)} L ${W} ${H} L 0 ${H} Z" fill="url(#wWave)"/>
  <path d="M 0 ${Math.round(H * 0.84)} C ${Math.round(W * 0.35)} ${Math.round(H * 0.68)}, ${Math.round(W * 0.68)} ${Math.round(H * 0.98)}, ${W} ${Math.round(H * 0.76)} L ${W} ${H} L 0 ${H} Z" fill="${p.accent1}" opacity="0.16"/>
  <rect x="20" y="20" width="${W - 40}" height="${H - 40}" rx="12" fill="none" stroke="${p.border}" stroke-width="1.2"/>
  <g transform="translate(${W / 2}, ${Math.round(H * 0.28)})" text-anchor="middle">
    <rect x="${(-pillW / 2).toFixed(1)}" y="-24" width="${pillW.toFixed(1)}" height="28" rx="14" fill="${p.surface}" stroke="${p.accent1}" stroke-opacity="0.6"/>
    <text x="0" y="-6" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11.5" font-weight="700" letter-spacing="1.6" fill="${p.accent1}">${escapeXml(tagline.toUpperCase())}</text>
    <text x="0" y="${Math.round(titleSize * 1.15)}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="${titleSize}" font-weight="800" letter-spacing="-1.6" fill="${p.text}">${escapeXml(title)}</text>
    ${subtitleLines.map((ln, idx) => `<text x="0" y="${Math.round(titleSize * 1.15 + 40 + idx * 28)}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="19" fill="${p.muted}">${escapeXml(ln)}</text>`).join("\n    ")}
  </g>
</svg>`;
    }

    // Default: Editorial Grid
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${escapeXml(title)}">
  <defs>
    <linearGradient id="eBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${p.bg1}"/>
      <stop offset="100%" stop-color="${p.bg2}"/>
    </linearGradient>
    <linearGradient id="eBar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${p.accent1}"/>
      <stop offset="100%" stop-color="${p.accent2}"/>
    </linearGradient>
    <pattern id="eGrid" width="44" height="44" patternUnits="userSpaceOnUse">
      <path d="M 44 0 L 0 0 0 44" fill="none" stroke="${p.border}" stroke-width="0.8" opacity="0.4"/>
    </pattern>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#eBg)"/>
  <rect width="${W}" height="${H}" fill="url(#eGrid)"/>
  <rect x="20" y="20" width="${W - 40}" height="${H - 40}" rx="10" fill="none" stroke="${p.border}" stroke-width="1.2"/>
  <rect x="20" y="20" width="${W - 40}" height="4" rx="2" fill="url(#eBar)"/>
  <g stroke="${p.accent1}" stroke-width="1.4" opacity="0.75">
    <path d="M 38 46 L 52 46 M 45 39 L 45 53"/>
    <path d="M ${W - 52} ${H - 46} L ${W - 38} ${H - 46} M ${W - 45} ${H - 53} L ${W - 45} ${H - 39}"/>
  </g>
  <g transform="translate(68, ${Math.round(H * 0.25)})">
    <rect x="0" y="0" width="${pillW.toFixed(1)}" height="28" rx="14" fill="${p.surface}" stroke="${p.accent1}" stroke-opacity="0.55"/>
    <circle cx="16" cy="14" r="4" fill="${p.accent2}"/>
    <text x="30" y="18" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" font-weight="700" letter-spacing="1.4" fill="${p.text}">${escapeXml(tagline.toUpperCase())}</text>
    <text x="0" y="${Math.round(titleSize * 1.48)}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="${titleSize}" font-weight="800" letter-spacing="-1.6" fill="${p.text}">${escapeXml(title)}</text>
    ${subtitleLines.map((ln, idx) => `<text x="0" y="${Math.round(titleSize * 1.48 + 42 + idx * 28)}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="19" fill="${p.muted}">${escapeXml(ln)}</text>`).join("\n    ")}
  </g>
  <g transform="translate(${W - 310}, ${Math.round(H * 0.22)})" opacity="0.92">
    <rect x="0" y="0" width="244" height="${Math.round(H * 0.56)}" rx="8" fill="${p.surface}" stroke="${p.border}" stroke-width="1.2"/>
    <circle cx="18" cy="18" r="4.5" fill="${p.accent2}"/>
    <circle cx="33" cy="18" r="4.5" fill="${p.accent1}"/>
    <line x1="0" y1="34" x2="244" y2="34" stroke="${p.border}" stroke-width="1"/>
    <rect x="18" y="52" width="128" height="9" rx="4.5" fill="${p.accent1}" opacity="0.85"/>
    <rect x="18" y="74" width="196" height="7" rx="3.5" fill="${p.muted}" opacity="0.45"/>
    <rect x="18" y="92" width="164" height="7" rx="3.5" fill="${p.muted}" opacity="0.35"/>
    <rect x="18" y="122" width="96" height="26" rx="5" fill="${p.accent2}" opacity="0.9"/>
    <rect x="124" y="122" width="90" height="26" rx="5" fill="none" stroke="${p.border}" stroke-width="1.2"/>
  </g>
</svg>`;
  }

  // =========================================================================
  // Markdown Assembly Engine
  // =========================================================================
  function generateMarkdown() {
    const doc = activeDoc();
    const parts = [];

    if (doc.banner && doc.banner.enabled) {
      parts.push(`![${doc.banner.title || "Project"} Banner](./assets/banner.svg)`);
    }

    for (const sec of doc.sections) {
      if (!sec.enabled) continue;
      const rendered = renderSectionMarkdown(sec, doc);
      if (rendered && rendered.trim()) {
        parts.push(rendered.trim());
      }
    }

    return parts.join("\n\n") + "\n";
  }

  function renderSectionMarkdown(sec, doc) {
    switch (sec.kind) {
      case "hero": {
        const title = String(sec.title || "").trim();
        const tagline = String(sec.tagline || "").trim();
        const lines = [];
        if (title) lines.push(`# ${title}`);
        if (tagline) lines.push(``, `> ${tagline}`);
        return lines.join("\n");
      }

      case "badges": {
        if (!doc.badges || doc.badges.length === 0) return "";
        return doc.badges.map(buildBadgeMarkdown).join(" ");
      }

      case "features": {
        const rows = String(sec.items || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
        if (rows.length === 0) return "";
        const heading = `## ${sec.heading || "Features"}`;
        if (sec.format === "table") {
          const tableRows = rows.map((row) => {
            const [left, ...rest] = row.split("|");
            const name = (left || "").trim();
            const desc = rest.join("|").trim() || "—";
            return `| **${name}** | ${desc} |`;
          });
          return [heading, "", "| Feature | Description |", "| --- | --- |", ...tableRows].join("\n");
        }
        const bullets = rows.map((row) => {
          const [left, ...rest] = row.split("|");
          const name = (left || "").trim();
          const desc = rest.join("|").trim();
          return desc ? `- **${name}** — ${desc}` : `- ${name}`;
        });
        return [heading, "", ...bullets].join("\n");
      }

      case "about": {
        const rows = String(sec.items || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
        if (rows.length === 0) return "";
        return [`## ${sec.heading || "About Me"}`, "", ...rows.map((r) => `- ${r}`)].join("\n");
      }

      case "techstack": {
        const rows = String(sec.items || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
        if (rows.length === 0) return "";
        const tableRows = rows.map((row) => {
          const [cat, ...rest] = row.split("|");
          return `| **${(cat || "").trim()}** | ${rest.join("|").trim() || "—"} |`;
        });
        return [`## ${sec.heading || "Tech Stack"}`, "", "| Layer | Technologies |", "| --- | --- |", ...tableRows].join("\n");
      }

      case "quickstart":
      case "usage": {
        const heading = `## ${sec.heading || (sec.kind === "quickstart" ? "Quick Start" : "Usage")}`;
        const lang = String(sec.lang || "bash").trim();
        const code = String(sec.code || "").trimEnd();
        const intro = String(sec.intro || "").trim();
        const out = [heading];
        if (intro) out.push("", intro);
        if (code) out.push("", "```" + lang, code, "```");
        return out.join("\n");
      }

      case "screenshot": {
        const heading = `## ${sec.heading || "Preview"}`;
        const path = String(sec.imagePath || "./assets/demo.png").trim();
        const alt = String(sec.altText || "Application preview").trim();
        const caption = String(sec.caption || "").trim();
        const out = [heading, "", `![${alt}](${path})`];
        if (caption) out.push("", `*${caption}*`);
        return out.join("\n");
      }

      case "architecture": {
        const heading = `## ${sec.heading || "Architecture"}`;
        if (sec.diagramMode === "ascii") {
          const code = String(sec.asciiCode || "").trimEnd();
          return [heading, "", "```text", code, "```"].join("\n");
        }
        const mCode = String(sec.mermaidCode || "").trimEnd();
        return [heading, "", "```mermaid", mCode, "```"].join("\n");
      }

      case "stats": {
        const heading = `## ${sec.heading || "GitHub Snapshot"}`;
        const user = String(sec.username || "octocat").trim() || "octocat";
        const theme = String(sec.theme || "tokyonight").trim();
        const lines = [
          heading,
          "",
          `![${user}'s GitHub Stats](https://github-readme-stats.vercel.app/api?username=${encodeURIComponent(user)}&show_icons=true&theme=${encodeURIComponent(theme)})`
        ];
        if (sec.showTopLangs) {
          lines.push(`![Top Languages](https://github-readme-stats.vercel.app/api/top-langs/?username=${encodeURIComponent(user)}&layout=compact&theme=${encodeURIComponent(theme)})`);
        }
        if (sec.showStreak) {
          lines.push(`![GitHub Streak](https://streak-stats.demolab.com/?user=${encodeURIComponent(user)}&theme=${encodeURIComponent(theme)})`);
        }
        return lines.join("\n");
      }

      case "roadmap": {
        const rows = String(sec.items || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
        if (rows.length === 0) return "";
        const tasks = rows.map((r) => {
          if (/^-\s*\[[ xX]\]/.test(r)) return r;
          if (/^\[[ xX]\]/.test(r)) return `- ${r}`;
          return `- [ ] ${r}`;
        });
        return [`## ${sec.heading || "Roadmap"}`, "", ...tasks].join("\n");
      }

      case "contributing": {
        const heading = `## ${sec.heading || "Contributing & License"}`;
        const text = String(sec.contributingText || "").trim();
        const lic = String(sec.licenseName || "MIT").trim();
        const yr = String(sec.licenseYear || "2026").trim();
        const author = String(sec.author || "Contributors").trim();
        const out = [heading];
        if (text) out.push("", text);
        if (state.mode === "project") {
          out.push("", `---`, "", `Licensed under the **${lic} License** © ${yr} ${author}.`);
        }
        return out.join("\n");
      }

      default:
        return "";
    }
  }

  // =========================================================================
  // Safe, Zero-Dependency GitHub-Accurate Markdown-to-HTML Renderer
  // =========================================================================
  function renderMarkdownToHtml(markdown, liveBannerSvg) {
    const lines = String(markdown || "").replace(/\r\n/g, "\n").split("\n");
    const html = [];
    let i = 0;

    function renderInline(rawText) {
      // Escape HTML first for strict XSS safety
      let s = escapeHtml(rawText);

      // Protect inline code spans first
      const codeSpans = [];
      s = s.replace(/`([^`]+)`/g, (_m, code) => {
        const idx = codeSpans.length;
        codeSpans.push(`<code>${code}</code>`);
        return `\u0001CODE${idx}\u0001`;
      });

      // Linked images: [![alt](imgUrl)](linkUrl)
      s = s.replace(/\[!\[([^\]]*)\]\(([^)]+)\)\]\(([^)]+)\)/g, (_m, alt, imgUrl, linkUrl) => {
        const renderedImg = renderPreviewImage(alt, imgUrl, liveBannerSvg);
        return `<a href="${sanitizeHref(linkUrl)}" target="_blank" rel="noopener noreferrer">${renderedImg}</a>`;
      });

      // Standalone images: ![alt](imgUrl)
      s = s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_m, alt, imgUrl) => {
        return renderPreviewImage(alt, imgUrl, liveBannerSvg);
      });

      // Links: [text](url)
      s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label, url) => {
        return `<a href="${sanitizeHref(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
      });

      // Bold, Italic, Strikethrough
      s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      s = s.replace(/~~([^~]+)~~/g, "<del>$1</del>");
      s = s.replace(/(^|[\s(])\*([^*]+)\*(?=[\s).,!?]|$)/g, "$1<em>$2</em>");

      // Restore inline code spans
      s = s.replace(/\u0001CODE(\d+)\u0001/g, (_m, idx) => codeSpans[Number(idx)] || "");
      return s;
    }

    function renderPreviewImage(alt, url, bannerSvg) {
      const cleanUrl = String(url || "").trim();
      if (cleanUrl === "./assets/banner.svg" || cleanUrl.endsWith("/assets/banner.svg")) {
        const encoded = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(bannerSvg);
        return `<img class="md-banner-img" src="${encoded}" alt="${escapeHtml(alt)}" />`;
      }

      const shield = tryParseShieldsUrl(cleanUrl);
      if (shield) {
        return renderLocalBadgeSvg(shield.label, shield.message, shield.color, shield.style);
      }

      // Local offline card preview for GitHub Stats / Demo screenshot slots (zero external network calls)
      if (/github-readme-stats|streak-stats/i.test(cleanUrl)) {
        const userMatch = cleanUrl.match(/(?:username|user)=([^&]+)/i);
        const uname = userMatch ? decodeURIComponent(userMatch[1]) : "octocat";
        return `<div class="screenshot-placeholder"><strong>${escapeHtml(alt || "GitHub Stats Widget")}</strong><br/>Live card renders on GitHub for <code>@${escapeHtml(uname)}</code></div>`;
      }

      if (/^\.\//.test(cleanUrl)) {
        return `<div class="screenshot-placeholder"><strong>Visual Slot:</strong> <code>${escapeHtml(cleanUrl)}</code><br/>${escapeHtml(alt || "Drop your screenshot or GIF here")}</div>`;
      }

      return `<div class="screenshot-placeholder"><strong>External Image:</strong> ${escapeHtml(alt || cleanUrl)}</div>`;
    }

    while (i < lines.length) {
      const line = lines[i];

      // Blank line
      if (!line.trim()) {
        i++;
        continue;
      }

      // Fenced Code Block
      const fenceMatch = line.match(/^```([a-zA-Z0-9_-]*)\s*$/);
      if (fenceMatch) {
        const lang = fenceMatch[1] || "text";
        const codeLines = [];
        i++;
        while (i < lines.length && !/^```\s*$/.test(lines[i])) {
          codeLines.push(lines[i]);
          i++;
        }
        i++; // skip closing fence
        const label = lang === "mermaid" ? "mermaid (diagram)" : lang;
        html.push(
          `<div class="code-block-wrap"><span class="code-lang-pill">${escapeHtml(label)}</span><pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre></div>`
        );
        continue;
      }

      // Horizontal Rule
      if (/^(\*{3,}|-{3,}|_{3,})\s*$/.test(line.trim())) {
        html.push("<hr />");
        i++;
        continue;
      }

      // Headings
      const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        html.push(`<h${level}>${renderInline(headingMatch[2].trim())}</h${level}>`);
        i++;
        continue;
      }

      // Blockquote
      if (/^>\s?/.test(line)) {
        const qLines = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) {
          qLines.push(lines[i].replace(/^>\s?/, ""));
          i++;
        }
        html.push(`<blockquote><p>${qLines.map(renderInline).join("<br/>")}</p></blockquote>`);
        continue;
      }

      // Markdown Table
      if (line.includes("|") && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])) {
        const splitRow = (r) => r.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
        const headers = splitRow(line);
        i += 2; // skip header & separator
        const bodyRows = [];
        while (i < lines.length && lines[i].trim() && lines[i].includes("|")) {
          bodyRows.push(splitRow(lines[i]));
          i++;
        }
        const thead = `<thead><tr>${headers.map((h) => `<th>${renderInline(h)}</th>`).join("")}</tr></thead>`;
        const tbody = `<tbody>${bodyRows.map((row) => `<tr>${row.map((cell) => `<td>${renderInline(cell)}</td>`).join("")}</tr>`).join("")}</tbody>`;
        html.push(`<table>${thead}${tbody}</table>`);
        continue;
      }

      // Task List / Unordered List
      if (/^[-*+]\s+/.test(line)) {
        const items = [];
        let isTask = false;
        while (i < lines.length && /^[-*+]\s+/.test(lines[i])) {
          const content = lines[i].replace(/^[-*+]\s+/, "");
          const taskMatch = content.match(/^\[([ xX])\]\s*(.*)$/);
          if (taskMatch) {
            isTask = true;
            const checked = taskMatch[1].toLowerCase() === "x";
            items.push(`<li class="task-item"><span class="task-box${checked ? " is-checked" : ""}">${checked ? "&#10003;" : ""}</span><span>${renderInline(taskMatch[2])}</span></li>`);
          } else {
            items.push(`<li>${renderInline(content)}</li>`);
          }
          i++;
        }
        html.push(`<ul${isTask ? ' class="task-list"' : ""}>${items.join("")}</ul>`);
        continue;
      }

      // Ordered List
      if (/^\d+\.\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
          items.push(`<li>${renderInline(lines[i].replace(/^\d+\.\s+/, ""))}</li>`);
          i++;
        }
        html.push(`<ol>${items.join("")}</ol>`);
        continue;
      }

      // Badge Row Paragraph (all shields badges)
      if (/img\.shields\.io\/badge\//.test(line)) {
        const badgeLines = [];
        while (i < lines.length && lines[i].trim() && /img\.shields\.io\/badge\//.test(lines[i])) {
          badgeLines.push(lines[i].trim());
          i++;
        }
        html.push(`<div class="md-badge-row">${renderInline(badgeLines.join(" "))}</div>`);
        continue;
      }

      // Standard Paragraph
      const paraLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(#{1,6}\s|```|>\s?|[-*+]\s|\d+\.\s|(\*{3,}|-{3,}|_{3,})\s*$)/.test(lines[i])
      ) {
        paraLines.push(lines[i]);
        i++;
      }
      html.push(`<p>${paraLines.map(renderInline).join("<br/>")}</p>`);
    }

    return html.join("\n");
  }

  // =========================================================================
  // README Quality Score Checklist
  // =========================================================================
  function evaluateQuality() {
    const doc = activeDoc();
    const isEnabled = (kind) => doc.sections.some((s) => s.kind === kind && s.enabled);

    const checks = state.mode === "project"
      ? [
          { label: "Custom SVG Hero Banner", pass: Boolean(doc.banner && doc.banner.enabled), fixTab: "banner", fixAction: "enableBanner" },
          { label: "Title & Tagline Hook", pass: isEnabled("hero"), fixKind: "hero" },
          { label: "Shields.io Badge Row", pass: isEnabled("badges") && doc.badges.length > 0, fixTab: "badges", fixKind: "badges" },
          { label: "Feature Highlights", pass: isEnabled("features"), fixKind: "features" },
          { label: "Quick Start / Install", pass: isEnabled("quickstart"), fixKind: "quickstart" },
          { label: "Usage Code Example", pass: isEnabled("usage"), fixKind: "usage" },
          { label: "Screenshot / Demo Slot", pass: isEnabled("screenshot"), fixKind: "screenshot" },
          { label: "Contributing & License", pass: isEnabled("contributing"), fixKind: "contributing" }
        ]
      : [
          { label: "Custom Profile SVG Banner", pass: Boolean(doc.banner && doc.banner.enabled), fixTab: "banner", fixAction: "enableBanner" },
          { label: "Profile Greeting & Pitch", pass: isEnabled("hero"), fixKind: "hero" },
          { label: "Status / Social Badges", pass: isEnabled("badges") && doc.badges.length > 0, fixTab: "badges", fixKind: "badges" },
          { label: "About Me / Current Focus", pass: isEnabled("about"), fixKind: "about" },
          { label: "Tech Stack Matrix", pass: isEnabled("techstack"), fixKind: "techstack" },
          { label: "Featured Projects Table", pass: isEnabled("features"), fixKind: "features" },
          { label: "GitHub Stats Snapshot", pass: isEnabled("stats"), fixKind: "stats" },
          { label: "Connect / Contact Block", pass: isEnabled("contributing"), fixKind: "contributing" }
        ];

    const passed = checks.filter((c) => c.pass).length;
    const score = Math.round((passed / checks.length) * 100);
    return { checks, passed, total: checks.length, score };
  }

  // =========================================================================
  // UI Rendering
  // =========================================================================
  function renderAll() {
    renderTopbar();
    renderPaneTabs();
    renderSectionsList();
    renderBannerLab();
    renderBadgeWorkshop();
    renderPreviewAndScore();
  }

  function renderTopbar() {
    el.btnModeProject.classList.toggle("is-active", state.mode === "project");
    el.btnModeProject.setAttribute("aria-selected", String(state.mode === "project"));
    el.btnModeProfile.classList.toggle("is-active", state.mode === "profile");
    el.btnModeProfile.setAttribute("aria-selected", String(state.mode === "profile"));
    el.templatePickerWrap.style.display = state.mode === "project" ? "block" : "none";
    el.templateSelect.value = state.templateKey;
  }

  function renderPaneTabs() {
    const doc = activeDoc();
    const enabledCount = doc.sections.filter((s) => s.enabled).length;
    el.tabSectionCount.textContent = `${enabledCount}/${doc.sections.length}`;
    el.tabBadgeCount.textContent = String(doc.badges.length);

    document.querySelectorAll("[data-pane-tab]").forEach((btn) => {
      const tab = btn.getAttribute("data-pane-tab");
      const active = tab === state.activeLeftTab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    el.tabPanelSections.hidden = state.activeLeftTab !== "sections";
    el.tabPanelBanner.hidden = state.activeLeftTab !== "banner";
    el.tabPanelBadges.hidden = state.activeLeftTab !== "badges";
  }

  function renderSectionsList() {
    const doc = activeDoc();
    const allExpanded = doc.sections.length > 0 && doc.sections.every((s) => state.expandedIds.includes(s.id));
    el.btnExpandCollapseAll.textContent = allExpanded ? "Collapse All" : "Expand All";

    el.sectionsList.innerHTML = doc.sections
      .map((sec, idx) => {
        const expanded = state.expandedIds.includes(sec.id);
        const editorHtml = expanded ? `<div class="section-editor">${renderSectionEditor(sec)}</div>` : "";
        return `
          <div class="section-card${sec.enabled ? "" : " is-disabled"}${expanded ? " is-expanded" : ""}" data-section-id="${escapeHtml(sec.id)}" draggable="true">
            <div class="section-header">
              <div class="section-header-left">
                <span class="drag-handle" title="Drag to reorder" aria-hidden="true">&#8942;&#8942;</span>
                <button type="button" class="section-toggle-btn" data-expand-id="${escapeHtml(sec.id)}" aria-expanded="${expanded}">
                  <span class="section-chevron">&#9654;</span>
                  <span>${escapeHtml(sec.label)}</span>
                  <span class="section-kind-pill">${escapeHtml(sec.kind)}</span>
                </button>
              </div>
              <div class="section-header-actions">
                <button type="button" class="order-btn" data-move-up="${escapeHtml(sec.id)}" ${idx === 0 ? "disabled" : ""} title="Move up" aria-label="Move ${escapeHtml(sec.label)} up">&uarr;</button>
                <button type="button" class="order-btn" data-move-down="${escapeHtml(sec.id)}" ${idx === doc.sections.length - 1 ? "disabled" : ""} title="Move down" aria-label="Move ${escapeHtml(sec.label)} down">&darr;</button>
                <label class="mini-switch" title="${sec.enabled ? "Disable section" : "Enable section"}">
                  <input type="checkbox" data-enable-id="${escapeHtml(sec.id)}" ${sec.enabled ? "checked" : ""} aria-label="Include ${escapeHtml(sec.label)}" />
                  <span class="mini-switch-track"></span>
                </label>
              </div>
            </div>
            ${editorHtml}
          </div>
        `;
      })
      .join("");
  }

  function renderSectionEditor(sec) {
    const id = escapeHtml(sec.id);
    switch (sec.kind) {
      case "hero":
        return `
          <div class="field">
            <label class="field-label">Headline (H1)</label>
            <input type="text" class="input" data-sec-id="${id}" data-sec-field="title" value="${escapeHtml(sec.title)}" />
          </div>
          <div class="field">
            <label class="field-label">Tagline Quote</label>
            <textarea class="textarea" data-sec-id="${id}" data-sec-field="tagline" rows="2">${escapeHtml(sec.tagline)}</textarea>
          </div>
        `;

      case "badges":
        return `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <span style="font-size:12.5px;color:var(--ink-soft);">${activeDoc().badges.length} Shields.io badges active in this row.</span>
            <button type="button" class="btn btn-sm btn-neutral" data-open-tab="badges">Open Badge Workshop &rarr;</button>
          </div>
        `;

      case "features":
        return `
          <div class="form-grid-2">
            <div class="field">
              <label class="field-label">Section Heading</label>
              <input type="text" class="input" data-sec-id="${id}" data-sec-field="heading" value="${escapeHtml(sec.heading)}" />
            </div>
            <div class="field">
              <label class="field-label">Display Format</label>
              <select class="select" data-sec-id="${id}" data-sec-field="format">
                <option value="table" ${sec.format === "table" ? "selected" : ""}>Markdown Table</option>
                <option value="bullets" ${sec.format === "bullets" ? "selected" : ""}>Bold Bullet List</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label class="field-label">Items (one per line: Name | Description)</label>
            <textarea class="textarea" data-sec-id="${id}" data-sec-field="items" rows="5">${escapeHtml(sec.items)}</textarea>
          </div>
        `;

      case "about":
        return `
          <div class="field">
            <label class="field-label">Section Heading</label>
            <input type="text" class="input" data-sec-id="${id}" data-sec-field="heading" value="${escapeHtml(sec.heading)}" />
          </div>
          <div class="field">
            <label class="field-label">Bullets (one per line, supports **bold**)</label>
            <textarea class="textarea" data-sec-id="${id}" data-sec-field="items" rows="4">${escapeHtml(sec.items)}</textarea>
          </div>
        `;

      case "techstack":
        return `
          <div class="field">
            <label class="field-label">Section Heading</label>
            <input type="text" class="input" data-sec-id="${id}" data-sec-field="heading" value="${escapeHtml(sec.heading)}" />
          </div>
          <div class="field">
            <label class="field-label">Stack Rows (Layer | Tools, one per line)</label>
            <textarea class="textarea" data-sec-id="${id}" data-sec-field="items" rows="4">${escapeHtml(sec.items)}</textarea>
          </div>
        `;

      case "quickstart":
      case "usage":
        return `
          <div class="form-grid-2">
            <div class="field">
              <label class="field-label">Section Heading</label>
              <input type="text" class="input" data-sec-id="${id}" data-sec-field="heading" value="${escapeHtml(sec.heading)}" />
            </div>
            <div class="field">
              <label class="field-label">Code Language</label>
              <input type="text" class="input mono" data-sec-id="${id}" data-sec-field="lang" value="${escapeHtml(sec.lang)}" placeholder="bash, ts, python..." />
            </div>
          </div>
          <div class="field">
            <label class="field-label">Intro Line</label>
            <input type="text" class="input" data-sec-id="${id}" data-sec-field="intro" value="${escapeHtml(sec.intro)}" />
          </div>
          <div class="field">
            <label class="field-label">Code Snippet</label>
            <textarea class="textarea" data-sec-id="${id}" data-sec-field="code" rows="5">${escapeHtml(sec.code)}</textarea>
          </div>
        `;

      case "screenshot":
        return `
          <div class="form-grid-2">
            <div class="field">
              <label class="field-label">Section Heading</label>
              <input type="text" class="input" data-sec-id="${id}" data-sec-field="heading" value="${escapeHtml(sec.heading)}" />
            </div>
            <div class="field">
              <label class="field-label">Image / GIF Path</label>
              <input type="text" class="input mono" data-sec-id="${id}" data-sec-field="imagePath" value="${escapeHtml(sec.imagePath)}" />
            </div>
          </div>
          <div class="field">
            <label class="field-label">Alt Text</label>
            <input type="text" class="input" data-sec-id="${id}" data-sec-field="altText" value="${escapeHtml(sec.altText)}" />
          </div>
          <div class="field">
            <label class="field-label">Caption</label>
            <input type="text" class="input" data-sec-id="${id}" data-sec-field="caption" value="${escapeHtml(sec.caption)}" />
          </div>
        `;

      case "architecture":
        return `
          <div class="form-grid-2">
            <div class="field">
              <label class="field-label">Section Heading</label>
              <input type="text" class="input" data-sec-id="${id}" data-sec-field="heading" value="${escapeHtml(sec.heading)}" />
            </div>
            <div class="field">
              <label class="field-label">Diagram Syntax</label>
              <select class="select" data-sec-id="${id}" data-sec-field="diagramMode">
                <option value="mermaid" ${sec.diagramMode === "mermaid" ? "selected" : ""}>Mermaid Flowchart</option>
                <option value="ascii" ${sec.diagramMode === "ascii" ? "selected" : ""}>ASCII Box Diagram</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label class="field-label">${sec.diagramMode === "ascii" ? "ASCII Diagram" : "Mermaid Definition"}</label>
            <textarea class="textarea" data-sec-id="${id}" data-sec-field="${sec.diagramMode === "ascii" ? "asciiCode" : "mermaidCode"}" rows="5">${escapeHtml(sec.diagramMode === "ascii" ? sec.asciiCode : sec.mermaidCode)}</textarea>
          </div>
        `;

      case "stats":
        return `
          <div class="form-grid-2">
            <div class="field">
              <label class="field-label">Section Heading</label>
              <input type="text" class="input" data-sec-id="${id}" data-sec-field="heading" value="${escapeHtml(sec.heading)}" />
            </div>
            <div class="field">
              <label class="field-label">GitHub Username</label>
              <input type="text" class="input mono" data-sec-id="${id}" data-sec-field="username" value="${escapeHtml(sec.username)}" />
            </div>
            <div class="field">
              <label class="field-label">Card Theme</label>
              <select class="select" data-sec-id="${id}" data-sec-field="theme">
                <option value="tokyonight" ${sec.theme === "tokyonight" ? "selected" : ""}>Tokyo Night</option>
                <option value="github_dark" ${sec.theme === "github_dark" ? "selected" : ""}>GitHub Dark</option>
                <option value="default" ${sec.theme === "default" ? "selected" : ""}>GitHub Light</option>
                <option value="radical" ${sec.theme === "radical" ? "selected" : ""}>Radical</option>
              </select>
            </div>
          </div>
          <div style="display:flex;gap:16px;flex-wrap:wrap;margin-top:4px;">
            <label class="inline-check">
              <input type="checkbox" data-sec-id="${id}" data-sec-check="showTopLangs" ${sec.showTopLangs ? "checked" : ""} />
              <span>Include Top Languages Card</span>
            </label>
            <label class="inline-check">
              <input type="checkbox" data-sec-id="${id}" data-sec-check="showStreak" ${sec.showStreak ? "checked" : ""} />
              <span>Include Contribution Streak Card</span>
            </label>
          </div>
        `;

      case "roadmap":
        return `
          <div class="field">
            <label class="field-label">Section Heading</label>
            <input type="text" class="input" data-sec-id="${id}" data-sec-field="heading" value="${escapeHtml(sec.heading)}" />
          </div>
          <div class="field">
            <label class="field-label">Checklist Items (prefix with [x] or [ ])</label>
            <textarea class="textarea" data-sec-id="${id}" data-sec-field="items" rows="4">${escapeHtml(sec.items)}</textarea>
          </div>
        `;

      case "contributing":
        return `
          <div class="field">
            <label class="field-label">Section Heading</label>
            <input type="text" class="input" data-sec-id="${id}" data-sec-field="heading" value="${escapeHtml(sec.heading)}" />
          </div>
          <div class="field">
            <label class="field-label">Contributing / Contact Copy</label>
            <textarea class="textarea" data-sec-id="${id}" data-sec-field="contributingText" rows="3">${escapeHtml(sec.contributingText)}</textarea>
          </div>
          ${state.mode === "project" ? `
          <div class="form-grid-2">
            <div class="field">
              <label class="field-label">License</label>
              <input type="text" class="input" data-sec-id="${id}" data-sec-field="licenseName" value="${escapeHtml(sec.licenseName)}" />
            </div>
            <div class="field">
              <label class="field-label">Copyright Author</label>
              <input type="text" class="input" data-sec-id="${id}" data-sec-field="author" value="${escapeHtml(sec.author)}" />
            </div>
          </div>` : ""}
        `;

      default:
        return "";
    }
  }

  function renderBannerLab() {
    const cfg = activeDoc().banner;
    el.bannerAutoInsert.checked = Boolean(cfg.enabled);
    el.bannerTitle.value = cfg.title || "";
    el.bannerTagline.value = cfg.tagline || "";
    el.bannerSubtitle.value = cfg.subtitle || "";
    el.bannerLayout.value = cfg.layout || "editorial";
    el.bannerDimensions.value = cfg.dimensions || "1200x400";

    el.bannerPreviewFrame.innerHTML = generateBannerSvg(cfg);

    el.bannerPaletteGrid.innerHTML = PALETTES.map((p) => {
      const activeCls = cfg.palette === p.id ? " is-active" : "";
      return `
        <button type="button" class="palette-btn${activeCls}" data-palette-id="${escapeHtml(p.id)}">
          <span class="palette-dots">
            <span class="palette-dot" style="background:${p.bg1}"></span>
            <span class="palette-dot" style="background:${p.accent1}"></span>
            <span class="palette-dot" style="background:${p.accent2}"></span>
          </span>
          <span>${escapeHtml(p.name)}</span>
        </button>
      `;
    }).join("");
  }

  function renderBadgeWorkshop() {
    const doc = activeDoc();
    if (doc.badges.length === 0) {
      el.activeBadgesList.innerHTML = `<span style="font-size:12px;color:var(--ink-muted);">No badges yet — click any preset below or craft a custom shield.</span>`;
    } else {
      el.activeBadgesList.innerHTML = doc.badges
        .map((b, idx) => `
          <span class="active-badge-chip">
            ${renderLocalBadgeSvg(b.label, b.message, b.color, b.style)}
            <button type="button" class="badge-remove-btn" data-remove-badge="${idx}" title="Remove badge" aria-label="Remove ${escapeHtml(b.label)} badge">&times;</button>
          </span>
        `)
        .join("");
    }

    el.badgePresetsGrid.innerHTML = BADGE_PRESETS.map((p, idx) => `
      <button type="button" class="preset-badge-btn" data-preset-badge="${idx}" title="Click to add ${escapeHtml(p.label)}: ${escapeHtml(p.message)}">
        ${renderLocalBadgeSvg(p.label, p.message, p.color, p.style)}
      </button>
    `).join("");

    el.badgeQuickSwatches.innerHTML = QUICK_SWATCHES.map((hex) => `
      <button type="button" class="quick-swatch" style="background:#${hex}" data-quick-hex="${hex}" title="#${hex}" aria-label="Color #${hex}"></button>
    `).join("");

    updateCustomBadgePreview();
  }

  function updateCustomBadgePreview() {
    const label = el.badgeLabel.value.trim() || "Label";
    const msg = el.badgeMessage.value.trim() || "Message";
    const color = sanitizeHex(el.badgeColorHex.value, "0969DA");
    const style = el.badgeStyle.value;
    el.customBadgePreview.innerHTML = renderLocalBadgeSvg(label, msg, color, style);
  }

  function renderPreviewAndScore() {
    const doc = activeDoc();
    const liveBannerSvg = generateBannerSvg(doc.banner);
    const md = generateMarkdown();

    // Preview tabs & theme
    el.btnViewPreview.classList.toggle("is-active", state.previewTab === "rendered");
    el.btnViewPreview.setAttribute("aria-selected", String(state.previewTab === "rendered"));
    el.btnViewRaw.classList.toggle("is-active", state.previewTab === "raw");
    el.btnViewRaw.setAttribute("aria-selected", String(state.previewTab === "raw"));

    el.renderedPane.hidden = state.previewTab !== "rendered";
    el.rawPane.hidden = state.previewTab !== "raw";
    el.previewThemeToggle.style.display = state.previewTab === "rendered" ? "inline-flex" : "none";

    el.renderedPane.classList.toggle("theme-light", state.previewTheme === "light");
    el.renderedPane.classList.toggle("theme-dark", state.previewTheme === "dark");
    document.querySelectorAll("[data-preview-theme]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-preview-theme") === state.previewTheme);
    });

    el.ghModeTag.textContent = state.mode === "profile" ? "GitHub Profile README" : `Project Repository · ${el.templateSelect.options[el.templateSelect.selectedIndex]?.text || "Template"}`;
    el.markdownPreview.innerHTML = renderMarkdownToHtml(md, liveBannerSvg);
    el.rawMarkdownOutput.value = md;

    const lineCount = md.split("\n").length;
    const wordCount = md.trim() ? md.trim().split(/\s+/).length : 0;
    el.docStats.textContent = `${lineCount} lines · ${wordCount} words`;

    // Quality score
    const q = evaluateQuality();
    el.scoreValue.textContent = String(q.score);
    el.scoreDot.classList.remove("is-mid", "is-low");
    if (q.score < 60) el.scoreDot.classList.add("is-low");
    else if (q.score < 90) el.scoreDot.classList.add("is-mid");

    el.scoreSummaryLabel.textContent = `${q.passed} of ${q.total} checks passed`;
    el.scoreList.innerHTML = q.checks
      .map((c, idx) => `
        <li class="score-item">
          <span class="score-item-left">
            <span class="score-check ${c.pass ? "is-pass" : "is-miss"}">${c.pass ? "&#10003;" : "&times;"}</span>
            <span>${escapeHtml(c.label)}</span>
          </span>
          ${c.pass ? "" : `<button type="button" class="score-fix-btn" data-fix-check="${idx}">Fix</button>`}
        </li>
      `)
      .join("");
    el.scoreList._checks = q.checks;

    // Update badge/section tab counters
    el.tabSectionCount.textContent = `${doc.sections.filter((s) => s.enabled).length}/${doc.sections.length}`;
    el.tabBadgeCount.textContent = String(doc.badges.length);
  }

  // =========================================================================
  // Downloads & Clipboard
  // =========================================================================
  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch (_err) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(successMsg);
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 2600);
  }

  // =========================================================================
  // Event Binding
  // =========================================================================
  function bindEvents() {
    // Mode switch
    document.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.getAttribute("data-mode");
        if (nextMode === state.mode) return;
        state.mode = nextMode;
        state.expandedIds = [activeDoc().sections[0]?.id || "hero"];
        saveState();
        renderAll();
      });
    });

    // Project template switch
    el.templateSelect.addEventListener("change", (e) => {
      state.templateKey = e.target.value;
      state.projectDoc = createProjectTemplate(state.templateKey);
      state.expandedIds = ["hero"];
      saveState();
      renderAll();
      showToast(`Loaded "${e.target.options[e.target.selectedIndex].text}" template.`);
    });

    // Reset current draft
    el.btnResetDraft.addEventListener("click", () => {
      if (state.mode === "profile") {
        state.profileDoc = createProfileTemplate();
      } else {
        state.projectDoc = createProjectTemplate(state.templateKey);
      }
      state.expandedIds = ["hero"];
      saveState();
      renderAll();
      showToast("Reset template to clean defaults.");
    });

    // Copy & Download README.md
    el.btnCopyMarkdown.addEventListener("click", () => {
      copyText(generateMarkdown(), "Copied README.md Markdown to clipboard.");
    });

    el.btnCopyRawInline.addEventListener("click", () => {
      copyText(generateMarkdown(), "Copied raw Markdown to clipboard.");
    });

    el.btnDownloadReadme.addEventListener("click", () => {
      downloadFile("README.md", generateMarkdown(), "text/markdown;charset=utf-8");
      showToast("Downloaded README.md.");
    });

    // Score popover
    el.btnScoreToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = el.scorePopover.hidden;
      el.scorePopover.hidden = !willOpen;
      el.btnScoreToggle.setAttribute("aria-expanded", String(willOpen));
    });

    document.addEventListener("click", (e) => {
      if (!el.scoreWrap.contains(e.target)) {
        el.scorePopover.hidden = true;
        el.btnScoreToggle.setAttribute("aria-expanded", "false");
      }
    });

    el.scoreList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-fix-check]");
      if (!btn) return;
      const checks = el.scoreList._checks || [];
      const check = checks[Number(btn.getAttribute("data-fix-check"))];
      if (!check) return;
      const doc = activeDoc();
      if (check.fixAction === "enableBanner") {
        doc.banner.enabled = true;
        state.activeLeftTab = "banner";
      } else if (check.fixKind) {
        const sec = doc.sections.find((s) => s.kind === check.fixKind);
        if (sec) {
          sec.enabled = true;
          if (!state.expandedIds.includes(sec.id)) state.expandedIds.push(sec.id);
        }
        if (check.fixTab === "badges") {
          if (doc.badges.length === 0) doc.badges.push({ ...BADGE_PRESETS[0] });
          state.activeLeftTab = "badges";
        } else {
          state.activeLeftTab = "sections";
        }
      }
      el.scorePopover.hidden = true;
      saveState();
      renderAll();
      showToast(`Enabled: ${check.label}`);
    });

    // Left Workbench Tabs
    document.querySelectorAll("[data-pane-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeLeftTab = btn.getAttribute("data-pane-tab");
        saveState();
        renderPaneTabs();
      });
    });

    // Expand / Collapse all sections
    el.btnExpandCollapseAll.addEventListener("click", () => {
      const doc = activeDoc();
      const allExpanded = doc.sections.every((s) => state.expandedIds.includes(s.id));
      state.expandedIds = allExpanded ? [] : doc.sections.map((s) => s.id);
      saveState();
      renderSectionsList();
    });

    // Sections List interactions (expand, reorder, enable, open tab)
    el.sectionsList.addEventListener("click", (e) => {
      const openTab = e.target.closest("[data-open-tab]");
      if (openTab) {
        state.activeLeftTab = openTab.getAttribute("data-open-tab");
        saveState();
        renderPaneTabs();
        return;
      }

      const expandBtn = e.target.closest("[data-expand-id]");
      if (expandBtn) {
        const id = expandBtn.getAttribute("data-expand-id");
        if (state.expandedIds.includes(id)) {
          state.expandedIds = state.expandedIds.filter((x) => x !== id);
        } else {
          state.expandedIds.push(id);
        }
        saveState();
        renderSectionsList();
        return;
      }

      const upBtn = e.target.closest("[data-move-up]");
      if (upBtn) {
        moveSection(upBtn.getAttribute("data-move-up"), -1);
        return;
      }

      const downBtn = e.target.closest("[data-move-down]");
      if (downBtn) {
        moveSection(downBtn.getAttribute("data-move-down"), 1);
      }
    });

    el.sectionsList.addEventListener("change", (e) => {
      const enableInput = e.target.closest("[data-enable-id]");
      if (enableInput) {
        const id = enableInput.getAttribute("data-enable-id");
        const sec = activeDoc().sections.find((s) => s.id === id);
        if (sec) {
          sec.enabled = enableInput.checked;
          saveState();
          renderSectionsList();
          renderPreviewAndScore();
        }
        return;
      }

      const secCheck = e.target.closest("[data-sec-check]");
      if (secCheck) {
        const sec = activeDoc().sections.find((s) => s.id === secCheck.getAttribute("data-sec-id"));
        if (sec) {
          sec[secCheck.getAttribute("data-sec-check")] = secCheck.checked;
          saveState();
          renderPreviewAndScore();
        }
        return;
      }

      const fieldEl = e.target.closest("[data-sec-field]");
      if (fieldEl && fieldEl.tagName === "SELECT") {
        const sec = activeDoc().sections.find((s) => s.id === fieldEl.getAttribute("data-sec-id"));
        if (sec) {
          sec[fieldEl.getAttribute("data-sec-field")] = fieldEl.value;
          saveState();
          renderSectionsList();
          renderPreviewAndScore();
        }
      }
    });

    el.sectionsList.addEventListener("input", (e) => {
      const fieldEl = e.target.closest("[data-sec-field]");
      if (!fieldEl || fieldEl.tagName === "SELECT") return;
      const sec = activeDoc().sections.find((s) => s.id === fieldEl.getAttribute("data-sec-id"));
      if (!sec) return;
      sec[fieldEl.getAttribute("data-sec-field")] = fieldEl.value;
      saveState();
      renderPreviewAndScore();
    });

    // HTML5 Drag & Drop reordering for modular sections
    el.sectionsList.addEventListener("dragstart", (e) => {
      // Do not hijack text selection inside inputs/textareas
      if (e.target.closest("input, textarea, select, button")) {
        e.preventDefault();
        return;
      }
      const card = e.target.closest(".section-card");
      if (!card) return;
      dragSourceId = card.getAttribute("data-section-id");
      card.classList.add("is-dragging");
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", dragSourceId);
    });

    el.sectionsList.addEventListener("dragover", (e) => {
      if (!dragSourceId) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      const card = e.target.closest(".section-card");
      document.querySelectorAll(".section-card.is-drag-over").forEach((c) => c.classList.remove("is-drag-over"));
      if (card && card.getAttribute("data-section-id") !== dragSourceId) {
        card.classList.add("is-drag-over");
      }
    });

    el.sectionsList.addEventListener("drop", (e) => {
      if (!dragSourceId) return;
      e.preventDefault();
      const targetCard = e.target.closest(".section-card");
      const targetId = targetCard ? targetCard.getAttribute("data-section-id") : null;
      if (targetId && targetId !== dragSourceId) {
        const list = activeDoc().sections;
        const fromIdx = list.findIndex((s) => s.id === dragSourceId);
        const toIdx = list.findIndex((s) => s.id === targetId);
        if (fromIdx !== -1 && toIdx !== -1) {
          const [moved] = list.splice(fromIdx, 1);
          list.splice(toIdx, 0, moved);
          saveState();
          renderSectionsList();
          renderPreviewAndScore();
        }
      }
      dragSourceId = null;
      document.querySelectorAll(".section-card.is-dragging, .section-card.is-drag-over").forEach((c) => {
        c.classList.remove("is-dragging", "is-drag-over");
      });
    });

    el.sectionsList.addEventListener("dragend", () => {
      dragSourceId = null;
      document.querySelectorAll(".section-card.is-dragging, .section-card.is-drag-over").forEach((c) => {
        c.classList.remove("is-dragging", "is-drag-over");
      });
    });

    // SVG Banner Lab Controls
    const updateBannerField = (field, value) => {
      activeDoc().banner[field] = value;
      saveState();
      el.bannerPreviewFrame.innerHTML = generateBannerSvg(activeDoc().banner);
      renderPreviewAndScore();
    };

    el.bannerAutoInsert.addEventListener("change", (e) => updateBannerField("enabled", e.target.checked));
    el.bannerTitle.addEventListener("input", (e) => updateBannerField("title", e.target.value));
    el.bannerTagline.addEventListener("input", (e) => updateBannerField("tagline", e.target.value));
    el.bannerSubtitle.addEventListener("input", (e) => updateBannerField("subtitle", e.target.value));
    el.bannerLayout.addEventListener("change", (e) => updateBannerField("layout", e.target.value));
    el.bannerDimensions.addEventListener("change", (e) => updateBannerField("dimensions", e.target.value));

    el.bannerPaletteGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-palette-id]");
      if (!btn) return;
      activeDoc().banner.palette = btn.getAttribute("data-palette-id");
      saveState();
      renderBannerLab();
      renderPreviewAndScore();
    });

    el.btnDownloadBanner.addEventListener("click", () => {
      const svg = generateBannerSvg(activeDoc().banner);
      downloadFile("banner.svg", svg, "image/svg+xml;charset=utf-8");
      showToast("Downloaded banner.svg — place in ./assets/banner.svg!");
    });

    el.btnCopySvgCode.addEventListener("click", () => {
      copyText(generateBannerSvg(activeDoc().banner), "Copied banner.svg source code.");
    });

    // Badge Workshop Controls
    el.btnClearBadges.addEventListener("click", () => {
      activeDoc().badges = [];
      saveState();
      renderBadgeWorkshop();
      renderPreviewAndScore();
      showToast("Cleared badge row.");
    });

    el.activeBadgesList.addEventListener("click", (e) => {
      const rmBtn = e.target.closest("[data-remove-badge]");
      if (!rmBtn) return;
      const idx = Number(rmBtn.getAttribute("data-remove-badge"));
      activeDoc().badges.splice(idx, 1);
      saveState();
      renderBadgeWorkshop();
      renderPreviewAndScore();
    });

    el.badgePresetsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-preset-badge]");
      if (!btn) return;
      const preset = BADGE_PRESETS[Number(btn.getAttribute("data-preset-badge"))];
      if (!preset) return;
      const doc = activeDoc();
      doc.badges.push({ ...preset });
      const badgeSec = doc.sections.find((s) => s.kind === "badges");
      if (badgeSec) badgeSec.enabled = true;
      saveState();
      renderBadgeWorkshop();
      renderSectionsList();
      renderPreviewAndScore();
      showToast(`Added ${preset.label}: ${preset.message} badge.`);
    });

    el.badgeLabel.addEventListener("input", updateCustomBadgePreview);
    el.badgeMessage.addEventListener("input", updateCustomBadgePreview);
    el.badgeStyle.addEventListener("change", updateCustomBadgePreview);

    el.badgeColorPicker.addEventListener("input", (e) => {
      el.badgeColorHex.value = e.target.value.replace("#", "").toUpperCase();
      updateCustomBadgePreview();
    });

    el.badgeColorHex.addEventListener("input", (e) => {
      const clean = e.target.value.replace(/[^0-9a-fA-F]/g, "").slice(0, 6).toUpperCase();
      e.target.value = clean;
      if (clean.length === 6) {
        el.badgeColorPicker.value = "#" + clean;
      }
      updateCustomBadgePreview();
    });

    el.badgeQuickSwatches.addEventListener("click", (e) => {
      const sw = e.target.closest("[data-quick-hex]");
      if (!sw) return;
      const hex = sw.getAttribute("data-quick-hex");
      el.badgeColorHex.value = hex;
      el.badgeColorPicker.value = "#" + hex;
      updateCustomBadgePreview();
    });

    el.btnAddCustomBadge.addEventListener("click", () => {
      const label = el.badgeLabel.value.trim();
      const message = el.badgeMessage.value.trim();
      if (!message) {
        el.badgeMessage.focus();
        showToast("Enter a badge message first.");
        return;
      }
      const doc = activeDoc();
      doc.badges.push({
        label: label || "Badge",
        message,
        color: sanitizeHex(el.badgeColorHex.value, "0969DA"),
        style: el.badgeStyle.value,
        link: el.badgeLink.value.trim()
      });
      const badgeSec = doc.sections.find((s) => s.kind === "badges");
      if (badgeSec) badgeSec.enabled = true;
      saveState();
      renderBadgeWorkshop();
      renderSectionsList();
      renderPreviewAndScore();
      showToast(`Added custom "${message}" badge.`);
    });

    // Right Preview Tabs & Theme
    document.querySelectorAll("[data-preview-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.previewTab = btn.getAttribute("data-preview-tab");
        saveState();
        renderPreviewAndScore();
      });
    });

    document.querySelectorAll("[data-preview-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.previewTheme = btn.getAttribute("data-preview-theme");
        saveState();
        renderPreviewAndScore();
      });
    });
  }

  function moveSection(id, delta) {
    const list = activeDoc().sections;
    const idx = list.findIndex((s) => s.id === id);
    const target = idx + delta;
    if (idx === -1 || target < 0 || target >= list.length) return;
    const [item] = list.splice(idx, 1);
    list.splice(target, 0, item);
    saveState();
    renderSectionsList();
    renderPreviewAndScore();
  }

  function init() {
    cacheDom();
    loadState();
    bindEvents();
    renderAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

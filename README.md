# Cayden Drost — Engineering Portfolio

Static, zero-framework engineering portfolio hosted on **GitHub Pages** at [cayden-drost.github.io](https://cayden-drost.github.io/).

## Architecture

Everything shares a single stylesheet, a single deferred script, optimized image assets, and a **single source of truth** JSON file:

```text
├── index.html                  # Main portfolio + in-page Telemetry & FPGA views
├── telemetry-platform.html     # Standalone canonical Telemetry Platform page
├── fpga-motorsport.html        # Standalone canonical FPGA Sensor Bench page
├── styles.css                  # Shared styling (obsidian dark bento + emerald accents)
├── script.js                   # Dynamic renderer, history routing, accessible modal, filters
├── data/
│   └── portfolio.json          # Single source of truth for profile, projects, phases & FPGA specs
├── assets/
│   ├── Cayden_Drost_Resume.pdf
│   ├── Motorsport_Telemetry_Platform_TDD.pdf
│   ├── og-preview.png          # 1200x630 Open Graph preview image
│   └── waveforms/              # Extracted lossless WebP + PNG ModelSim captures
├── robots.txt
├── sitemap.xml
└── .nojekyll                   # Disables Jekyll processing on GitHub Pages
```

## Updating Content (`data/portfolio.json`)

You do **not** need to edit multiple HTML files when a project advances:

- **Update a project status, metric, repo URL, or description:** edit its entry inside `projects[]` in `data/portfolio.json`.
- **Add a new project:** append an object to `projects[]` using the existing schema (`id`, `categories`, `badge`, `badgeStyle`, `date`, `title`, `shortDesc`, `tags`, `previewTag`, `previewLeft`, `previewRight`, `previewSvg`, `evidenceType`, `contribution`, optional `repoUrl`/`docUrl`, and `caseStudy`).
- **Update Telemetry Platform phases:** edit `telemetry.phases[]` (`state`: `"done"`, `"active"`, or `"planned"`), `telemetry.completedCount`, and `telemetry.progressPct`.
- **Update FPGA specs or verification numbers:** edit `fpga.facts[]`, `fpga.verification[]`, or `fpga.modules[]`.

## Routing & Direct URLs

- Homepage sections: `#projects`, `#experience`, `#about`, `#contact`
- In-page deep views: `#telemetry`, `#telemetry/phase-1` … `#telemetry/phase-15`, `#fpga`
- Standalone pages: `/telemetry-platform.html` (supports `#phase-1` … `#phase-15`) and `/fpga-motorsport.html`

Browser Back/Forward buttons and full page refreshes preserve the selected view via the History API (`pushState` / `popstate` + `hashchange`).

## Local Preview

Because `script.js` fetches `data/portfolio.json`, run a local HTTP server instead of opening `index.html` over `file://`:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/`.

## Deployment

GitHub Pages deploys automatically from the `main` branch. Keep optimization/refinement work on a feature branch, test locally, and merge to `main` when ready to publish.

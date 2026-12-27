/* ==========================================================================
   Cayden Drost — Portfolio Application (Single Source of Truth: data/portfolio.json)
   Lightweight, dependency-free, GitHub Pages friendly.
   ========================================================================== */
(function () {
  "use strict";

  const PAGE_MODE = document.body.dataset.page || "home";
  const BASE_TITLE = document.title;

  /* ------------------------------------------------------------------------
     Minimal inline SVG preview artwork (matches existing card design)
     ------------------------------------------------------------------------ */
  const PREVIEW_SVGS = {
    fpga: `<svg viewBox="0 0 280 54" fill="none" aria-hidden="true">
      <path d="M4 34 H36 V12 H68 V34 H100 V12 H132 V34 H164 V12 H196 V34 H276" stroke="#34d399" stroke-width="2" stroke-linecap="round"/>
      <path d="M4 46 H48 V24 H80 V46 H112 V24 H144 V46 H176 V24 H208 V46 H276" stroke="#38bdf8" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
    </svg>`,
    adaptigate: `<svg viewBox="0 0 280 54" fill="none" aria-hidden="true">
      <rect x="6" y="11" width="76" height="32" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.2)"/>
      <text x="44" y="31" text-anchor="middle" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="9">READER TX</text>
      <path d="M104 18 Q116 27 104 36" stroke="#34d399" stroke-width="2" stroke-linecap="round"/>
      <path d="M118 12 Q134 27 118 42" stroke="#34d399" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
      <rect x="156" y="11" width="114" height="32" rx="6" fill="rgba(16,185,129,0.12)" stroke="#34d399"/>
      <text x="213" y="31" text-anchor="middle" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="9">CX-33PS RELAY</text>
    </svg>`,
    robotics: `<svg viewBox="0 0 280 54" fill="none" aria-hidden="true">
      <line x1="50" y1="44" x2="128" y2="14" stroke="#34d399" stroke-width="4" stroke-linecap="round"/>
      <line x1="128" y1="14" x2="210" y2="32" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="50" cy="44" r="5" fill="#080b10" stroke="#34d399" stroke-width="2"/>
      <circle cx="128" cy="14" r="5" fill="#080b10" stroke="#38bdf8" stroke-width="2"/>
      <circle cx="210" cy="32" r="7" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="3 2"/>
    </svg>`,
    pic: `<svg viewBox="0 0 280 54" fill="none" aria-hidden="true">
      <rect x="92" y="10" width="96" height="34" rx="7" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.22)"/>
      <text x="140" y="31" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono, monospace" font-size="10">PIC MCU</text>
      <line x1="48" y1="20" x2="92" y2="20" stroke="#34d399" stroke-width="2"/>
      <line x1="48" y1="34" x2="92" y2="34" stroke="#38bdf8" stroke-width="2"/>
      <line x1="188" y1="20" x2="232" y2="20" stroke="#34d399" stroke-width="2"/>
      <line x1="188" y1="34" x2="232" y2="34" stroke="#38bdf8" stroke-width="2"/>
    </svg>`,
    rf: `<svg viewBox="0 0 280 54" fill="none" aria-hidden="true">
      <path d="M6 27 Q32 4 58 27 T110 27 T162 27 T214 27 T266 27" stroke="#38bdf8" stroke-width="1.8" fill="none" opacity="0.5"/>
      <path d="M6 27 C18 8, 22 46, 34 27 C42 15, 44 39, 52 27 C66 4, 72 50, 86 27 C94 14, 96 40, 104 27 C124 6, 134 48, 152 27 C160 14, 162 40, 172 27 C194 4, 204 50, 222 27 C236 10, 248 44, 270 27" stroke="#34d399" stroke-width="2" fill="none"/>
    </svg>`,
    tft: `<svg viewBox="0 0 280 54" fill="none" aria-hidden="true">
      <rect x="16" y="7" width="124" height="40" rx="5" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-width="1.5"/>
      <rect x="26" y="15" width="44" height="10" rx="2" fill="rgba(52,211,153,0.28)"/>
      <rect x="76" y="15" width="54" height="10" rx="2" fill="rgba(255,255,255,0.08)"/>
      <rect x="26" y="30" width="104" height="9" rx="2" fill="rgba(255,255,255,0.06)"/>
      <path d="M140 27 H178" stroke="#34d399" stroke-width="1.6" stroke-dasharray="3 2"/>
      <rect x="178" y="12" width="84" height="30" rx="5" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.2)"/>
      <text x="220" y="30" text-anchor="middle" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="9">NANO SPI</text>
    </svg>`,
    analog: `<svg viewBox="0 0 280 54" fill="none" aria-hidden="true">
      <path d="M12 36 H56 L72 16 L88 36 H134" stroke="#f87171" stroke-width="1.8" fill="none"/>
      <polygon points="154,14 154,40 186,27" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-width="1.8"/>
      <line x1="134" y1="27" x2="154" y2="27" stroke="#34d399" stroke-width="1.8"/>
      <line x1="186" y1="27" x2="216" y2="27" stroke="#38bdf8" stroke-width="1.8"/>
      <circle cx="232" cy="27" r="9" fill="rgba(248,113,113,0.22)" stroke="#f87171" stroke-width="1.6"/>
      <text x="232" y="30" text-anchor="middle" fill="#fca5a5" font-family="JetBrains Mono, monospace" font-size="7.5">LED</text>
    </svg>`
  };

  /* Helpers */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const ARROW_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;

  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2400);
  }

  function badgeHtml(label, style) {
    if (style === "emerald" || style === "done") return `<span class="badge">${esc(label)}</span>`;
    if (style === "amber" || style === "active") return `<span class="badge is-amber">${esc(label)}</span>`;
    return `<span class="mono" style="font-size:12px; color:var(--muted);">${esc(label)}</span>`;
  }

  function bindSpotlights(root = document) {
    root.querySelectorAll(".bento-card").forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = "1";
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }, { passive: true });
    });
  }

  function bindReveals() {
    const els = Array.from(document.querySelectorAll(".reveal"));
    if (!els.length) return;
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            obs.unobserve(e.target);
          }
        });
      }, { threshold: 0.05 });
      els.forEach((el) => obs.observe(el));
    } else {
      els.forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* ------------------------------------------------------------------------
     Mobile Menu
     ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  function closeMobileNav() {
    if (!mobileNav || !menuBtn) return;
    mobileNav.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileNav.classList.contains("is-open")) {
        closeMobileNav();
        menuBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Boot: load data/portfolio.json once
     ------------------------------------------------------------------------ */
  let DATA = null;
  let lastTrigger = null;

  function renderProjectCards(container, projects, telemetry) {
    const flagship = projects.find((p) => p.flagship);
    const regular = projects.filter((p) => !p.flagship);
    const activePhase = telemetry.phases.find((p) => p.state === "active") || telemetry.phases[0];

    const flagshipHtml = flagship ? `
      <article class="bento-card bento-flagship project-card reveal" data-categories="${esc(flagship.categories.join(" "))}">
        <div>
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            ${badgeHtml(flagship.badge, flagship.badgeStyle)}
            <span class="evidence-chip">${esc(flagship.evidenceType)}</span>
          </div>
          <h3>${esc(flagship.title)}</h3>
          <p>${esc(flagship.shortDesc)}</p>
          <div class="tags" style="margin-top:14px;">
            ${flagship.tags.map((t) => `<span>${esc(t)}</span>`).join("")}
          </div>
          <div style="margin-top:20px; display:flex; flex-wrap:wrap; gap:10px;">
            <button class="btn btn-primary btn-sm" type="button" data-switch-view="telemetry">Open full platform page &rarr;</button>
            <button class="btn btn-glass btn-sm" type="button" data-open-case="${esc(flagship.id)}">Quick summary</button>
            ${flagship.docUrl ? `<a class="btn btn-glass btn-sm" href="${esc(flagship.docUrl)}" target="_blank" rel="noopener">${esc(flagship.docLabel || "TDD")} &nearr;</a>` : ""}
            ${flagship.repoUrl ? `<a class="btn btn-glass btn-sm" href="${esc(flagship.repoUrl)}" target="_blank" rel="noopener">GitHub repo &nearr;</a>` : ""}
          </div>
        </div>

        <div class="roadmap-panel" aria-label="15-phase telemetry roadmap">
          <div class="roadmap-head">
            <span>15-Phase Roadmap</span>
            <span class="mono" style="color:var(--emerald-bright);">${telemetry.completedCount} complete &middot; Phase ${activePhase.n} active</span>
          </div>
          <div class="progress-track" role="progressbar" aria-valuenow="${telemetry.progressPct}" aria-valuemin="0" aria-valuemax="100" aria-label="Roadmap progress">
            <div class="progress-fill" style="width:${telemetry.progressPct}%;"></div>
          </div>
          <div class="phase-dots" id="phase-strip" role="tablist" aria-label="Select roadmap phase"></div>
          <div class="phase-info" aria-live="polite">
            <div class="phase-info-title" id="phase-title">Phase ${pad(activePhase.n)} &mdash; ${esc(activePhase.title)}</div>
            <div class="phase-info-desc" id="phase-desc">${esc(activePhase.shortDesc)}</div>
            <div class="phase-preview-actions">
              <button class="roadmap-row-btn" id="phase-open-btn" type="button" data-switch-view="telemetry" data-phase="${activePhase.n}">Open Phase ${pad(activePhase.n)} page &rarr;</button>
            </div>
          </div>
        </div>
      </article>` : "";

    const cardsHtml = regular.map((p) => `
      <article class="bento-card project-card${p.wide ? " bento-wide" : ""} reveal" data-categories="${esc(p.categories.join(" "))}">
        <div class="card-preview" aria-hidden="true">
          <span class="card-preview-tag">${esc(p.previewTag)}</span>
          <div class="mini-ui">
            <div class="mini-ui-head"><span>${esc(p.previewLeft)}</span><span style="color:${p.badgeStyle === "amber" ? "#fcd34d" : "#34d399"};">${esc(p.previewRight)}</span></div>
            ${PREVIEW_SVGS[p.previewSvg] || ""}
          </div>
        </div>
        <div class="card-body">
          <div class="card-meta">
            ${badgeHtml(p.badge, p.badgeStyle)}
            <span class="card-date">${esc(p.date)}</span>
          </div>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.shortDesc)}</p>
          <div class="tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
          <div class="card-footer" style="flex-wrap:wrap;">
            <button class="text-link" type="button" data-open-case="${esc(p.id)}">
              ${p.viewTarget ? "Quick summary" : "Read case study"} ${ARROW_SVG}
            </button>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              ${p.repoUrl ? `<a class="btn btn-glass btn-sm" href="${esc(p.repoUrl)}" target="_blank" rel="noopener">${p.viewTarget ? "Code" : "GitHub"} &nearr;</a>` : ""}
              ${p.viewTarget ? `<button class="btn btn-glass btn-sm" type="button" data-switch-view="${esc(p.viewTarget)}">Case study &rarr;</button>` : ""}
            </div>
          </div>
        </div>
      </article>`).join("");

    container.innerHTML = flagshipHtml + cardsHtml;

    const stripEl = document.getElementById("phase-strip");
    const pTitle = document.getElementById("phase-title");
    const pDesc = document.getElementById("phase-desc");
    const pOpenBtn = document.getElementById("phase-open-btn");
    if (stripEl) {
      telemetry.phases.forEach((ph) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "phase-dot" + (ph.state === "done" ? " is-done" : ph.state === "active" ? " is-active" : "") + (ph.n === activePhase.n ? " is-selected" : "");
        btn.textContent = pad(ph.n);
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(ph.n === activePhase.n));
        btn.setAttribute("aria-label", `Phase ${ph.n}: ${ph.title} (${ph.statusLabel})`);
        btn.addEventListener("click", () => {
          stripEl.querySelectorAll(".phase-dot").forEach((c) => {
            c.classList.remove("is-selected");
            c.setAttribute("aria-selected", "false");
          });
          btn.classList.add("is-selected");
          btn.setAttribute("aria-selected", "true");
          pTitle.textContent = `Phase ${pad(ph.n)} — ${ph.title}`;
          pDesc.textContent = ph.shortDesc;
          pOpenBtn.textContent = `Open Phase ${pad(ph.n)} page →`;
          pOpenBtn.dataset.phase = String(ph.n);
        });
        stripEl.appendChild(btn);
      });
    }
  }

  function renderTelemetryView(container, data) {
    const t = data.telemetry;
    const telProj = data.projects.find((p) => p.id === "telemetry");
    const backControl = PAGE_MODE === "home"
      ? `<button class="back-link" type="button" data-switch-view="home">&larr; Back to portfolio overview</button>`
      : `<a class="back-link" href="index.html#projects">&larr; Back to portfolio overview</a>`;
    const fpgaSwitch = PAGE_MODE === "home"
      ? `<button class="btn btn-glass btn-sm" type="button" data-switch-view="fpga">Switch to FPGA Bench &rarr;</button>`
      : `<a class="btn btn-glass btn-sm" href="fpga-motorsport.html">FPGA Bench &rarr;</a>`;

    container.innerHTML = `
      <section class="case-hero">
        <div class="wrap case-hero-grid">
          <div>
            ${backControl}
            <span class="kicker" style="display:block;">${esc(t.kicker)}</span>
            ${PAGE_MODE === "telemetry" ? `<h1>${esc(t.title)}</h1>` : `<h2 class="case-title">${esc(t.title)}</h2>`}
            <p class="lead">${esc(t.lead)}</p>
            <div class="tags" style="margin-top:20px;">
              ${t.tags.map((x) => `<span>${esc(x)}</span>`).join("")}
            </div>
            <div style="margin-top:22px; display:flex; gap:10px; flex-wrap:wrap;">
              <a class="btn btn-primary btn-sm" href="${esc(telProj.docUrl)}" target="_blank" rel="noopener">Read Technical Design Doc (TDD) &nearr;</a>
              <a class="btn btn-glass btn-sm" href="${esc(telProj.repoUrl)}" target="_blank" rel="noopener">View GitHub Repository &nearr;</a>
              ${fpgaSwitch}
            </div>
          </div>
          <aside class="bento-card facts-card" aria-label="Platform status">
            <span class="badge is-amber" style="width:fit-content;">${esc(t.statusBadge)}</span>
            <div>
              <div class="roadmap-head" style="margin-bottom:6px; font-size:12px;">
                <span>Roadmap Progress</span>
                <span class="mono" style="color:var(--emerald-bright);">${t.completedCount} / ${t.totalPhases} Complete</span>
              </div>
              <div class="progress-track" style="margin-bottom:0;" role="progressbar" aria-valuenow="${t.progressPct}" aria-valuemin="0" aria-valuemax="100" aria-label="Telemetry roadmap progress">
                <div class="progress-fill" style="width:${t.progressPct}%;"></div>
              </div>
            </div>
            ${t.facts.map((f) => `<div class="fact-item"><div class="k">${esc(f.k)}</div><div class="v">${esc(f.v)}</div></div>`).join("")}
          </aside>
        </div>
      </section>

      <div class="wrap tel-phase-nav-wrap" id="tel-phase-nav">
        <nav class="bento-card tel-phase-nav" aria-label="Telemetry platform phase pages">
          <span class="tel-phase-nav-label">Pages</span>
          <button class="tel-nav-overview is-selected" id="tel-nav-overview-btn" type="button" data-tel-phase="overview" aria-current="page">Overview</button>
          <div class="phase-dots" id="tel-phase-nav-pills" role="tablist" aria-label="Select phase page 1 to 15"></div>
        </nav>
      </div>

      <div class="tel-phase-subview is-active" id="tel-overview-pane">
        <div class="wrap case-layout">
          <aside class="bento-card toc" aria-label="Telemetry overview sections">
            <div class="toc-title">On this page</div>
            <a href="#tel-pipeline">Architecture &amp; parser</a>
            <a href="#tel-dataset">Reference dataset audit</a>
            <a href="#tel-cleaning">Phase 3 cleaning engine</a>
            <a href="#tel-roadmap">All 15 phase pages</a>
          </aside>
          <div class="case-content">
            <section class="bento-card case-card" id="tel-pipeline">
              <h2>Architecture &amp; reusable iRacing parser</h2>
              <p>Raw iRacing <code>.ibt</code> files remain immutable inside <code>data/raw/</code> while <code>src/acquisition/ibt_reader.py</code> exposes a reusable <code>parse_ibt()</code> interface returning a structured <code>TelemetryRecording</code> container. SQL storage and Dash/Plotly visualization are planned downstream phases and are not yet implemented.</p>
              <div class="pipeline" style="margin-top:18px;">
                ${t.pipeline.map((n, i) => `<span class="pipe-node">${esc(n)}</span>${i < t.pipeline.length - 1 ? '<span class="pipe-arrow" aria-hidden="true">&rarr;</span>' : ""}`).join("")}
              </div>
              <div class="equation-block">recording = parse_ibt(Path("data/raw/example.ibt"))</div>
            </section>
            <section class="bento-card case-card" id="tel-dataset">
              <h2>Reference dataset &amp; quality audit</h2>
              <p>Verified against a real 60 Hz iRacing recording (Toyota GR86 at Lime Rock Park Grand Prix, 2,336 m). Out of 287 discovered header definitions, 13 core channels were extracted across 22,325 samples.</p>
              <div class="table-scroll" style="margin-top:16px;" tabindex="0" aria-label="Scrollable dataset audit table">
                <table class="data-table">
                  <thead><tr><th>Check / Metric</th><th>Measured Value</th><th>Engineering Outcome</th></tr></thead>
                  <tbody>${t.datasetAudit.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
                </table>
              </div>
            </section>
            <section class="bento-card case-card" id="tel-cleaning">
              <h2>Phase 3: Telemetry cleaning &amp; discontinuity detection</h2>
              <p>Implemented in <code>src/processing/telemetry_cleaner.py</code> (commit <code>8c55bfa</code>), preserving original sample indices while filtering exact consecutive duplicates and flagging non-finite values and time discontinuities. SQL database storage remains pending.</p>
              <div class="tags" style="margin-top:14px;">
                ${t.cleaningFunctions.map((fn) => `<span>${esc(fn)}</span>`).join("")}
              </div>
              <div style="margin-top:16px;">
                <button class="roadmap-row-btn" type="button" data-tel-phase="3">Open Phase 03 dedicated page &rarr;</button>
              </div>
            </section>
            <section class="bento-card case-card" id="tel-roadmap">
              <h2>15-Phase iRacing development roadmap</h2>
              <p style="margin-bottom:14px;">Select any phase below to open its dedicated page with shareable URL routing.</p>
              <div class="table-scroll" tabindex="0" aria-label="Scrollable 15-phase roadmap table">
                <table class="data-table">
                  <thead><tr><th>Phase</th><th>Focus</th><th>Status</th><th style="text-align:right;">Page</th></tr></thead>
                  <tbody id="tel-roadmap-tbody"></tbody>
                </table>
              </div>
            </section>
          </div>
        </div>
      </div>

      <div class="tel-phase-subview" id="tel-phase-pane"></div>
    `;

    const navPills = document.getElementById("tel-phase-nav-pills");
    const tbody = document.getElementById("tel-roadmap-tbody");
    t.phases.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "phase-dot" + (p.state === "done" ? " is-done" : p.state === "active" ? " is-active" : "");
      btn.dataset.telPhase = String(p.n);
      btn.textContent = pad(p.n);
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", "false");
      btn.setAttribute("aria-label", `Open Phase ${p.n}: ${p.title} (${p.statusLabel})`);
      navPills.appendChild(btn);
    });
    tbody.innerHTML = t.phases.map((p) => `
      <tr>
        <td class="mono" style="white-space:nowrap;">Phase ${pad(p.n)}</td>
        <td><strong>${esc(p.title)}</strong></td>
        <td>${badgeHtml(p.statusLabel, p.state)}</td>
        <td style="text-align:right;"><button class="roadmap-row-btn" type="button" data-tel-phase="${p.n}">Open &rarr;</button></td>
      </tr>`).join("");
  }

  function renderFpgaView(container, data) {
    const f = data.fpga;
    const fpgaProj = data.projects.find((p) => p.id === "fpga");
    const backControl = PAGE_MODE === "home"
      ? `<button class="back-link" type="button" data-switch-view="home">&larr; Back to portfolio overview</button>`
      : `<a class="back-link" href="index.html#projects">&larr; Back to portfolio overview</a>`;
    const telSwitch = PAGE_MODE === "home"
      ? `<button class="btn btn-glass btn-sm" type="button" data-switch-view="telemetry">Switch to Telemetry Platform &rarr;</button>`
      : `<a class="btn btn-glass btn-sm" href="telemetry-platform.html">Telemetry Platform &rarr;</a>`;

    container.innerHTML = `
      <section class="case-hero">
        <div class="wrap case-hero-grid">
          <div>
            ${backControl}
            <span class="kicker" style="display:block;">${esc(f.kicker)}</span>
            ${PAGE_MODE === "fpga" ? `<h1>${esc(f.title)}</h1>` : `<h2 class="case-title">${esc(f.title)}</h2>`}
            <p class="lead">${esc(f.lead)}</p>
            <div class="tags" style="margin-top:20px;">
              ${f.tags.map((x) => `<span>${esc(x)}</span>`).join("")}
            </div>
            <div style="margin-top:22px; display:flex; gap:10px; flex-wrap:wrap;">
              <a class="btn btn-primary btn-sm" href="${esc(fpgaProj.repoUrl)}" target="_blank" rel="noopener">View GitHub Repository &nearr;</a>
              ${telSwitch}
            </div>
          </div>
          <aside class="bento-card facts-card" aria-label="FPGA project summary">
            <span class="badge" style="width:fit-content;">${esc(f.statusBadge)}</span>
            <div>
              <div class="roadmap-head" style="margin-bottom:6px; font-size:12px;">
                <span>Completion</span>
                <span class="mono" style="color:var(--emerald-bright);">100%</span>
              </div>
              <div class="progress-track" style="margin-bottom:0;" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100" aria-label="FPGA completion">
                <div class="progress-fill" style="width:100%;"></div>
              </div>
            </div>
            ${f.facts.map((x) => `<div class="fact-item"><div class="k">${esc(x.k)}</div><div class="v">${esc(x.v)}</div></div>`).join("")}
          </aside>
        </div>
      </section>

      <div class="wrap case-layout">
        <aside class="bento-card toc" aria-label="FPGA case study sections">
          <div class="toc-title">On this page</div>
          <a href="#fpga-architecture">System architecture</a>
          <a href="#fpga-rtl">16 VHDL modules</a>
          <a href="#fpga-waveforms">ModelSim waveforms</a>
          <a href="#fpga-verification">Quartus &amp; verification</a>
          <a href="#fpga-ai">AI contribution</a>
          <a href="#fpga-checklist">Completion checklist</a>
        </aside>
        <div class="case-content">
          <section class="bento-card case-card" id="fpga-architecture">
            <h2>System architecture &amp; clock-domain synchronization</h2>
            <p>Two independently knob-controlled DC motors feed 3.3 V encoder pulses into <code>motorsport_top.vhd</code> on the DE2-115. Because encoder edges are asynchronous to the 50 MHz system clock, each input passes through a <strong>two-stage flip-flop synchronizer</strong> to <em>reduce the probability of metastability propagating</em> into downstream logic by allowing one 20 ns clock period for the first stage to settle before the second stage samples it.</p>
            <p>Accepted rising edges drive independent period counters with a 250 ms missing-pulse timeout, multicycle RPM calculation, stabilized seven-segment displays, nine diagnostic LEDs, and bidirectional 115,200-baud UART telemetry with XOR checksum validation.</p>
            <div class="pipeline" style="margin-top:18px;">
              ${f.pipeline.map((n, i) => `<span class="pipe-node">${esc(n)}</span>${i < f.pipeline.length - 1 ? '<span class="pipe-arrow" aria-hidden="true">&rarr;</span>' : ""}`).join("")}
            </div>
            <div class="equation-block">RPM = (60 &times; 50,000,000 Hz) / (N_ticks &times; 1,120 edges/rev)</div>
          </section>

          <section class="bento-card case-card" id="fpga-rtl">
            <h2>16 VHDL RTL modules &amp; protocol stack</h2>
            <div class="table-scroll" tabindex="0" aria-label="Scrollable VHDL module table">
              <table class="data-table">
                <thead><tr><th>Subsystem</th><th>Modules</th><th>Responsibility</th></tr></thead>
                <tbody>${f.modules.map((r) => `<tr><td>${esc(r[0])}</td><td><code>${esc(r[1])}</code></td><td>${esc(r[2])}</td></tr>`).join("")}</tbody>
              </table>
            </div>
          </section>

          <section class="bento-card case-card" id="fpga-waveforms">
            <h2>ModelSim simulation waveforms</h2>
            <p>Simulated timing captures saved as optimized lossless WebP assets with PNG fallback. Wide captures scroll inside their own container to prevent horizontal page overflow.</p>
            <div class="evidence-gallery">
              ${f.waveforms.map((w) => `
                <figure>
                  <div class="evidence-frame" tabindex="0" aria-label="Horizontally scrollable waveform capture">
                    <picture>
                      <source srcset="${esc(w.webp)}" type="image/webp" />
                      <img src="${esc(w.png)}" width="${w.width}" height="${w.height}" loading="${PAGE_MODE === "fpga" ? "eager" : "lazy"}" decoding="async" alt="${esc(w.alt)}" />
                    </picture>
                  </div>
                  <figcaption>
                    <span><strong>${esc(w.title)}:</strong> ${esc(w.caption)}</span>
                    <span class="scroll-hint">Scroll frame &harr;</span>
                  </figcaption>
                </figure>`).join("")}
            </div>
          </section>

          <section class="bento-card case-card" id="fpga-verification">
            <h2>Quartus Fitter, TimeQuest &amp; verification</h2>
            <div class="table-scroll" tabindex="0" aria-label="Scrollable verification metrics table">
              <table class="data-table">
                <thead><tr><th>Metric</th><th>Measured Value</th><th>Evidence Type</th></tr></thead>
                <tbody>${f.verification.map((r) => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join("")}</tbody>
              </table>
            </div>
          </section>

          <section class="bento-card case-card" id="fpga-ai">
            <h2>Authorship &amp; AI assistance disclosure</h2>
            <div class="table-scroll" tabindex="0" aria-label="Scrollable AI contribution table">
              <table class="data-table">
                <thead><tr><th>Subsystem</th><th>Primary Authoring</th><th>AI Assistance</th></tr></thead>
                <tbody>${f.aiDisclosure.map((r) => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join("")}</tbody>
              </table>
            </div>
          </section>

          <section class="bento-card case-card" id="fpga-checklist">
            <h2>Completion checklist</h2>
            <ul class="checklist">
              ${f.checklist.map((item) => `<li>${esc(item)}</li>`).join("")}
            </ul>
          </section>
        </div>
      </div>
    `;
  }

  function openTelemetryPhase(target, pushHistory = false) {
    const overviewPane = document.getElementById("tel-overview-pane");
    const phasePane = document.getElementById("tel-phase-pane");
    const overviewBtn = document.getElementById("tel-nav-overview-btn");
    const pillsWrap = document.getElementById("tel-phase-nav-pills");
    if (!overviewPane || !phasePane || !DATA) return;

    const phases = DATA.telemetry.phases;
    const isOverview = target === "overview" || target === null || target === undefined;
    const phaseNum = isOverview ? null : Number(target);

    if (overviewBtn) {
      overviewBtn.classList.toggle("is-selected", isOverview);
      overviewBtn.setAttribute("aria-current", isOverview ? "page" : "false");
    }
    if (pillsWrap) {
      pillsWrap.querySelectorAll(".phase-dot").forEach((btn) => {
        const active = !isOverview && Number(btn.dataset.telPhase) === phaseNum;
        btn.classList.toggle("is-selected", active);
        btn.setAttribute("aria-selected", String(active));
      });
    }

    if (isOverview) {
      phasePane.classList.remove("is-active");
      overviewPane.classList.add("is-active");
      document.title = `Motorsport Telemetry Platform — ${DATA.profile.name}`;
    } else {
      const p = phases.find((x) => x.n === phaseNum);
      if (!p) return;
      const prev = phaseNum > 1 ? phaseNum - 1 : null;
      const next = phaseNum < phases.length ? phaseNum + 1 : null;
      const listCls = p.state === "done" ? "phase-list is-done" : p.state === "active" ? "phase-list is-active" : "phase-list";
      const heading = p.state === "done" ? "Completed Work" : p.state === "active" ? "Active & Remaining Work" : "Planned Deliverables";

      phasePane.innerHTML = `
        <div class="phase-page-top">
          <button class="back-link" type="button" data-tel-phase="overview" style="margin:0;">&larr; Telemetry Overview</button>
          <div class="phase-pager">
            ${prev ? `<button class="btn btn-glass btn-sm" type="button" data-tel-phase="${prev}">&larr; Phase ${pad(prev)}</button>` : ""}
            ${next ? `<button class="btn btn-glass btn-sm" type="button" data-tel-phase="${next}">Phase ${pad(next)} &rarr;</button>` : ""}
          </div>
        </div>
        <article class="bento-card phase-detail-card">
          <div class="phase-detail-header">
            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
              <span class="kicker" style="margin:0;">iRacing Telemetry Platform &middot; Phase ${pad(p.n)} of ${phases.length}</span>
              ${badgeHtml(p.statusLabel, p.state)}
            </div>
            <h2>Phase ${pad(p.n)} &mdash; ${esc(p.title)}</h2>
            <p>${esc(p.summary)}</p>
          </div>
          <div class="phase-metrics-grid">
            ${p.metrics.map(([v, k]) => `<div class="phase-metric-box"><div class="v">${esc(v)}</div><div class="k">${esc(k)}</div></div>`).join("")}
          </div>
          <div>
            <div class="phase-section-label">${heading}</div>
            <ul class="${listCls}">${p.items.map((it) => `<li><span>${esc(it)}</span></li>`).join("")}</ul>
          </div>
          <div>
            <div class="phase-section-label">Phase Specifications</div>
            <div class="table-scroll" tabindex="0">
              <table class="data-table">
                <thead><tr><th>Attribute</th><th>Value</th><th>Notes</th></tr></thead>
                <tbody>${p.specs.map(([a, b, c]) => `<tr><td>${esc(a)}</td><td><code>${esc(b)}</code></td><td>${esc(c)}</td></tr>`).join("")}</tbody>
              </table>
            </div>
          </div>
          <div class="phase-footer-nav">
            <div>${prev ? `<button class="btn btn-glass btn-sm" type="button" data-tel-phase="${prev}">&larr; Phase ${pad(prev)}: ${esc(phases[prev - 1].title)}</button>` : `<button class="btn btn-glass btn-sm" type="button" data-tel-phase="overview">&larr; Back to Overview</button>`}</div>
            <div>${next ? `<button class="btn btn-primary btn-sm" type="button" data-tel-phase="${next}">Phase ${pad(next)}: ${esc(phases[next - 1].title)} &rarr;</button>` : `<button class="btn btn-primary btn-sm" type="button" data-tel-phase="overview">Back to Overview</button>`}</div>
          </div>
        </article>`;

      overviewPane.classList.remove("is-active");
      phasePane.classList.add("is-active");
      document.title = `Phase ${pad(p.n)}: ${p.title} — Telemetry Platform`;
    }

    if (pushHistory && window.history && window.history.pushState) {
      const hash = PAGE_MODE === "home"
        ? (isOverview ? "#telemetry" : `#telemetry/phase-${phaseNum}`)
        : (isOverview ? "#overview" : `#phase-${phaseNum}`);
      if (window.location.hash !== hash) {
        window.history.pushState({ view: "telemetry", phase: isOverview ? "overview" : phaseNum }, "", hash);
      }
    }

    const navWrap = document.getElementById("tel-phase-nav");
    if (navWrap && !isOverview && pushHistory) {
      navWrap.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    bindSpotlights(phasePane);
  }

  function switchView(viewName, scrollTargetId = null, telPhase = null, pushHistory = true) {
    const views = Array.from(document.querySelectorAll(".view-pane"));
    if (!views.length) {
      if (viewName === "telemetry" && telPhase !== null) openTelemetryPhase(telPhase, pushHistory);
      return;
    }
    const targetPane = document.getElementById(`view-${viewName}`);
    if (!targetPane) return;

    views.forEach((v) => v.classList.toggle("is-active", v === targetPane));
    document.querySelectorAll(".nav-desktop [data-switch-view]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.switchView === viewName && !b.dataset.scrollTo);
    });

    if (viewName === "telemetry") {
      openTelemetryPhase(telPhase ?? "overview", false);
    } else if (viewName === "fpga") {
      document.title = `FPGA Motorsport Sensor Bench — ${DATA?.profile?.name || "Cayden Drost"}`;
    } else {
      document.title = BASE_TITLE;
    }

    if (pushHistory && window.history && window.history.pushState) {
      let hash = "#top";
      if (viewName === "telemetry") hash = telPhase && telPhase !== "overview" ? `#telemetry/phase-${telPhase}` : "#telemetry";
      else if (viewName === "fpga") hash = "#fpga";
      else if (scrollTargetId) hash = `#${scrollTargetId}`;
      if (window.location.hash !== hash) {
        window.history.pushState({ view: viewName, scrollTo: scrollTargetId, phase: telPhase }, "", hash);
      }
    }

    if (scrollTargetId) {
      const el = document.getElementById(scrollTargetId);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 30);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function applyHashRoute() {
    if (!DATA) return;
    const h = (window.location.hash || "").toLowerCase();
    if (PAGE_MODE === "home") {
      if (h === "#fpga") switchView("fpga", null, null, false);
      else if (h === "#telemetry") switchView("telemetry", null, "overview", false);
      else if (h.startsWith("#telemetry/phase-")) {
        const n = parseInt(h.replace("#telemetry/phase-", ""), 10);
        if (n >= 1 && n <= DATA.telemetry.phases.length) switchView("telemetry", null, n, false);
      } else if (["#projects", "#experience", "#about", "#contact"].includes(h)) {
        switchView("home", h.slice(1), null, false);
      } else {
        switchView("home", null, null, false);
      }
    } else if (PAGE_MODE === "telemetry") {
      if (h.startsWith("#phase-")) {
        const n = parseInt(h.replace("#phase-", ""), 10);
        if (n >= 1 && n <= DATA.telemetry.phases.length) openTelemetryPhase(n, false);
      } else {
        openTelemetryPhase("overview", false);
      }
    }
  }

  /* ------------------------------------------------------------------------
     Accessible Modal Drawer with Focus Trap
     ------------------------------------------------------------------------ */
  const drawer = document.getElementById("case-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const drawerBody = document.getElementById("drawer-body");
  const drawerEyebrow = document.getElementById("drawer-eyebrow");
  const drawerClose = document.getElementById("drawer-close");

  function openCase(id, triggerEl) {
    const p = DATA?.projects.find((x) => x.id === id);
    if (!p || !drawer) return;
    const c = p.caseStudy;
    lastTrigger = triggerEl || document.activeElement;
    drawerEyebrow.textContent = c.eyebrow;

    const fullBtn = p.viewTarget
      ? `<button class="btn btn-primary btn-sm" type="button" data-drawer-view="${esc(p.viewTarget)}">Open full project view &rarr;</button>`
      : "";
    const repoBtn = p.repoUrl
      ? `<a class="btn btn-glass btn-sm" href="${esc(p.repoUrl)}" target="_blank" rel="noopener">GitHub Repo &nearr;</a>`
      : "";
    const docBtn = p.docUrl
      ? `<a class="btn btn-glass btn-sm" href="${esc(p.docUrl)}" target="_blank" rel="noopener">${esc(p.docLabel || "Docs")} &nearr;</a>`
      : "";
    const actionRow = (fullBtn || repoBtn || docBtn)
      ? `<div style="margin-top:16px; display:flex; gap:10px; flex-wrap:wrap;">${fullBtn}${repoBtn}${docBtn}</div>`
      : "";

    drawerBody.innerHTML = `
      <div>
        <h2 id="drawer-title" style="font-size:26px;">${esc(p.title)}</h2>
        <p style="margin-top:10px; color:var(--ink-2);">${esc(c.summary)}</p>
        <div class="tags" style="margin-top:12px;">
          <span>${esc(p.evidenceType)}</span>
          <span>${esc(p.contribution)}</span>
        </div>
        ${actionRow}
      </div>
      <div class="drawer-metrics">
        ${c.metrics.map(([v, k]) => `<div class="drawer-metric"><div class="v">${esc(v)}</div><div class="k">${esc(k)}</div></div>`).join("")}
      </div>
      <div>
        <h3 style="font-size:17px; margin-bottom:10px;">System Architecture</h3>
        <div class="pipeline">${c.pipeline.map((n, i) => `<span class="pipe-node">${esc(n)}</span>${i < c.pipeline.length - 1 ? '<span class="pipe-arrow" aria-hidden="true">&rarr;</span>' : ""}`).join("")}</div>
        <p style="margin-top:12px; color:var(--muted); font-size:15px;">${esc(c.overview)}</p>
      </div>
      <div>
        <h3 style="font-size:17px; margin-bottom:10px;">${esc(c.tableTitle)}</h3>
        <div class="table-scroll" tabindex="0">
          <table class="data-table">
            <thead><tr>${c.tableCols.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
            <tbody>${c.tableRows.map((r) => `<tr>${r.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table>
        </div>
      </div>`;

    const jumpBtn = drawerBody.querySelector("[data-drawer-view]");
    if (jumpBtn) {
      jumpBtn.addEventListener("click", () => {
        const view = jumpBtn.dataset.drawerView;
        closeCase();
        switchView(view);
      });
    }

    drawer.classList.add("is-open");
    backdrop.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    drawerClose.focus();
  }

  function closeCase() {
    if (!drawer || !drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
  }

  if (drawerClose) drawerClose.addEventListener("click", closeCase);
  if (backdrop) backdrop.addEventListener("click", closeCase);
  document.addEventListener("keydown", (e) => {
    if (!drawer || !drawer.classList.contains("is-open")) return;
    if (e.key === "Escape") { closeCase(); return; }
    if (e.key === "Tab") {
      const focusable = drawer.querySelectorAll('a[href], button:not([disabled]), [tabindex="0"]');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* Delegated Events */
  document.addEventListener("click", (e) => {
    const viewBtn = e.target.closest("[data-switch-view]");
    if (viewBtn) {
      e.preventDefault();
      const rawPhase = viewBtn.dataset.phase;
      const phase = rawPhase !== undefined ? (rawPhase === "overview" ? "overview" : Number(rawPhase)) : null;
      switchView(viewBtn.dataset.switchView, viewBtn.dataset.scrollTo || null, phase, true);
      closeMobileNav();
      return;
    }

    const phaseBtn = e.target.closest("[data-tel-phase]");
    if (phaseBtn) {
      e.preventDefault();
      const t = phaseBtn.dataset.telPhase;
      openTelemetryPhase(t === "overview" ? "overview" : Number(t), true);
      return;
    }

    const caseBtn = e.target.closest("[data-open-case]");
    if (caseBtn) {
      openCase(caseBtn.dataset.openCase, caseBtn);
      return;
    }

    const filterBtn = e.target.closest(".filter-pill");
    if (filterBtn) {
      const filter = filterBtn.dataset.filter;
      document.querySelectorAll(".filter-pill").forEach((b) => {
        const active = b === filterBtn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      document.querySelectorAll(".project-card").forEach((card) => {
        const cats = (card.dataset.categories || "").split(" ");
        card.classList.toggle("is-hidden", !(filter === "all" || cats.includes(filter)));
      });
      return;
    }

    const copyBtn = e.target.closest("[data-copy-email]");
    if (copyBtn) {
      const email = copyBtn.dataset.copyEmail;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(email).then(() => showToast(`Copied ${email}`)).catch(() => showToast(email));
      } else {
        showToast(email);
      }
    }
  });

  window.addEventListener("popstate", applyHashRoute);
  window.addEventListener("hashchange", applyHashRoute);

  /* Honest mailto Contact Form */
  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  if (form && formStatus) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const msg = form.message.value.trim();
      if (!name || !email || !email.includes("@") || !msg) {
        formStatus.style.color = "#f87171";
        formStatus.textContent = "Please fill in your name, a valid email address, and a message.";
        return;
      }
      const subject = encodeURIComponent(form.topic.value.trim() || `Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
      formStatus.style.color = "#34d399";
      formStatus.textContent = "Opening your default email app addressed to caydendrost@gmail.com.";
      showToast("Draft opened in your email app");
      window.location.href = `mailto:caydendrost@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  /* Fetch single source of truth */
  fetch("data/portfolio.json")
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => {
      DATA = data;

      const grid = document.getElementById("projects-grid");
      if (grid) renderProjectCards(grid, data.projects, data.telemetry);

      const telMount = document.getElementById("telemetry-mount");
      if (telMount) renderTelemetryView(telMount, data);

      const fpgaMount = document.getElementById("fpga-mount");
      if (fpgaMount) renderFpgaView(fpgaMount, data);

      const interestsMount = document.getElementById("interests-mount");
      if (interestsMount) {
        interestsMount.innerHTML = `
          <div>
            <div class="interests-label">Primary Career Interests</div>
            <div class="tags is-primary">${data.profile.primaryInterests.map((i) => `<span>${esc(i)}</span>`).join("")}</div>
          </div>
          <div>
            <div class="interests-label is-secondary">Additional Interests</div>
            <div class="tags">${data.profile.additionalInterests.map((i) => `<span>${esc(i)}</span>`).join("")}</div>
          </div>`;
      }

      bindSpotlights();
      bindReveals();
      applyHashRoute();
    })
    .catch((err) => {
      const target = document.getElementById("projects-grid") || document.getElementById("telemetry-mount") || document.getElementById("fpga-mount");
      if (target) {
        target.innerHTML = `<div class="load-error">Could not load <code>data/portfolio.json</code> (${esc(err.message)}). Serve locally with <code>python -m http.server</code> or view live at <a href="https://cayden-drost.github.io/">cayden-drost.github.io</a>.</div>`;
      }
    });
})();

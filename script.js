/* ==========================================================================
   Cayden Drost — Portfolio Interactivity (iRacing-Only + 15 Phase Pages)
   ========================================================================== */
(function () {
  "use strict";

  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2400);
  }

  /* 1. Multi-View Router (Works inside single-file previews AND normal browsers) */
  const views = Array.from(document.querySelectorAll(".view-pane"));
  const navViewBtns = Array.from(document.querySelectorAll("[data-switch-view]"));

  function switchView(viewName, scrollTargetId, telPhase) {
    if (!views.length) {
      if (viewName === "telemetry" && telPhase !== undefined) {
        openTelemetryPhase(telPhase);
      }
      return;
    }
    const targetPane = document.getElementById(`view-${viewName}`);
    if (!targetPane) return;

    views.forEach((v) => v.classList.toggle("is-active", v === targetPane));
    navViewBtns.forEach((b) => {
      if (b.closest(".nav-desktop")) {
        b.classList.toggle("is-active", b.dataset.switchView === viewName && !b.dataset.scrollTo);
      }
    });

    if (viewName === "telemetry") {
      if (telPhase !== undefined && telPhase !== null) {
        openTelemetryPhase(telPhase);
      }
    }

    if (window.history && window.history.replaceState) {
      if (viewName === "telemetry") {
        const hash = telPhase && telPhase !== "overview" ? `#telemetry/phase-${telPhase}` : "#telemetry";
        window.history.replaceState(null, "", hash);
      } else if (viewName === "fpga") {
        window.history.replaceState(null, "", "#fpga");
      } else if (scrollTargetId) {
        window.history.replaceState(null, "", `#${scrollTargetId}`);
      } else {
        window.history.replaceState(null, "", "#top");
      }
    }

    if (scrollTargetId) {
      const el = document.getElementById(scrollTargetId);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 30);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-switch-view]");
    if (!trigger) return;
    e.preventDefault();
    const viewName = trigger.dataset.switchView;
    const scrollTo = trigger.dataset.scrollTo || null;
    const phaseRaw = trigger.dataset.phase;
    const telPhase = phaseRaw !== undefined ? (phaseRaw === "overview" ? "overview" : Number(phaseRaw)) : null;
    switchView(viewName, scrollTo, telPhase);

    const mobileNav = document.getElementById("mobile-nav");
    const menuBtn = document.getElementById("menu-toggle");
    if (mobileNav && mobileNav.classList.contains("is-open")) {
      mobileNav.classList.remove("is-open");
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  /* 2. Cursor Spotlight Glow & Scroll Reveal */
  document.querySelectorAll(".bento-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  const reveals = Array.from(document.querySelectorAll(".reveal"));
  if (reveals.length && "IntersectionObserver" in window) {
    const revObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            revObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.05 }
    );
    reveals.forEach((el) => revObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* 3. Mobile Menu */
  const menuBtn = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileNav.classList.contains("is-open")) {
        mobileNav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* 4. iRacing-Only 15-Phase Data & Dedicated Phase Sub-Pages */
  const phases = [
    {
      n: 1,
      title: "Environment & Telemetry Acquisition",
      shortDesc: "COMPLETE (v0.1.0, commit 8551dfc) — Auto iRacing IBT discovery, 13-channel extraction across 22,325 samples (290,225 measurements), and CSV round-trip integrity.",
      statusLabel: "Complete · v0.1.0",
      state: "done",
      summary: "Established the reproducible Python project structure, iRacing binary discovery via PyIRSDK, required-channel validation, sample alignment, and verified CSV export using a real 60 Hz Toyota GR86 recording at Lime Rock Park Grand Prix (2,336 m).",
      metrics: [["287", "IBT channels discovered"], ["22,325", "Samples captured (60 Hz)"], ["290,225", "Measurements preserved"]],
      items: [
        "Automatic iRacing .ibt discovery inside data/raw/ while preserving originals unchanged",
        "Explicit validation of 13 required channels before extraction (reporting all missing names together)",
        "Sample-count alignment check against SessionTime reference length",
        "Pandas DataFrame construction and exact CSV round-trip integrity verification",
        "Initial timestamp interval statistics, missing/non-finite checks, and quality report",
        "Baseline version tagged v0.1.0 (commit 8551dfc)"
      ],
      specs: [
        ["Primary Module", "src/acquisition/ibt_reader.py", "IBT binary reader & integrity checks"],
        ["Reference Dataset", "Toyota GR86 · Lime Rock Park GP", "2,336 m circuit, nominal 60 Hz"],
        ["Version / Commit", "v0.1.0 · 8551dfc", "Completed December 21, 2026"]
      ]
    },
    {
      n: 2,
      title: "iRacing Telemetry File Parser",
      shortDesc: "COMPLETE (v0.2.0, commit 65f3ba0) — Standardized channel naming, SI unit conversions, track/car metadata extraction, and reusable parse_ibt() interface.",
      statusLabel: "Complete · v0.2.0",
      state: "done",
      summary: "Refactored acquisition logic into a clean, reusable parse_ibt() API returning a structured TelemetryRecording container with standardized snake_case channel names, normalized SI engineering units, and full iRacing session metadata.",
      metrics: [["parse_ibt()", "Reusable parser API"], ["SI Units", "m/s · rad · rpm · m"], ["15 / 15", "Phase 2 pytest baseline"]],
      items: [
        "Mapped native iRacing headers via IRACING_CHANNEL_MAP to standardized names",
        "Implemented unit normalization factors (km/h & mph → m/s, deg → rad, rad/s → rpm, % → fraction)",
        "Extracted track, player vehicle, and session metadata from iRacing headers",
        "Created structured TelemetryRecording data container (telemetry_df, metadata, channel_units, quality_report)",
        "Added dynamic required and optional channel schema validation",
        "Finalized Phase 2 docs and tagged v0.2.0 (commit 65f3ba0)"
      ],
      specs: [
        ["Primary Modules", "ibt_reader.py · telemetry_recording.py", "Reusable parser & recording container"],
        ["Test Coverage", "test_channel_validation · test_unit_normalization · test_ibt_parser", "15 tests passing at Phase 2 baseline"],
        ["Version / Commit", "v0.2.0 · 65f3ba0", "Committed December 2026"]
      ]
    },
    {
      n: 3,
      title: "Data Cleaning, Validation & SQL Storage",
      shortDesc: "IN PROGRESS (commit 8c55bfa) — Implemented telemetry_cleaner.py for redundant samples, timestamp discontinuities, and non-finite checks; 20/20 pytest tests passing.",
      statusLabel: "In Progress · Phase 3",
      state: "active",
      summary: "Builds non-destructive iRacing data cleaning and discontinuity segmentation in src/processing/telemetry_cleaner.py before introducing SQL storage for processed sessions and downstream lap queries.",
      metrics: [["5 Functions", "telemetry_cleaner.py"], ["20 / 20", "Pytest passing (1.59s)"], ["1.5× Gap", "Discontinuity threshold"]],
      items: [
        "prepare_cleaning_data() deep-copies telemetry and preserves original source_sample indices",
        "analyze_timestamp_quality() flags invalid, duplicate, backward, irregular (>10%), and redundant samples",
        "remove_redundant_samples() drops exact consecutive duplicates without mutating raw data",
        "analyze_missing_data() counts NaN and infinite measurements per sample row",
        "analyze_discontinuities() assigns contiguous zero-based segment_id boundaries across gaps and conflicts",
        "Next: finalize SQL storage schema and multi-session ingestion pipeline"
      ],
      specs: [
        ["Primary Module", "src/processing/telemetry_cleaner.py", "Committed in 8c55bfa"],
        ["Reference Anomalies", "9 dupes · 1 backward · 26 irregular · 16 gaps", "All preserved & accurately flagged"],
        ["Automated Tests", "tests/test_telemetry_cleaner.py", "20 / 20 total pytest suite passing"]
      ]
    },
    {
      n: 4,
      title: "Lap Segmentation & Filtering",
      shortDesc: "Planned: automatic iRacing lap and out-lap splitting with OnPitRoad and incident-count filtering.",
      statusLabel: "Planned",
      state: "planned",
      summary: "Splits continuous cleaned iRacing telemetry segments into individual laps, separating flying laps from out-laps, in-laps, pit-road activity, and incident-affected laps.",
      metrics: [["lap_number", "Boundary channel"], ["OnPitRoad", "Pit-lap filter"], ["Incidents", "Clean-lap flag"]],
      items: [
        "Detect lap boundaries using cleaned lap_number transitions and continuous segment_id",
        "Classify out-laps, in-laps, incomplete laps, and pit-road segments via on_pit_road",
        "Flag incident laps whenever driver_incident_count increases",
        "Compute verified per-lap durations cross-checked against last_lap_time",
        "Persist clean lap index metadata for fast filtering and comparison"
      ],
      specs: [
        ["Target Module", "src/processing/lap_segmentation.py", "Planned Phase 4"],
        ["Inputs", "Cleaned iRacing DataFrame & segment_id", "Output of Phase 3"],
        ["Outputs", "Indexed, classified flying-lap records", "Feeds plotting & alignment"]
      ]
    },
    {
      n: 5,
      title: "Core Telemetry Plotting",
      shortDesc: "Planned: synchronized iRacing speed, throttle, brake, steering, RPM, and gear trace visualizations.",
      statusLabel: "Planned",
      state: "planned",
      summary: "Generates crisp, multi-channel time-series plots linking driver inputs directly to vehicle response for any selected iRacing lap.",
      metrics: [["6+ Traces", "Synchronized subplots"], ["60 Hz", "Native sample rate"], ["Export", "Saved to outputs/"]],
      items: [
        "Plot aligned vehicle_speed, throttle, brake, steering_wheel_angle, engine_speed, and gear",
        "Overlay two iRacing laps visually for rapid qualitative comparison",
        "Highlight braking zones, full-throttle stretches, and gear-shift points",
        "Export clean static engineering figures into outputs/ separate from source data"
      ],
      specs: [
        ["Target Module", "src/visualization/", "Planned Phase 5"],
        ["Key Channels", "Speed, Throttle, Brake, Steering, RPM, Gear", "Standardized SI units"],
        ["Validation", "Visual alignment against raw SessionTime", "No fabricated smoothing"]
      ]
    },
    {
      n: 6,
      title: "Distance Alignment",
      shortDesc: "Planned: resampling iRacing channels onto uniform lap_distance and lap_progress grids.",
      statusLabel: "Planned",
      state: "planned",
      summary: "Converts time-indexed iRacing laps onto a shared spatial grid using lap_distance (m) and lap_progress (0–1) so every braking point and apex aligns meter-for-meter across laps of different speeds.",
      metrics: [["lap_distance", "Meters around track"], ["lap_progress", "Normalized 0–1"], ["Uniform", "Spatial resampling"]],
      items: [
        "Verify monotonic lap_distance progression inside each continuous lap",
        "Resample continuous channels (speed, throttle, brake, steering) via interpolation",
        "Handle discrete signals (gear, flags) safely without invalid fractional values",
        "Quantify interpolation error to ensure fidelity around sharp braking transitions"
      ],
      specs: [
        ["Target Module", "src/processing/distance_alignment.py", "Planned Phase 6"],
        ["Primary Key", "lap_distance (m) / lap_progress", "Lime Rock reference: 2,336 m"],
        ["Outputs", "Distance-aligned multi-lap arrays", "Enables accurate Delta-T math"]
      ]
    },
    {
      n: 7,
      title: "Reference Lap & Time Delta",
      shortDesc: "Planned: distance-aligned cumulative Delta-T calculation comparing any iRacing lap against a reference lap.",
      statusLabel: "Planned",
      state: "planned",
      summary: "Computes cumulative and instantaneous time gain/loss between a target lap and a reference lap (such as session best or theoretical best) along the entire iRacing circuit.",
      metrics: [["Δt(s)", "Cumulative delta"], ["dΔt/ds", "Time-loss slope"], ["SQL", "Lap retrieval"]],
      items: [
        "Integrate inverse speed (ds / v) along aligned distance grids to compute cumulative Delta-T",
        "Compute local delta gradient to pinpoint exact zones of time loss or gain",
        "Select reference laps programmatically (fastest clean lap, median lap, or user choice)",
        "Cross-check integrated lap time against recorded iRacing lap timing"
      ],
      specs: [
        ["Target Module", "src/analysis/time_delta.py", "Planned Phase 7"],
        ["Inputs", "Phase 6 distance-aligned iRacing laps", "Requires continuous clean laps"],
        ["Outputs", "Delta-T curves & ranked loss intervals", "Feeds corner attribution"]
      ]
    },
    {
      n: 8,
      title: "Track Mapping & Corner Segmentation",
      shortDesc: "Planned: automatic iRacing corner detection, braking/apex/exit markers, and track map overlays.",
      statusLabel: "Planned",
      state: "planned",
      summary: "Builds circuit geometry maps and segments each iRacing track into named straights and corners with repeatable entry, apex, and exit distance windows.",
      metrics: [["Corners", "Repeatable segments"], ["Zones", "Entry · Apex · Exit"], ["Track Map", "Spatial overlay"]],
      items: [
        "Detect corner zones using speed minima, steering curvature, and braking onset",
        "Define consistent entry, braking, minimum-speed apex, and exit distance markers",
        "Support reusable circuit definition files for each iRacing track",
        "Overlay Delta-T loss heatmaps directly onto the track map"
      ],
      specs: [
        ["Target Module", "src/analysis/track_mapping.py", "Planned Phase 8"],
        ["First Circuit", "Lime Rock Park GP (2,336 m)", "Expandable to other iRacing tracks"],
        ["Outputs", "Corner boundary definitions & track plots", "Inputs for corner metrics"]
      ]
    },
    {
      n: 9,
      title: "Corner Performance Analysis",
      shortDesc: "Planned: braking point, minimum apex speed, trail-braking, and throttle-exit loss attribution per corner.",
      statusLabel: "Planned",
      state: "planned",
      summary: "Breaks down every corner of an iRacing lap into actionable driver metrics — identifying whether time was lost under braking, at mid-corner minimum speed, or on corner exit.",
      metrics: [["Braking", "Point & peak pressure"], ["Apex", "Min corner speed"], ["Exit", "Throttle pickup"]],
      items: [
        "Extract braking initiation point, release point, and peak brake magnitude",
        "Calculate apex minimum speed and apex distance relative to the reference lap",
        "Quantify coast time, throttle pickup delay, and exit speed gain",
        "Rank corners by total seconds lost to prioritize driver coaching focus"
      ],
      specs: [
        ["Target Module", "src/analysis/corner_analysis.py", "Planned Phase 9"],
        ["Inputs", "Corner windows + aligned iRacing laps", "Phases 6–8 outputs"],
        ["Outputs", "Structured per-corner metric table", "Feeds reporting & dashboard"]
      ]
    },
    {
      n: 10,
      title: "Driver Consistency & Statistics",
      shortDesc: "Planned: SQL-backed variance and repeatability metrics across iRacing stints and sessions.",
      statusLabel: "Planned",
      state: "planned",
      summary: "Aggregates corner and lap metrics across multi-lap iRacing stints stored in SQL to distinguish repeatable pace from one-off mistakes and quantify tire/fuel evolution.",
      metrics: [["SQL", "Stint queries"], ["Variance", "Lap & corner spread"], ["Trends", "Stint degradation"]],
      items: [
        "Query clean laps across sessions using SQL for fast statistical aggregation",
        "Measure standard deviation and interquartile range of lap times and corner speeds",
        "Track braking-point and throttle-pickup scatter to expose consistency bottlenecks",
        "Estimate theoretical best lap from best repeatable sector performances"
      ],
      specs: [
        ["Target Module", "src/analysis/consistency.py", "Planned Phase 10"],
        ["Storage", "SQL database from Phase 3", "Multi-session historical queries"],
        ["Outputs", "Stint summaries & repeatability scores", "Highlights highest-leverage gains"]
      ]
    },
    {
      n: 11,
      title: "Vehicle Dynamics Modeling",
      shortDesc: "Planned: understeer/oversteer balance, friction-circle usage, and load-transfer diagnostics for iRacing cars.",
      statusLabel: "Planned",
      state: "planned",
      summary: "Extends driver analysis into engineering balance diagnostics by adding optional iRacing chassis/IMU/wheel channels to evaluate grip utilization and handling balance.",
      metrics: [["G-G Plot", "Friction circle"], ["Balance", "Understeer gradient"], ["Optional Ch", "Dynamic schema"]],
      items: [
        "Build lateral vs. longitudinal acceleration (G-G) friction-circle utilization plots",
        "Estimate neutral-steer vs. actual steering angle to quantify understeer/oversteer",
        "Analyze yaw behavior and combined braking-turning trail-brake efficiency",
        "Gracefully enable optional iRacing channels per car without breaking core analysis"
      ],
      specs: [
        ["Target Module", "src/analysis/vehicle_dynamics.py", "Planned Phase 11"],
        ["Optional Channels", "LatAccel, LongAccel, YawRate, wheel speeds", "Checked via Phase 2 schema"],
        ["Outputs", "Balance & grip-utilization diagnostics", "Supports setup decisions"]
      ]
    },
    {
      n: 12,
      title: "Setup Comparison Experiments",
      shortDesc: "Planned: SQL-backed iRacing setup A/B diffs mapped directly to sector time and balance changes.",
      statusLabel: "Planned",
      state: "planned",
      summary: "Links car setup snapshots directly to measured on-track iRacing results so setup changes are evaluated with controlled, evidence-based comparisons rather than guesswork.",
      metrics: [["A/B Diff", "Setup deltas"], ["SQL", "Experiment log"], ["Correlation", "Pace & balance"]],
      items: [
        "Parse and version setup parameters alongside session metadata in SQL",
        "Generate structured parameter diffs between baseline and candidate iRacing setups",
        "Compare stint pace, corner balance, and consistency across controlled runs",
        "Flag confounding variables (track temp, fuel load, tire age, wind)"
      ],
      specs: [
        ["Target Module", "src/analysis/setup_comparison.py", "Planned Phase 12"],
        ["Storage", "SQL experiment & setup tables", "Cross-session A/B tracking"],
        ["Outputs", "Setup-vs-performance comparison reports", "Feeds automated recommendations"]
      ]
    },
    {
      n: 13,
      title: "Interactive Dash / Plotly App",
      shortDesc: "Planned: unified interactive iRacing telemetry web workspace built with Dash and Plotly.",
      statusLabel: "Planned",
      state: "planned",
      summary: "Brings acquisition, lap selection, synchronized trace zooming, Delta-T overlays, track maps, and corner tables together inside a single interactive Dash/Plotly application.",
      metrics: [["Dash", "Web app shell"], ["Plotly", "Interactive traces"], ["Linked", "Zoom & hover sync"]],
      items: [
        "Session and lap selector backed directly by SQL queries",
        "Synchronized zoom/hover across speed, throttle, brake, steering, and Delta-T plots",
        "Interactive circuit map linked to cursor distance along the lap",
        "Integrated corner breakdown table and setup comparison view"
      ],
      specs: [
        ["Target Module", "src/application/", "Planned Phase 13"],
        ["Stack", "Python · Dash · Plotly · SQL", "Connects Phases 3–12 modules"],
        ["Goal", "Fast, single-workspace engineering review", "Zero manual CSV wrangling"]
      ]
    },
    {
      n: 14,
      title: "Automated Engineering Reports",
      shortDesc: "Planned: prioritized iRacing driver coaching and setup debrief reports generated from telemetry.",
      statusLabel: "Planned",
      state: "planned",
      summary: "Synthesizes time-delta, corner, consistency, dynamics, and setup findings into concise, ranked engineering debrief reports explaining where time is lost and why.",
      metrics: [["Ranked", "Top loss corners"], ["Evidence", "Backed by metrics"], ["Export", "Shareable summary"]],
      items: [
        "Rank corners and phases by quantified time loss and repeatability",
        "Pair every observation with supporting measurements (speed, brake point, delta)",
        "Separate driver-technique opportunities from car-balance/setup trends",
        "Generate clean exportable summaries saved under outputs/"
      ],
      specs: [
        ["Target Module", "src/reporting/", "Planned Phase 14"],
        ["Inputs", "Corner, consistency, dynamics & setup outputs", "Phases 9–12"],
        ["Outputs", "Prioritized engineering debrief report", "Traceable to source samples"]
      ]
    },
    {
      n: 15,
      title: "System Validation & Release",
      shortDesc: "Planned: multi-dataset iRacing regression testing, validation audit, and v1.0 documentation.",
      statusLabel: "Planned",
      state: "planned",
      summary: "Verifies the complete end-to-end iRacing pipeline across multiple cars and circuits with automated regression tests, performance benchmarks, and polished technical documentation.",
      metrics: [["Multi-Car", "iRacing test suite"], ["End-to-End", "Pipeline CI checks"], ["v1.0", "Release docs"]],
      items: [
        "Run full acquisition-to-report tests across multiple iRacing cars and tracks",
        "Verify edge cases: missing optional channels, short sessions, and corrupted gaps",
        "Benchmark parser, SQL query, and dashboard responsiveness on large sessions",
        "Finalize architecture docs, TDD alignment, and portfolio release notes"
      ],
      specs: [
        ["Target Scope", "tests/ · docs/ · README.md", "Planned Phase 15"],
        ["Milestone", "v1.0 Release", "Verified iRacing-only platform"],
        ["Deliverable", "Validated end-to-end engineering portfolio piece", "Reproducible setup"]
      ]
    }
  ];

  // Home page flagship roadmap dots
  const stripEl = document.getElementById("phase-strip");
  const pTitle = document.getElementById("phase-title");
  const pDesc = document.getElementById("phase-desc");
  const pOpenBtn = document.getElementById("phase-open-btn");

  if (stripEl) {
    phases.forEach((p, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "phase-dot" + (p.state === "done" ? " is-done" : p.state === "active" ? " is-active" : "") + (idx === 2 ? " is-selected" : "");
      btn.textContent = String(p.n).padStart(2, "0");
      btn.setAttribute("aria-label", `Phase ${p.n}: ${p.title}`);
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", idx === 2 ? "true" : "false");

      btn.addEventListener("click", () => {
        stripEl.querySelectorAll(".phase-dot").forEach((c) => {
          c.classList.remove("is-selected");
          c.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-selected");
        btn.setAttribute("aria-selected", "true");
        if (pTitle) pTitle.textContent = `Phase ${String(p.n).padStart(2, "0")} — ${p.title}`;
        if (pDesc) pDesc.textContent = p.shortDesc;
        if (pOpenBtn) {
          pOpenBtn.textContent = `Open Phase ${String(p.n).padStart(2, "0")} page →`;
          pOpenBtn.dataset.phase = String(p.n);
        }
      });
      stripEl.appendChild(btn);
    });
  }

  // Telemetry Platform dedicated phase sub-pages
  const telNavBar = document.getElementById("tel-phase-nav-pills");
  const telOverviewPane = document.getElementById("tel-overview-pane");
  const telPhasePane = document.getElementById("tel-phase-pane");
  const telOverviewBtn = document.getElementById("tel-nav-overview-btn");
  const telRoadmapTbody = document.getElementById("tel-roadmap-tbody");

  function statusBadgeHtml(p) {
    if (p.state === "done") return `<span class="badge">${p.statusLabel}</span>`;
    if (p.state === "active") return `<span class="badge is-amber">${p.statusLabel}</span>`;
    return `<span class="mono" style="font-size:12px; color:var(--muted);">${p.statusLabel}</span>`;
  }

  function renderTelemetryPhase(phaseNum) {
    const p = phases.find((item) => item.n === phaseNum);
    if (!p || !telPhasePane) return;

    const prev = phaseNum > 1 ? phaseNum - 1 : null;
    const next = phaseNum < phases.length ? phaseNum + 1 : null;
    const pad = (n) => String(n).padStart(2, "0");

    const listCls = p.state === "done" ? "phase-list is-done" : p.state === "active" ? "phase-list is-active" : "phase-list";

    telPhasePane.innerHTML = `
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
            <span class="kicker" style="margin:0;">iRacing Telemetry Platform &middot; Phase ${pad(p.n)} of 15</span>
            ${statusBadgeHtml(p)}
          </div>
          <h3>Phase ${pad(p.n)} &mdash; ${p.title}</h3>
          <p>${p.summary}</p>
        </div>

        <div class="phase-metrics-grid">
          ${p.metrics.map(([v, k]) => `<div class="phase-metric-box"><div class="v">${v}</div><div class="k">${k}</div></div>`).join("")}
        </div>

        <div>
          <div class="phase-section-label">${p.state === "done" ? "Completed Work" : p.state === "active" ? "Active & Next Work" : "Planned Deliverables"}</div>
          <ul class="${listCls}">
            ${p.items.map((it) => `<li><span>${it}</span></li>`).join("")}
          </ul>
        </div>

        <div>
          <div class="phase-section-label">Phase Specifications</div>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>Attribute</th><th>Value</th><th>Notes</th></tr></thead>
              <tbody>
                ${p.specs.map(([a, b, c]) => `<tr><td>${a}</td><td><code>${b}</code></td><td>${c}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="phase-footer-nav">
          <div>
            ${prev ? `<button class="btn btn-glass btn-sm" type="button" data-tel-phase="${prev}">&larr; Phase ${pad(prev)}: ${phases[prev - 1].title}</button>` : `<button class="btn btn-glass btn-sm" type="button" data-tel-phase="overview">&larr; Back to Overview</button>`}
          </div>
          <div>
            ${next ? `<button class="btn btn-primary btn-sm" type="button" data-tel-phase="${next}">Phase ${pad(next)}: ${phases[next - 1].title} &rarr;</button>` : `<button class="btn btn-primary btn-sm" type="button" data-tel-phase="overview">Back to Overview</button>`}
          </div>
        </div>
      </article>
    `;
  }

  function openTelemetryPhase(target) {
    if (!telOverviewPane || !telPhasePane) return;
    const isOverview = target === "overview" || target === null || target === undefined;

    if (telOverviewBtn) {
      telOverviewBtn.classList.toggle("is-selected", isOverview);
      telOverviewBtn.setAttribute("aria-selected", String(isOverview));
    }
    if (telNavBar) {
      telNavBar.querySelectorAll(".phase-dot").forEach((btn) => {
        const active = !isOverview && Number(btn.dataset.telPhase) === Number(target);
        btn.classList.toggle("is-selected", active);
        btn.setAttribute("aria-selected", String(active));
      });
    }

    if (isOverview) {
      telPhasePane.classList.remove("is-active");
      telOverviewPane.classList.add("is-active");
    } else {
      renderTelemetryPhase(Number(target));
      telOverviewPane.classList.remove("is-active");
      telPhasePane.classList.add("is-active");
    }

    if (window.history && window.history.replaceState) {
      if (views.length && document.getElementById("view-telemetry")?.classList.contains("is-active")) {
        window.history.replaceState(null, "", isOverview ? "#telemetry" : `#telemetry/phase-${target}`);
      } else if (!views.length) {
        window.history.replaceState(null, "", isOverview ? "#overview" : `#phase-${target}`);
      }
    }

    const navWrap = document.getElementById("tel-phase-nav");
    if (navWrap && !isOverview) {
      navWrap.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  if (telNavBar) {
    phases.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "phase-dot" + (p.state === "done" ? " is-done" : p.state === "active" ? " is-active" : "");
      btn.dataset.telPhase = String(p.n);
      btn.textContent = String(p.n).padStart(2, "0");
      btn.setAttribute("aria-label", `Open Phase ${p.n}: ${p.title}`);
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", "false");
      telNavBar.appendChild(btn);
    });
  }

  if (telRoadmapTbody) {
    telRoadmapTbody.innerHTML = phases.map((p) => `
      <tr>
        <td class="mono" style="white-space:nowrap;">Phase ${String(p.n).padStart(2, "0")}</td>
        <td><strong>${p.title}</strong></td>
        <td>${statusBadgeHtml(p)}</td>
        <td style="text-align:right;"><button class="roadmap-row-btn" type="button" data-tel-phase="${p.n}">Open &rarr;</button></td>
      </tr>
    `).join("");
  }

  document.addEventListener("click", (e) => {
    const phaseBtn = e.target.closest("[data-tel-phase]");
    if (!phaseBtn) return;
    e.preventDefault();
    const t = phaseBtn.dataset.telPhase;
    openTelemetryPhase(t === "overview" ? "overview" : Number(t));
  });

  /* 5. Project Category Filters */
  const filterBtns = Array.from(document.querySelectorAll(".filter-pill"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      projectCards.forEach((card) => {
        const cats = (card.dataset.categories || "").split(" ");
        card.classList.toggle("is-hidden", !(filter === "all" || cats.includes(filter)));
      });
    });
  });

  /* 6. Slide-Over Case Study Drawer (No bottom callouts, iRacing-only) */
  const cases = {
    telemetry: {
      eyebrow: "Flagship Platform · v0.2.0 (Phase 3 Active)",
      title: "Motorsport Driver Telemetry & Performance Analysis Platform",
      summary: "Python + SQL + Dash/Plotly telemetry platform for iRacing built to pinpoint lap-time loss, evaluate driving technique, and compare vehicle setups across a 15-phase roadmap.",
      metrics: [
        ["287", "IBT channels"],
        ["13", "Extracted"],
        ["22,325", "Samples (60 Hz)"],
        ["20 / 20", "Pytest passing"]
      ],
      pipeline: ["IBT Discovery", "parse_ibt() & Units", "telemetry_cleaner.py", "SQL Storage", "Lap Delta & Dynamics", "Dash / Plotly UI"],
      overview: "Phases 1 (v0.1.0) and 2 (v0.2.0) are complete on GitHub (cayden-drost/motorsport-telemetry-platform), validating 290,225 measurements from a Toyota GR86 session at Lime Rock Park GP (2,336 m). Phase 3 cleaning (telemetry_cleaner.py) is actively detecting duplicate/backward timestamps, irregular intervals, and non-finite gaps.",
      tableTitle: "Reference Dataset Audit (Lime Rock Park GP · Toyota GR86)",
      tableCols: ["Metric", "Measured Value", "Notes"],
      tableRows: [
        ["Total measurements preserved", "290,225", "13 standardized channels × 22,325 samples at 60 Hz"],
        ["Duplicate / backward timestamps", "9 dupes · 1 backward", "Flagged automatically by analyze_timestamp_quality()"],
        ["Irregular intervals / gaps", "26 irregular · 16 gaps", "Detected via >10% interval tolerance and 1.5× gap threshold"],
        ["Automated test suite", "20 / 20 passed (1.59s)", "Channel validation, unit conversions, IBT parser, cleaner"]
      ],
      viewTarget: "telemetry",
      tddUrl: "assets/Motorsport_Telemetry_Platform_TDD.pdf",
      repoUrl: "https://github.com/cayden-drost/motorsport-telemetry-platform"
    },
    fpga: {
      eyebrow: "FPGA / Embedded · Hardware Verified",
      title: "FPGA Motorsport Sensor Acquisition & Diagnostic Test Bench",
      summary: "Dual-motor VHDL sensor bench on a Terasic DE2-115 (Cyclone IV E EP4CE115F29C7) featuring 2-stage metastability synchronizers, 1,120 edges/rev RPM math, nine-LED diagnostics, and a custom 115,200-baud UART + Python GUI.",
      metrics: [
        ["16", "VHDL RTL files"],
        ["3,867", "LEs (3% used)"],
        ["+6.680 ns", "Setup slack"],
        ["52 + 16", "Python & GUI tests"]
      ],
      pipeline: ["Dual Encoders (GPIO 0/2)", "2-FF Sync & Edge", "Period Counter (250ms TO)", "RPM ALU (1120 PPR)", "9-LED + 8×7-Seg", "UART 0xA55A + Python"],
      overview: "Built around motorsport_top.vhd on a 50 MHz clock (pin Y2). Implements a little-endian binary protocol (sync 0xA5 0x5A, 8 commands 0x10–0x17, XOR checksum) plus ASCII debug mode, driving a Tkinter + Matplotlib live dashboard with CSV recording.",
      tableTitle: "Verified Hardware, Timing & Software Results",
      tableCols: ["Artifact", "Result", "Details"],
      tableRows: [
        ["Quartus Prime 18.1 Fitter", "3,867 LEs (3%) · 1,646 regs", "73 / 529 pins used on EP4CE115F29C7; 0 memory/PLL needed"],
        ["TimeQuest Timing", "+6.680 ns setup slack", "Clean closure at 50 MHz across dual encoder clock domain"],
        ["Bench & Decoder Checks", "5/5 decoder · 11/11 Phase 6", "Integrated dual-motor bench verified Dec 6, 2026"],
        ["Python & GUI Suite", "52 unit + 16 GUI tests", "Framing, XOR validation, ACK/NACK timeout, and CSV logger"]
      ],
      viewTarget: "fpga",
      repoUrl: "https://github.com/cayden-drost/fpga-motorsport-sensor-bench"
    },
    adaptigate: {
      eyebrow: "Senior Design (ENGR 401 Group 16) · In Progress",
      title: "AdaptiGate Wireless Accessibility System",
      summary: "Semi-permanent relocatable entrance platform with pressure-mat presence detection, an adjustable card reader mast, and encrypted ESP-NOW wireless door activation preserving CUA access control.",
      metrics: [
        ["ESP32-C3", "Dual MCU link"],
        ["ESP-NOW", "2.4 GHz (50% sec.)"],
        ["CX-33PS", "Logic relay"],
        ["$2,350.77", "Est. prototype BOM"]
      ],
      pipeline: ["36\" ADA Ramp + Mat", "Adjustable Reader", "ESP32-C3 TX (ESP-NOW)", "ESP32-C3 RX", "Camden CX-33PS", "Existing Door Operator"],
      overview: "Cayden owns the wireless communication subsystem (ESP-NOW on dual ESP32-C3 boards) and door-side electrical integration via the Camden CX-33PS relay ($370). Authored formal Door Integration FMEA covering 8 failure modes (top RPN 320 for doorway occupation safety) and independent manual egress.",
      tableTitle: "FMEA Priority Risks & Target Acceptance Criteria",
      tableCols: ["ID / Target", "Score / Spec", "Engineering Mitigation"],
      tableRows: [
        ["DI-03 Doorway safety", "SEV 10 · RPN 320", "Keep operator safety independent of CX-33 pulse; >10 s hold, <0.5 s stop/reverse"],
        ["DI-01 / DI-02 Auth & Lock", "RPN 288 · <2 s unlock", "Require valid credential permissive before actuation; preserve Wiegand/RS-485 auth"],
        ["DI-04 Manual Egress", "SEV 10 · RPN 270", "Zero exit-release dependency; isolated activation pair on power/comms fault"],
        ["Ramp & Hardware", "≥36\" width · ≤1:12 slope", "6061-T6 deck ($420), supervised 4-wire pressure mat, 2× ESP32-C3 DevKits"]
      ]
    },
    robotics: {
      eyebrow: "Robotics & Controls · Completed",
      title: "Mecanum Mobile Robot & 5-DOF Manipulator with AI Control",
      summary: "Mecanum-wheel mobile robot and 5-DOF articulated arm featuring Fusion 360 custom linkages (A05–A15), Wi-Fi TCP socket control via ESP8266, STM32/Arduino C firmware, PID control, and ML path modeling.",
      metrics: [
        ["5-DOF", "Articulated arm"],
        ["ESP8266", "Wi-Fi AP 8080"],
        ["115,200", "UART baud / 10 Hz"],
        ["Fusion 360", "CAD (.f3d/.step)"]
      ],
      pipeline: ["Python TCP Client", "ESP8266 AP (192.168.4.1)", "Harvest-Link (A,j1,j2,j3)", "STM32 / Arduino C", "PID + Servos", "10 Hz Telemetry (S,V,I,Err)"],
      overview: "arm_control.py connects over TCP to the 'Mecanum_Robot' ESP8266 AP (192.168.4.1:8080) using the Harvest-Link protocol. STM_BOARD_CODE.ino parses non-blocking serial commands with overflow guarding, clamps joint angles (0–180°), drives servos, and streams 10 Hz battery/current/error telemetry while MATLAB/Python handle rigid-body kinematics and ML trajectory tuning.",
      tableTitle: "Hardware, Firmware & Modeling Stack",
      tableCols: ["Layer", "Implementation", "Capabilities"],
      tableRows: [
        ["Host & Wireless", "arm_control.py · ESP8266 TCP", "Non-blocking socket telemetry + Harvest-Link command framing"],
        ["Embedded Firmware", "STM_BOARD_CODE.ino (115.2k)", "Overflow-safe line parser, clampAngle(), 100 ms catch-up telemetry loop"],
        ["Mechanical CAD", "Fusion 360 (A05–A15 .f3d/.step)", "Custom gripper, wrist, arm links, and base plate geometries"],
        ["Controls & ML", "MATLAB & Python", "PID feedback loops, rigid-body transforms, supervised/unsupervised ML"]
      ],
      repoUrl: "https://github.com/cayden-drost/robotic-system-ai-control"
    },
    microcontroller: {
      eyebrow: "Embedded Coursework · Completed",
      title: "PIC Microcontroller Interfacing (MPLAB X & Curiosity Board)",
      summary: "Register-level embedded C and Assembly labs on Microchip PIC microcontrollers covering dual-channel ADC capture, HD44780 LCD drivers, active-low debounced state toggles, and threshold alerts.",
      metrics: [
        ["PIC MCU", "Curiosity Board"],
        ["C + ASM", "MPLAB X / MCC"],
        ["2-Ch ADC", "POT + LDR"],
        ["Jan–Apr", "2026"]
      ],
      pipeline: ["POT & LDR Sensors", "MCC ADC_ChannelSelect", "C / ASM Logic", "4-Bit LEDs & LCD", "RA2 Beeper Alert"],
      overview: "Across Drost_Lab_3.X, Drost_Lab_4_Real.X, and FinalProblem.X, implemented alternating ADC conversion for potentiometer and photoresistor (LDR) inputs, custom LCD initialization/addressing, hysteresis-based dark transitions (ldrSample < 500 triggering 3×100 ms beeps), and responsive smart_delay() polling.",
      tableTitle: "Verified Lab Implementations",
      tableCols: ["Project", "Key Features", "Peripherals Used"],
      tableRows: [
        ["Drost_Lab_4_Real.X", "Alternating POT/LDR ADC + HD44780 LCD + dark hysteresis", "ADC, RA2 Beeper, 4-bit LEDs, 2×16 LCD"],
        ["FinalProblem.X", "Debounced S1 toggle + interruptible smart_delay() alarm cycles", "Active-low S1, D4–D7 LEDs, Beeper"],
        ["Drost_Lab_3.X / ASM", "Low-level register timing, lookup tables, peripheral I/O", "PIC C & MPASM/XC8 Assembly"]
      ],
      repoUrl: "https://github.com/cayden-drost/pic-microcontroller-interfacing"
    },
    rf_comms: {
      eyebrow: "Communications Systems (EE 413) · Completed",
      title: "AM vs. FM Modulation Performance Analysis (MATLAB / Simulink)",
      summary: "End-to-end MATLAB/Simulink R2025b simulation benchmarking Amplitude Modulation (AM) and Frequency Modulation (FM) across 10 quantitative RF/noise metrics and 30 dB SNR waveforms.",
      metrics: [
        ["R2025b", "MATLAB / Simulink"],
        ["10", "Metrics plotted"],
        ["2,000", "Bits / SNR point"],
        ["30 dB", "Waveform / FFT"]
      ],
      pipeline: ["Baseband & Binary Msg", "AM / FM Simulink Models", "AWGN Channel Sweep", "CSV Metric Tables", "plot_comparison_metrics.m", "10 High-Res Figures"],
      overview: "Evaluated BER (with 95% binomial confidence intervals and upper bounds), bit-error counts, output SNDR, message MSE, 99% occupied bandwidth (OBW) for both analog and binary messages, bandwidth efficiency, normalized transmit-envelope power, and PAPR.",
      tableTitle: "Simulated Comparison Metrics",
      tableCols: ["Category", "Measured Metrics", "Engineering Focus"],
      tableRows: [
        ["Error & Noise Fidelity", "BER (2,000 bits/SNR), Output SNDR, Output Noise SNR, MSE", "Noise immunity vs. SNR threshold behavior"],
        ["Spectral Efficiency", "Analog 99% OBW, Binary 99% OBW, Bandwidth Efficiency", "Carson's rule bandwidth tradeoff vs. AM"],
        ["RF Power Envelope", "Normalized Transmit Power, Peak-to-Average Power Ratio (PAPR)", "Constant-envelope FM amplifier efficiency"]
      ],
      repoUrl: "https://github.com/cayden-drost/ee413-am-fm-modulation-analysis"
    },
    arduino_tft: {
      eyebrow: "Embedded UI · In Development",
      title: "Arduino Touchscreen Interface (ILI9341 + XPT2046)",
      summary: "Standalone modular touchscreen UI built for Arduino Nano driving an ILI9341 TFT display and XPT2046 resistive touch controller over a shared SPI bus with 7 menu sections and persistent EEPROM state.",
      metrics: [
        ["Arduino Nano", "Target MCU"],
        ["ILI9341", "SPI TFT display"],
        ["XPT2046", "Touch controller"],
        ["EEPROM", "PROGMEM + state"]
      ],
      pipeline: ["XPT2046 Touch Input", "Navigation State Machine", "PROGMEM Assets", "EEPROM Persistence", "ILI9341 SPI Render"],
      overview: "Built to deliver reliable menu navigation and persistent configuration state within strict Arduino Nano SRAM/flash constraints using PROGMEM lookup storage and EEPROM writes.",
      tableTitle: "Embedded Architecture & Status",
      tableCols: ["Subsystem", "Implementation", "Status"],
      tableRows: [
        ["Display & Touch Bus", "ILI9341 TFT + XPT2046 over hardware SPI", "Modular screen & touch routines compiled"],
        ["Memory & State", "PROGMEM static assets + EEPROM state retention", "Compiled cleanly on Arduino toolchain"],
        ["Next Verification Step", "Physical display wiring & touch calibration check", "Record measured SRAM/flash footprint"]
      ]
    },
    oil_pressure: {
      eyebrow: "ENGR 494 Directed Study · Spring 2027",
      title: "Fundamental Electronic Circuits for Motorsport Oil-Pressure Monitoring",
      summary: "Faculty-supervised ENGR 494/321 directed study with Dr. Charles C. Nguyen analyzing four discrete semiconductor and op-amp circuits in LTspice for a simulated oil-pressure warning indicator.",
      metrics: [
        ["ENGR 494", "Spring 2027 Study"],
        ["4 Circuits", "Diode/BJT/FET/OpAmp"],
        ["LTspice", "vs. Hand Calcs"],
        ["15 Weeks", "ABET Evidence Index"]
      ],
      pipeline: ["Simulated Pressure V_in", "Diode Limiter", "Non-Inverting Op-Amp", "BJT / MOSFET Switch", "Dashboard Warning LED"],
      overview: "Applies core ENGR 321 device physics — PN junctions, BJT DC biasing, MOSFET switching, and ideal op-amp gain — to a motorsport oil-pressure monitoring indicator, comparing hand analysis directly with LTspice simulations.",
      tableTitle: "Four Proposed Circuits & Deliverables",
      tableCols: ["Circuit", "ENGR 321 Principle", "Motorsport Application"],
      tableRows: [
        ["Diode Limiter", "Forward/reverse bias & clamping", "Input protection on simulated sensor line"],
        ["BJT Switch", "DC biasing & saturation/cutoff", "Driving low-oil-pressure LED warning indicator"],
        ["N-MOSFET Switch", "FET operating regions & RDS(on)", "Switching a resistive / dashboard indicator load"],
        ["Non-Inverting Op-Amp", "Ideal op-amp negative feedback", "Amplifying low-voltage sensor signal before thresholding"]
      ]
    }
  };

  const drawer = document.getElementById("case-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const drawerBody = document.getElementById("drawer-body");
  const drawerEyebrow = document.getElementById("drawer-eyebrow");
  const drawerClose = document.getElementById("drawer-close");
  let lastTrigger = null;

  function openCase(id, triggerEl) {
    const c = cases[id];
    if (!c || !drawer) return;
    lastTrigger = triggerEl || document.activeElement;
    drawerEyebrow.textContent = c.eyebrow;

    const fullBtn = c.viewTarget
      ? `<button class="btn btn-primary btn-sm" type="button" data-drawer-view="${c.viewTarget}" style="width:fit-content;">Open full project view &rarr;</button>`
      : "";
    const tddBtn = c.tddUrl
      ? `<a class="btn btn-glass btn-sm" href="${c.tddUrl}" target="_blank" rel="noopener" style="width:fit-content;">Technical Design Doc (TDD) &nearr;</a>`
      : "";
    const repoBtn = c.repoUrl
      ? `<a class="btn btn-glass btn-sm" href="${c.repoUrl}" target="_blank" rel="noopener" style="width:fit-content;">GitHub Repo &nearr;</a>`
      : "";
    const actionRow = (fullBtn || tddBtn || repoBtn)
      ? `<div style="margin-top:16px; display:flex; gap:10px; flex-wrap:wrap;">${fullBtn}${repoBtn}${tddBtn}</div>`
      : "";

    drawerBody.innerHTML = `
      <div>
        <h2 id="drawer-title" style="font-size:26px;">${c.title}</h2>
        <p style="margin-top:10px; color:var(--ink-2);">${c.summary}</p>
        ${actionRow}
      </div>
      <div class="drawer-metrics">
        ${c.metrics.map(([v, k]) => `<div class="drawer-metric"><div class="v">${v}</div><div class="k">${k}</div></div>`).join("")}
      </div>
      <div>
        <h3 style="font-size:17px; margin-bottom:10px;">System Architecture</h3>
        <div class="pipeline">
          ${c.pipeline.map((n, i) => `<span class="pipe-node">${n}</span>${i < c.pipeline.length - 1 ? '<span class="pipe-arrow">&rarr;</span>' : ""}`).join("")}
        </div>
        <p style="margin-top:12px; color:var(--muted); font-size:15px;">${c.overview}</p>
      </div>
      <div>
        <h3 style="font-size:17px; margin-bottom:10px;">${c.tableTitle}</h3>
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr>${c.tableCols.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
            <tbody>${c.tableRows.map((r) => `<tr>${r.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody>
          </table>
        </div>
      </div>
    `;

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
    if (!drawer) return;
    drawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
  }

  document.querySelectorAll("[data-open-case]").forEach((btn) => {
    btn.addEventListener("click", () => openCase(btn.dataset.openCase, btn));
  });
  if (drawerClose) drawerClose.addEventListener("click", closeCase);
  if (backdrop) backdrop.addEventListener("click", closeCase);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer && drawer.classList.contains("is-open")) closeCase();
  });

  /* 7. Copy Email & Contact Form */
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.copyEmail;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email}`);
      } catch {
        showToast(email);
      }
    });
  });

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
        formStatus.textContent = "Please fill in your name, a valid email, and a message.";
        return;
      }
      const subject = encodeURIComponent(form.topic.value.trim() || `Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
      formStatus.style.color = "#34d399";
      formStatus.textContent = "Opening your mail client to send to caydendrost@gmail.com...";
      showToast("Prepared email to caydendrost@gmail.com");
      window.location.href = `mailto:caydendrost@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  /* 8. URL Hash Deep-Linking on Load (e.g. #fpga, #telemetry, #telemetry/phase-3) */
  function applyHashRoute() {
    const h = (window.location.hash || "").toLowerCase();
    if (!h || h === "#top" || h === "#home") return;
    if (views.length) {
      if (h === "#fpga") {
        switchView("fpga");
      } else if (h === "#telemetry") {
        switchView("telemetry", null, "overview");
      } else if (h.startsWith("#telemetry/phase-")) {
        const n = parseInt(h.replace("#telemetry/phase-", ""), 10);
        if (n >= 1 && n <= phases.length) switchView("telemetry", null, n);
      }
    } else if (h.startsWith("#phase-")) {
      const n = parseInt(h.replace("#phase-", ""), 10);
      if (n >= 1 && n <= phases.length) openTelemetryPhase(n);
    }
  }
  applyHashRoute();
  window.addEventListener("hashchange", applyHashRoute);
})();
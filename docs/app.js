/* ==========================================================================
   LEARN — Interactive First-Principles Web Application
   Pure Vanilla JS + localStorage Persistence + Export/Import Sync
   ========================================================================== */

(function () {
  const STORAGE_KEY = "learn_fp_state_v1";
  const DATA = window.LEARN_DATA;

  const defaultState = {
    theme: "light",
    view: "curriculum",
    activeModuleId: null,
    activeDomain: "maakindustrie",
    activeLab: "s1",
    completedModules: [],
    conjectures: {},
    revealedModules: [],
    revealedStam: [],
    stamConjectures: {},
    mastery: { S1: 0, S2: 0, S3: 0, S4: 0, S5: 0, S6: 0, S7: 0, S8: 0 },
    errors: [
      {
        id: "err-seed-1",
        date: "Voorbeeld",
        source: "Module 2 / S2",
        stam: "S2",
        assumption: "S355 buigt minder door dan S235 omdat het sterker staal is.",
        reality: "Beide hebben dezelfde E-modulus (~210 GPa). Alleen de vloeigrens is hoger.",
        model: "Doorbuiging los je op via profielhoogte (I groeit met h³) of kortere overspanning (L³), niet via staalkwaliteit."
      }
    ],
    books: DATA.starterBooks
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        mastery: { ...defaultState.mastery, ...(parsed.mastery || {}) }
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateGlobalBadges();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const label = state.theme === "dark" ? "Licht" : "Donker";
    const deskBtn = document.getElementById("theme-toggle-btn");
    const mobBtn = document.getElementById("mobile-theme-btn");
    if (deskBtn) deskBtn.textContent = label;
    if (mobBtn) mobBtn.textContent = label;
  }

  function updateGlobalBadges() {
    const totalMods = DATA.curriculum.length;
    const doneMods = state.completedModules.length;
    const pct = Math.round((doneMods / totalMods) * 100);
    const stamScore = Object.values(state.mastery).reduce((a, b) => a + b, 0);

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText("badge-curriculum", `${doneMods}/${totalMods}`);
    setText("mobile-progress-pill", `${doneMods}/${totalMods}`);
    setText("badge-stam", `${stamScore}/32`);
    setText("badge-errors", `${state.errors.length}`);
    setText("badge-books", `${state.books.length}`);
    setText("badge-glossary", `${(DATA.glossary || []).length}`);
    setText("sidebar-progress-text", `${pct}%`);

    const bar = document.getElementById("sidebar-progress-bar");
    if (bar) bar.style.width = `${pct}%`;

    document.querySelectorAll("[data-view]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.view);
    });
  }

  function setView(view, opts = {}) {
    state.view = view;
    if (opts.moduleId !== undefined) state.activeModuleId = opts.moduleId;
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ========================================================================
     RENDER ROUTER
     ======================================================================== */
  function render() {
    applyTheme();
    updateGlobalBadges();
    const container = document.getElementById("app-view");

    switch (state.view) {
      case "curriculum":
        container.innerHTML = state.activeModuleId
          ? renderModuleDetail(state.activeModuleId)
          : renderCurriculumList();
        bindCurriculumEvents();
        break;
      case "stam":
        container.innerHTML = renderStamView();
        bindStamEvents();
        break;
      case "labs":
        container.innerHTML = renderLabsView();
        bindLabsEvents();
        break;
      case "glossary":
        container.innerHTML = renderGlossaryView();
        bindGlossaryEvents();
        break;
      case "domains":
        container.innerHTML = renderDomainsView();
        bindDomainsEvents();
        break;
      case "errors":
        container.innerHTML = renderErrorsView();
        bindErrorsEvents();
        break;
      case "books":
        container.innerHTML = renderBooksView();
        bindBooksEvents();
        break;
      case "sync":
        container.innerHTML = renderSyncView();
        bindSyncEvents();
        break;
    }
  }

  /* ========================================================================
     1. CURRICULUM (M0-M13)
     ======================================================================== */
  function renderCurriculumList() {
    const phases = [...new Set(DATA.curriculum.map((m) => m.phase))];
    const nextOpen = DATA.curriculum.find((m) => !state.completedModules.includes(m.id));

    let html = `
      <header class="page-header">
        <div class="page-kicker">Gate-based Mastery Course</div>
        <h1 class="page-title">First-Principles Curriculum</h1>
        <p class="page-lead">
          Een module is pas afgerond als je zonder spieken eerst je eigen hypothese (<em>conjecture</em>) formuleert,
          de fysieke/economische kritiek doorstaat en elke ontkrachte aanname logt.
        </p>
      </header>
    `;

    if (nextOpen) {
      html += `
        <div class="surface" style="margin-bottom: 1.75rem; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:1rem;">
          <div>
            <div class="page-kicker" style="margin-bottom:0.2rem;">Volgende stap</div>
            <h2 style="font-size:1.15rem;">${nextOpen.id} — ${escapeHtml(nextOpen.title)}</h2>
            <p style="margin:0.25rem 0 0; font-size:0.9rem;">${escapeHtml(nextOpen.summary)}</p>
          </div>
          <button class="btn btn-primary" data-open-module="${nextOpen.id}" type="button">Start ${nextOpen.id}</button>
        </div>
      `;
    }

    for (const phase of phases) {
      const mods = DATA.curriculum.filter((m) => m.phase === phase);
      html += `<h2 class="phase-heading">${escapeHtml(phase)}</h2><div class="module-list">`;
      for (const m of mods) {
        const isDone = state.completedModules.includes(m.id);
        const hasDraft = Boolean((state.conjectures[m.id] || "").trim());
        const pillClass = isDone ? "done" : hasDraft ? "active" : "open";
        const pillText = isDone ? "Gate gehaald" : hasDraft ? "Bezig" : "Open";

        html += `
          <button class="module-row ${isDone ? "is-done" : ""}" data-open-module="${m.id}" type="button">
            <div class="module-code">${m.id}</div>
            <div>
              <div class="module-row-title">${escapeHtml(m.title)}</div>
              <div class="module-row-meta">${escapeHtml(m.summary)}</div>
              <div class="tag-row" style="margin-top:0.45rem;">
                ${m.stam.map((s) => `<span class="stam-chip">${s}</span>`).join("")}
              </div>
            </div>
            <span class="status-pill ${pillClass}">${pillText}</span>
          </button>
        `;
      }
      html += `</div>`;
    }

    return html;
  }

  function renderModuleDetail(moduleId) {
    const m = DATA.curriculum.find((x) => x.id === moduleId);
    if (!m) return renderCurriculumList();

    const isDone = state.completedModules.includes(m.id);
    const isRevealed = state.revealedModules.includes(m.id);
    const conjecture = state.conjectures[m.id] || "";
    const idx = DATA.curriculum.findIndex((x) => x.id === moduleId);
    const nextMod = DATA.curriculum[idx + 1];
    const relTerms = (DATA.glossary || []).filter((g) => m.stam.includes(g.stam));

    return `
      <div class="back-bar">
        <button class="btn btn-sm" id="back-to-curriculum" type="button">← Terug naar cursus</button>
        <div class="tag-row">
          ${m.stam.map((s) => `<span class="stam-chip">${s}</span>`).join("")}
          <span class="status-pill ${isDone ? "done" : "active"}">${isDone ? "Gate gehaald" : "In behandeling"}</span>
        </div>
      </div>

      <header class="page-header">
        <div class="page-kicker">${escapeHtml(m.phase)} · ${m.id}</div>
        <h1 class="page-title">${escapeHtml(m.title)}</h1>
        <p class="page-lead">${escapeHtml(m.summary)}</p>
      </header>

      ${relTerms.length ? `
        <details class="surface" style="margin-bottom:1rem;">
          <summary style="cursor:pointer; font-family:var(--font-display); font-weight:600; font-size:0.98rem;">
            Begrippen voor deze module vanaf nul (${relTerms.length} termen — klik als een woord nieuw is)
          </summary>
          <div style="margin-top:0.9rem; display:flex; flex-direction:column; gap:0.85rem;">
            ${relTerms.map((g) => `
              <div style="padding-top:0.75rem; border-top:1px solid var(--border-hairline);">
                <div class="tag-row" style="margin-bottom:0.25rem;">
                  <strong>${escapeHtml(g.term)}</strong>
                  <span class="stam-chip">${escapeHtml(g.stam)}</span>
                </div>
                <p style="margin:0 0 0.25rem; font-size:0.9rem; color:var(--ink-primary);">${escapeHtml(g.plain)}</p>
                <p style="margin:0; font-size:0.85rem; color:var(--ink-muted);"><em>Voorbeeld:</em> ${escapeHtml(g.example)}</p>
              </div>
            `).join("")}
          </div>
        </details>
      ` : ""}

      <section class="surface">
        <h2 style="font-size:1.05rem; margin-bottom:0.65rem;">Stap 1 — Jouw Hypothese (Conjecture)</h2>
        <div class="callout" style="white-space: pre-line;">${escapeHtml(m.conjecturePrompt)}</div>

        <div class="conjecture-box">
          <label class="field-label" for="module-conjecture-input">
            Schrijf eerst je eigen redenering en het causale mechanisme op (verplicht voordat je de kritiek opent):
          </label>
          <textarea id="module-conjecture-input" class="textarea" placeholder="Typ hier jouw hypothese en het WAAROM...">${escapeHtml(conjecture)}</textarea>
          <div class="action-row">
            <button id="reveal-critique-btn" class="btn btn-primary" type="button">
              ${isRevealed ? "Kritiek zichtbaar" : "Toets mijn hypothese tegen First Principles"}
            </button>
            <button id="honest-idk-btn" class="btn" type="button">Ik weet het niet (eerlijk) → open kritiek</button>
          </div>
        </div>

        ${isRevealed ? `
          <div class="critique-panel">
            <h3>Stap 2 — First-Principles Kern</h3>
            <p style="white-space: pre-line;">${escapeHtml(m.corePhysics)}</p>

            <h3 style="margin-top:1.1rem;">Stap 3 — Kritiek &amp; Praktijkconsequentie (Criticism)</h3>
            <p style="white-space: pre-line; color: var(--ink-primary);">${escapeHtml(m.critique)}</p>

            <h3 style="margin-top:1.1rem;">Praktijkopdracht</h3>
            <p>${escapeHtml(m.practiceCase)}</p>

            <div class="callout callout-pass" style="margin-top:1rem;">
              <strong>Gate-eis:</strong> ${escapeHtml(m.gate)}
            </div>

            <div class="action-row">
              <button id="toggle-module-done-btn" class="btn ${isDone ? "" : "btn-pass"}" type="button">
                ${isDone ? "Markeer als nog open" : "Gate gehaald — rond module af"}
              </button>
              <button id="log-module-error-btn" class="btn" type="button">+ Log denkfout in Error Log</button>
              ${nextMod ? `<button class="btn btn-primary" data-open-module="${nextMod.id}" type="button">Volgende: ${nextMod.id} →</button>` : ""}
            </div>
          </div>
        ` : ""}
      </section>
    `;
  }

  function bindCurriculumEvents() {
    document.querySelectorAll("[data-open-module]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setView("curriculum", { moduleId: btn.dataset.openModule });
      });
    });

    const backBtn = document.getElementById("back-to-curriculum");
    if (backBtn) {
      backBtn.addEventListener("click", () => setView("curriculum", { moduleId: null }));
    }

    const input = document.getElementById("module-conjecture-input");
    if (input) {
      input.addEventListener("input", () => {
        state.conjectures[state.activeModuleId] = input.value;
        saveState();
      });
    }

    const revealBtn = document.getElementById("reveal-critique-btn");
    if (revealBtn) {
      revealBtn.addEventListener("click", () => {
        const val = (state.conjectures[state.activeModuleId] || "").trim();
        if (val.length < 15) {
          showToast("Formuleer eerst een echte hypothese (min. 15 tekens) of kies 'Ik weet het niet'.");
          return;
        }
        if (!state.revealedModules.includes(state.activeModuleId)) {
          state.revealedModules.push(state.activeModuleId);
          saveState();
          render();
        }
      });
    }

    const idkBtn = document.getElementById("honest-idk-btn");
    if (idkBtn) {
      idkBtn.addEventListener("click", () => {
        if (!state.conjectures[state.activeModuleId]) {
          state.conjectures[state.activeModuleId] = "Weet ik nog niet — eerste kennismaking.";
        }
        if (!state.revealedModules.includes(state.activeModuleId)) {
          state.revealedModules.push(state.activeModuleId);
          saveState();
          render();
        }
      });
    }

    const doneBtn = document.getElementById("toggle-module-done-btn");
    if (doneBtn) {
      doneBtn.addEventListener("click", () => {
        const id = state.activeModuleId;
        if (state.completedModules.includes(id)) {
          state.completedModules = state.completedModules.filter((x) => x !== id);
          showToast(`${id} weer op open gezet.`);
        } else {
          state.completedModules.push(id);
          showToast(`${id} afgerond! Vergeet niet je Stam-niveau (S1–S8) bij te werken.`);
        }
        saveState();
        render();
      });
    }

    const errBtn = document.getElementById("log-module-error-btn");
    if (errBtn) {
      errBtn.addEventListener("click", () => {
        const m = DATA.curriculum.find((x) => x.id === state.activeModuleId);
        state._prefillError = {
          source: `${m.id} — ${m.title}`,
          stam: m.stam[0] || "S1",
          assumption: (state.conjectures[m.id] || "").slice(0, 220)
        };
        setView("errors");
      });
    }
  }

  /* ========================================================================
     2. UNIVERSELE STAM (S1-S8)
     ======================================================================== */
  function renderStamView() {
    const cards = DATA.stam.map((s) => {
      const lvl = state.mastery[s.id] || 0;
      const revealed = state.revealedStam.includes(s.id);
      const draft = state.stamConjectures[s.id] || "";

      return `
        <article class="stam-card">
          <div class="stam-card-head">
            <span class="stam-id">${s.id}</span>
            <div class="mastery-stepper" aria-label="Mastery niveau ${s.id}">
              ${[1, 2, 3, 4].map((n) => `
                <button class="mastery-dot ${lvl >= n ? `filled lvl-${lvl}` : ""}"
                  data-stam-lvl="${s.id}:${n}" type="button" title="Niveau ${n}">${n}</button>
              `).join("")}
            </div>
          </div>
          <h2 style="font-size:1.08rem;">${escapeHtml(s.title)}</h2>
          <div class="formula-box" style="margin:0; font-size:0.8rem;">${escapeHtml(s.formulas)}</div>
          <p style="font-size:0.84rem; margin:0;"><strong>Domeinen:</strong> ${escapeHtml(s.domains)}</p>

          <div class="callout" style="margin:0.25rem 0; font-size:0.86rem;">
            <strong>Toetsvraag:</strong> ${escapeHtml(s.question)}
          </div>

          <textarea class="textarea" style="min-height:74px; font-size:0.86rem;"
            data-stam-input="${s.id}" placeholder="Jouw uitleg uit het hoofd...">${escapeHtml(draft)}</textarea>

          <button class="btn btn-sm ${revealed ? "" : "btn-primary"}" data-stam-reveal="${s.id}" type="button">
            ${revealed ? "Verberg antwoord" : "Toets mijn uitleg"}
          </button>

          ${revealed ? `
            <div style="font-size:0.86rem; padding:0.75rem; border-radius:6px; background:var(--bg-subtle); color:var(--ink-primary);">
              <strong>First-Principles Mechanisme:</strong><br/>${escapeHtml(s.critique)}
            </div>
          ` : ""}
        </article>
      `;
    }).join("");

    return `
      <header class="page-header">
        <div class="page-kicker">Onwrikbare Fundamenten</div>
        <h1 class="page-title">De Universele Stam (S1–S8)</h1>
        <p class="page-lead">
          Niveau 1 = Herkend · 2 = Uit het hoofd uitgelegd · 3 = Toegepast in simulatie · 4 = Praktijkgetoetst.
          Klik op een cijfer (1–4) om je huidige niveau eerlijk bij te werken.
        </p>
      </header>
      <div class="stam-grid">${cards}</div>
    `;
  }

  function bindStamEvents() {
    document.querySelectorAll("[data-stam-lvl]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [id, nStr] = btn.dataset.stamLvl.split(":");
        const n = Number(nStr);
        state.mastery[id] = state.mastery[id] === n ? n - 1 : n;
        saveState();
        render();
        showToast(`${id} mastery gezet op niveau ${state.mastery[id]}.`);
      });
    });

    document.querySelectorAll("[data-stam-input]").forEach((ta) => {
      ta.addEventListener("input", () => {
        state.stamConjectures[ta.dataset.stamInput] = ta.value;
        saveState();
      });
    });

    document.querySelectorAll("[data-stam-reveal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.stamReveal;
        if (state.revealedStam.includes(id)) {
          state.revealedStam = state.revealedStam.filter((x) => x !== id);
        } else {
          if ((state.stamConjectures[id] || "").trim().length < 10) {
            showToast("Typ eerst kort je eigen uitleg (min. 10 tekens) voordat je spiekt.");
            return;
          }
          state.revealedStam.push(id);
        }
        saveState();
        render();
      });
    });
  }

  /* ========================================================================
     3. INTERACTIEVE FYSICA & ECONOMIE LABS
     ======================================================================== */
  function renderLabsView() {
    const labs = [
      { id: "s1", label: "S1 · Hijshoek" },
      { id: "s2", label: "S2 · S235 vs S355 (Stijfheid)" },
      { id: "s3", label: "S3 · Idiot Index & Cashflow" },
      { id: "s4", label: "S4/S6 · Thermische Uitzetting" }
    ];

    let body = "";
    if (state.activeLab === "s1") body = renderLabS1();
    if (state.activeLab === "s2") body = renderLabS2();
    if (state.activeLab === "s3") body = renderLabS3();
    if (state.activeLab === "s4") body = renderLabS4();

    return `
      <header class="page-header">
        <div class="page-kicker">Interactieve Micro-Simulatoren</div>
        <h1 class="page-title">Fysica &amp; Economie Labs</h1>
        <p class="page-lead">
          Voel hoe natuurwetten en formules zich gedragen bij extreme waarden.
          Let op: dit zijn didactische modellen — voor echt hijs- en constructiewerk gelden altijd normen en WLL-tabellen.
        </p>
      </header>

      <div class="lab-tabs">
        ${labs.map((l) => `
          <button class="btn ${state.activeLab === l.id ? "btn-primary" : ""}" data-lab="${l.id}" type="button">${l.label}</button>
        `).join("")}
      </div>

      <div class="surface">${body}</div>
    `;
  }

  function renderLabS1() {
    return `
      <h2 style="font-size:1.15rem; margin-bottom:0.35rem;">S1 — Krachtenontbinding bij Hijshoeken</h2>
      <p style="font-size:0.9rem;">Formule: <span class="mono">F_strop = F_last / (2 · cos(α / 2))</span></p>
      <div class="lab-grid">
        <div>
          <div class="slider-group">
            <div class="slider-head"><span>Lastgewicht (kg)</span><strong id="s1-mass-val">1000 kg</strong></div>
            <input id="s1-mass" type="range" min="200" max="5000" step="100" value="1000" />
          </div>
          <div class="slider-group">
            <div class="slider-head"><span>Tophoek α tussen kettingen</span><strong id="s1-angle-val">60°</strong></div>
            <input id="s1-angle" type="range" min="10" max="170" step="2" value="60" />
          </div>
          <div class="metric-pair">
            <div class="metric-box">
              <div class="metric-label">Trekkracht per ketting</div>
              <div class="metric-value" id="s1-force-out">577 kg</div>
            </div>
            <div class="metric-box">
              <div class="metric-label">Horizontale knijpkracht</div>
              <div class="metric-value" id="s1-horiz-out">289 kg</div>
            </div>
          </div>
          <div id="s1-verdict" class="callout" style="margin-top:1rem;"></div>
        </div>
        <div class="lab-svg-wrap">
          <svg id="s1-svg" viewBox="0 0 280 210" width="100%" height="210" aria-label="Hijshoek vector diagram"></svg>
        </div>
      </div>
    `;
  }

  function renderLabS2() {
    return `
      <h2 style="font-size:1.15rem; margin-bottom:0.35rem;">S2 — Waarom S355 je doorbuiging NIET oplost</h2>
      <p style="font-size:0.9rem;">Vrij opgelegde ligger: <span class="mono">δ = (F · L³) / (48 · E · I)</span> met <span class="mono">I ∝ h³</span></p>
      <div class="lab-grid">
        <div>
          <div class="slider-group">
            <div class="slider-head"><span>Staalkwaliteit (E ≈ 210 GPa voor beide!)</span><strong id="s2-grade-val">S235</strong></div>
            <div class="action-row" style="margin-top:0.35rem;">
              <button class="btn btn-sm btn-primary" id="s2-btn-235" type="button">S235 (Re = 235 MPa)</button>
              <button class="btn btn-sm" id="s2-btn-355" type="button">S355 (Re = 355 MPa)</button>
            </div>
          </div>
          <div class="slider-group">
            <div class="slider-head"><span>Overspanning L (m)</span><strong id="s2-len-val">6.0 m</strong></div>
            <input id="s2-len" type="range" min="2" max="10" step="0.5" value="6" />
          </div>
          <div class="slider-group">
            <div class="slider-head"><span>Profielhoogte h (mm)</span><strong id="s2-h-val">200 mm</strong></div>
            <input id="s2-h" type="range" min="120" max="360" step="20" value="200" />
          </div>
          <div class="slider-group">
            <div class="slider-head"><span>Puntlast F in het midden (kN)</span><strong id="s2-f-val">25 kN</strong></div>
            <input id="s2-f" type="range" min="5" max="80" step="5" value="25" />
          </div>
        </div>
        <div>
          <div class="metric-pair" style="margin-top:0;">
            <div class="metric-box">
              <div class="metric-label">Doorbuiging δ</div>
              <div class="metric-value" id="s2-def-out">27.1 mm</div>
            </div>
            <div class="metric-box">
              <div class="metric-label">Max. buigspanning σ</div>
              <div class="metric-value" id="s2-sig-out">193 MPa</div>
            </div>
          </div>
          <div class="metric-pair">
            <div class="metric-box">
              <div class="metric-label">Vloeigrens Re</div>
              <div class="metric-value" id="s2-re-out">235 MPa</div>
            </div>
            <div class="metric-box">
              <div class="metric-label">Veiligheid t.o.v. vloeien</div>
              <div class="metric-value" id="s2-sf-out">1.22×</div>
            </div>
          </div>
          <div id="s2-verdict" class="callout" style="margin-top:1rem;"></div>
        </div>
      </div>
    `;
  }

  function renderLabS3() {
    return `
      <h2 style="font-size:1.15rem; margin-bottom:0.35rem;">S3 — Idiot Index &amp; Cashflow-gat</h2>
      <p style="font-size:0.9rem;">Onderzoek het verschil tussen grondstofprijs en eindprijs, én hoeveel werkkapitaal je voorfinanciert.</p>
      <div class="lab-grid">
        <div>
          <div class="slider-group">
            <div class="slider-head"><span>Staalgewicht per order (kg)</span><strong id="s3-kg-val">500 kg</strong></div>
            <input id="s3-kg" type="range" min="50" max="5000" step="50" value="500" />
          </div>
          <div class="slider-group">
            <div class="slider-head"><span>Verkoopprijs order (€)</span><strong id="s3-price-val">€ 6.000</strong></div>
            <input id="s3-price" type="range" min="500" max="40000" step="250" value="6000" />
          </div>
          <div class="slider-group">
            <div class="slider-head"><span>Betaaltermijn klant (dagen)</span><strong id="s3-cust-val">60 dagen</strong></div>
            <input id="s3-cust" type="range" min="0" max="120" step="5" value="60" />
          </div>
          <div class="slider-group">
            <div class="slider-head"><span>Betaaltermijn staalleverancier (dagen)</span><strong id="s3-sup-val">14 dagen</strong></div>
            <input id="s3-sup" type="range" min="0" max="60" step="2" value="14" />
          </div>
        </div>
        <div>
          <div class="metric-pair" style="margin-top:0;">
            <div class="metric-box">
              <div class="metric-label">Ruwe staalkosten (€1,20/kg)</div>
              <div class="metric-value" id="s3-raw-out">€ 600</div>
            </div>
            <div class="metric-box">
              <div class="metric-label">Idiot Index</div>
              <div class="metric-value" id="s3-idx-out">10.0×</div>
            </div>
          </div>
          <div class="metric-pair">
            <div class="metric-box">
              <div class="metric-label">Cash-voorfinancieringstijd</div>
              <div class="metric-value" id="s3-gap-out">46 dagen</div>
            </div>
            <div class="metric-box">
              <div class="metric-label">Toegevoegde waarde / kosten</div>
              <div class="metric-value" id="s3-diff-out">€ 5.400</div>
            </div>
          </div>
          <div id="s3-verdict" class="callout" style="margin-top:1rem;"></div>
        </div>
      </div>
    `;
  }

  function renderLabS4() {
    return `
      <h2 style="font-size:1.15rem; margin-bottom:0.35rem;">S4 / S6 — Thermische Uitzetting van Staal</h2>
      <p style="font-size:0.9rem;">Formule: <span class="mono">ΔL = α · L0 · ΔT</span> (met <span class="mono">α_staal = 12 × 10⁻⁶ / °C</span>)</p>
      <div class="lab-grid">
        <div>
          <div class="slider-group">
            <div class="slider-head"><span>Lengte constructie L0 (meter)</span><strong id="s4-len-val">12.0 m</strong></div>
            <input id="s4-len" type="range" min="1" max="40" step="0.5" value="12" />
          </div>
          <div class="slider-group">
            <div class="slider-head"><span>Temperatuurverschil ΔT (°C)</span><strong id="s4-dt-val">20 °C</strong></div>
            <input id="s4-dt" type="range" min="1" max="600" step="1" value="20" />
          </div>
        </div>
        <div>
          <div class="metric-pair" style="margin-top:0;">
            <div class="metric-box">
              <div class="metric-label">Lengteverandering ΔL</div>
              <div class="metric-value" id="s4-dl-out">2.88 mm</div>
            </div>
            <div class="metric-box">
              <div class="metric-label">Relatieve rek ε</div>
              <div class="metric-value" id="s4-eps-out">0.024%</div>
            </div>
          </div>
          <div id="s4-verdict" class="callout" style="margin-top:1rem;"></div>
        </div>
      </div>
    `;
  }

  function bindLabsEvents() {
    document.querySelectorAll("[data-lab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeLab = btn.dataset.lab;
        saveState();
        render();
      });
    });

    if (state.activeLab === "s1") {
      const mEl = document.getElementById("s1-mass");
      const aEl = document.getElementById("s1-angle");
      const update = () => {
        const mass = Number(mEl.value);
        const angle = Number(aEl.value);
        const rad = ((angle / 2) * Math.PI) / 180;
        const fStrop = mass / (2 * Math.cos(rad));
        const fHoriz = fStrop * Math.sin(rad);

        document.getElementById("s1-mass-val").textContent = `${mass} kg`;
        document.getElementById("s1-angle-val").textContent = `${angle}°`;

        const fOut = document.getElementById("s1-force-out");
        fOut.textContent = `${Math.round(fStrop)} kg`;
        fOut.className = `metric-value ${angle > 120 ? "danger" : angle <= 90 ? "safe" : ""}`;
        document.getElementById("s1-horiz-out").textContent = `${Math.round(fHoriz)} kg`;

        const verdict = document.getElementById("s1-verdict");
        if (angle > 120) {
          verdict.className = "callout callout-fail";
          verdict.textContent = `GEVAARLIJK (>120°): Elke streng draagt ${(fStrop / mass).toFixed(2)}× het totale lastgewicht! Horizontale knijpkracht op de last is ${Math.round(fHoriz)} kg.`;
        } else if (angle > 90) {
          verdict.className = "callout";
          verdict.textContent = `Let op (90°–120°): De kracht per ketting stijgt snel richting het volledige lastgewicht. Gebruik bij voorkeur langere strengen of een evenaar.`;
        } else {
          verdict.className = "callout callout-pass";
          verdict.textContent = `Veilig hoekgebied (≤90°): De kracht per ketting blijft ruim onder het totale lastgewicht.`;
        }

        // Draw SVG
        const svg = document.getElementById("s1-svg");
        const cx = 140;
        const topY = 36;
        const beamY = 160;
        const halfSpan = Math.min(112, Math.max(18, (beamY - topY) * Math.tan(rad)));
        const strokeColor = angle > 120 ? "#e04f44" : "#d9632b";
        svg.innerHTML = `
          <text x="${cx}" y="18" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono" font-weight="600" font-size="12">α = ${angle}°</text>
          <circle cx="${cx}" cy="${topY}" r="5" fill="currentColor" />
          <line x1="${cx}" y1="${topY}" x2="${cx - halfSpan}" y2="${beamY}" stroke="${strokeColor}" stroke-width="3" />
          <line x1="${cx}" y1="${topY}" x2="${cx + halfSpan}" y2="${beamY}" stroke="${strokeColor}" stroke-width="3" />
          <rect x="${cx - halfSpan - 14}" y="${beamY}" width="${halfSpan * 2 + 28}" height="26" rx="4" fill="#262930" stroke="rgba(255,255,255,0.2)" stroke-width="1" />
          <text x="${cx}" y="${beamY + 17}" text-anchor="middle" fill="#f6f4ef" font-family="JetBrains Mono" font-weight="600" font-size="11">${mass} kg</text>
        `;
      };
      mEl.addEventListener("input", update);
      aEl.addEventListener("input", update);
      update();
    }

    if (state.activeLab === "s2") {
      let grade = 235;
      const btn235 = document.getElementById("s2-btn-235");
      const btn355 = document.getElementById("s2-btn-355");
      const lenEl = document.getElementById("s2-len");
      const hEl = document.getElementById("s2-h");
      const fEl = document.getElementById("s2-f");

      const update = () => {
        const L = Number(lenEl.value) * 1000; // mm
        const h = Number(hEl.value); // mm
        const F = Number(fEl.value) * 1000; // N
        const E = 210000; // MPa = N/mm^2
        // Approximate IPE-like I scaling with h^3 around IPE200 (I ≈ 19.43e6 mm^4)
        const I = 19.43e6 * Math.pow(h / 200, 3.6);
        const delta = (F * Math.pow(L, 3)) / (48 * E * I);
        const M = (F * L) / 4;
        const sigma = (M * (h / 2)) / I;
        const sf = grade / sigma;

        document.getElementById("s2-grade-val").textContent = `S${grade}`;
        document.getElementById("s2-len-val").textContent = `${(L / 1000).toFixed(1)} m`;
        document.getElementById("s2-h-val").textContent = `${h} mm`;
        document.getElementById("s2-f-val").textContent = `${F / 1000} kN`;

        document.getElementById("s2-def-out").textContent = `${delta.toFixed(1)} mm`;
        document.getElementById("s2-sig-out").textContent = `${Math.round(sigma)} MPa`;
        document.getElementById("s2-re-out").textContent = `${grade} MPa`;

        const sfEl = document.getElementById("s2-sf-out");
        sfEl.textContent = `${sf.toFixed(2)}×`;
        sfEl.className = `metric-value ${sf < 1 ? "danger" : "safe"}`;

        const v = document.getElementById("s2-verdict");
        v.className = sf < 1 ? "callout callout-fail" : "callout";
        v.textContent = sf < 1
          ? `VLOEIEN! Spanning (${Math.round(sigma)} MPa) overschrijdt S${grade}. Let op: schakelen naar S355 voorkomt vloeien, maar verandert de doorbuiging (${delta.toFixed(1)} mm) met 0,0 mm!`
          : `Schakel tussen S235 en S355: je ziet dat de doorbuiging (${delta.toFixed(1)} mm) op de tiende millimeter IDENTIEK blijft. Verhoog profielhoogte h of verklein L om doorbuiging te verlagen.`;
      };

      btn235.addEventListener("click", () => {
        grade = 235;
        btn235.classList.add("btn-primary");
        btn355.classList.remove("btn-primary");
        update();
      });
      btn355.addEventListener("click", () => {
        grade = 355;
        btn355.classList.add("btn-primary");
        btn235.classList.remove("btn-primary");
        update();
      });
      lenEl.addEventListener("input", update);
      hEl.addEventListener("input", update);
      fEl.addEventListener("input", update);
      update();
    }

    if (state.activeLab === "s3") {
      const kgEl = document.getElementById("s3-kg");
      const prEl = document.getElementById("s3-price");
      const cuEl = document.getElementById("s3-cust");
      const suEl = document.getElementById("s3-sup");

      const update = () => {
        const kg = Number(kgEl.value);
        const price = Number(prEl.value);
        const cust = Number(cuEl.value);
        const sup = Number(suEl.value);
        const raw = kg * 1.2;
        const idx = price / raw;
        const gap = cust - sup;

        document.getElementById("s3-kg-val").textContent = `${kg} kg`;
        document.getElementById("s3-price-val").textContent = `€ ${price.toLocaleString("nl-NL")}`;
        document.getElementById("s3-cust-val").textContent = `${cust} dagen`;
        document.getElementById("s3-sup-val").textContent = `${sup} dagen`;

        document.getElementById("s3-raw-out").textContent = `€ ${Math.round(raw).toLocaleString("nl-NL")}`;
        document.getElementById("s3-idx-out").textContent = `${idx.toFixed(1)}×`;
        document.getElementById("s3-diff-out").textContent = `€ ${Math.round(price - raw).toLocaleString("nl-NL")}`;

        const gapEl = document.getElementById("s3-gap-out");
        gapEl.textContent = `${gap} dagen`;
        gapEl.className = `metric-value ${gap > 45 ? "danger" : gap <= 0 ? "safe" : ""}`;

        const v = document.getElementById("s3-verdict");
        v.className = gap > 45 ? "callout callout-fail" : "callout";
        v.textContent = gap > 45
          ? `Cashflow-risico: jij financiert deze order ${gap} dagen voor! Bij snelle groei kan een winstgevend bedrijf hierop failliet gaan. Eis aanbetaling of mijlpaalbetalingen.`
          : `Idiot Index is ${idx.toFixed(1)}×. Vraag je af: zit het verschil van € ${Math.round(price - raw).toLocaleString("nl-NL")} in verspilling (herstel/wachttijd) of in noodzakelijke precisie & klein volume?`;
      };

      kgEl.addEventListener("input", update);
      prEl.addEventListener("input", update);
      cuEl.addEventListener("input", update);
      suEl.addEventListener("input", update);
      update();
    }

    if (state.activeLab === "s4") {
      const lenEl = document.getElementById("s4-len");
      const dtEl = document.getElementById("s4-dt");

      const update = () => {
        const L = Number(lenEl.value);
        const dt = Number(dtEl.value);
        const dl = 12e-6 * (L * 1000) * dt;
        const eps = 12e-6 * dt * 100;

        document.getElementById("s4-len-val").textContent = `${L.toFixed(1)} m`;
        document.getElementById("s4-dt-val").textContent = `${dt} °C`;
        document.getElementById("s4-dl-out").textContent = `${dl.toFixed(2)} mm`;
        document.getElementById("s4-eps-out").textContent = `${eps.toFixed(3)}%`;

        const v = document.getElementById("s4-verdict");
        v.className = dl > 2 ? "callout callout-fail" : "callout";
        v.textContent = dt > 200
          ? `Bij ΔT = ${dt} °C wil het staal ${dl.toFixed(1)} mm uitzetten. Als het koude omliggende staal dit blokkeert, vloeit het hete staal plastisch (stuiken) en trekt het na afkoeling blijvend krom!`
          : `Alleen door ${dt} °C temperatuurverschil verandert deze ${L.toFixed(1)} m constructie al ${dl.toFixed(2)} mm in lengte. Houd hier rekening mee bij meten (S6) en slobgaten op montage!`;
      };

      lenEl.addEventListener("input", update);
      dtEl.addEventListener("input", update);
      update();
    }
  }

  /* ========================================================================
     4. DOMEINEN (3 SEMANTIC TREES)
     ======================================================================== */
  function renderDomainsView() {
    const keys = Object.keys(DATA.domains);
    const active = DATA.domains[state.activeDomain] || DATA.domains.maakindustrie;

    return `
      <header class="page-header">
        <div class="page-kicker">Semantic Trees per Vakgebied</div>
        <h1 class="page-title">De Drie Domeinen</h1>
        <p class="page-lead">Elke dikke tak rust direct op één of meer principes uit de Universele Stam (S1–S8).</p>
      </header>

      <div class="tab-bar">
        ${keys.map((k) => `
          <button class="btn ${state.activeDomain === k ? "btn-primary" : ""}" data-domain="${k}" type="button">
            ${escapeHtml(DATA.domains[k].title)}
          </button>
        `).join("")}
      </div>

      <p style="margin-bottom:1.25rem;">${escapeHtml(active.lead)}</p>

      ${active.groups.map((g) => `
        <section class="surface" style="margin-bottom:1rem;">
          <h2 style="font-size:1.05rem; margin-bottom:0.85rem;">${escapeHtml(g.name)}</h2>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:28%;">Tak</th>
                  <th style="width:18%;">Stam</th>
                  <th>Kernprobleem &amp; Praktijkvalkuilen</th>
                </tr>
              </thead>
              <tbody>
                ${g.items.map((it) => `
                  <tr>
                    <td><strong>${escapeHtml(it.tak)}</strong></td>
                    <td><div class="tag-row">${it.stam.map((s) => `<span class="stam-chip">${s}</span>`).join("")}</div></td>
                    <td>${escapeHtml(it.kern)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `).join("")}

      <div class="callout">
        <strong>Bladeren (pas opzoeken zodra een probleem erom vraagt):</strong> ${escapeHtml(active.leaves)}
      </div>
    `;
  }

  function bindDomainsEvents() {
    document.querySelectorAll("[data-domain]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeDomain = btn.dataset.domain;
        saveState();
        render();
      });
    });
  }

  /* ========================================================================
     5. POPPER ERROR LOG
     ======================================================================== */
  function renderErrorsView() {
    const pre = state._prefillError || { source: "", stam: "S1", assumption: "" };
    state._prefillError = null;

    return `
      <header class="page-header">
        <div class="page-kicker">Conjecture &amp; Criticism</div>
        <h1 class="page-title">Popper's Error Log</h1>
        <p class="page-lead">
          Elke keer dat je intuïtie botst met fysica, wiskunde of economie, leg je het hier vast.
          Dit is het waardevolste document van je hele leeromgeving.
        </p>
      </header>

      <section class="surface" style="margin-bottom:1.5rem;">
        <h2 style="font-size:1.05rem; margin-bottom:0.85rem;">Nieuwe ontkrachte aanname loggen</h2>
        <form id="error-form">
          <div class="form-grid">
            <div>
              <label class="field-label" for="err-source">Bron / Simulatie / Boek</label>
              <input id="err-source" class="input" required placeholder="bijv. M1 / Scheve last" value="${escapeHtml(pre.source)}" />
            </div>
            <div>
              <label class="field-label" for="err-stam">Stam-principe</label>
              <select id="err-stam" class="select">
                ${DATA.stam.map((s) => `<option value="${s.id}" ${pre.stam === s.id ? "selected" : ""}>${s.id} — ${escapeHtml(s.title)}</option>`).join("")}
              </select>
            </div>
          </div>
          <div style="margin-bottom:0.75rem;">
            <label class="field-label" for="err-assumption">Mijn foutieve aanname (Conjecture)</label>
            <input id="err-assumption" class="input" required placeholder="Wat dacht ik dat er zou gebeuren?" value="${escapeHtml(pre.assumption)}" />
          </div>
          <div class="form-grid">
            <div>
              <label class="field-label" for="err-reality">De realiteit (Criticism)</label>
              <input id="err-reality" class="input" required placeholder="Welke natuurwet of economische realiteit brak mijn aanname?" />
            </div>
            <div>
              <label class="field-label" for="err-model">Nieuw mentaal model</label>
              <input id="err-model" class="input" required placeholder="Welke scherpe regel neem ik mee?" />
            </div>
          </div>
          <div class="action-row">
            <button class="btn btn-primary" type="submit">Opslaan in Error Log</button>
            <button id="export-errors-md" class="btn" type="button">Kopieer als Markdown (voor GitHub)</button>
          </div>
        </form>
      </section>

      <section class="surface">
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Datum / Bron</th>
                <th>Stam</th>
                <th>Foutieve aanname</th>
                <th>Realiteit &amp; Nieuw Model</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${state.errors.map((e) => `
                <tr>
                  <td><div class="mono" style="font-size:0.78rem;">${escapeHtml(e.date)}</div><div style="font-size:0.84rem;">${escapeHtml(e.source)}</div></td>
                  <td><span class="stam-chip">${escapeHtml(e.stam)}</span></td>
                  <td>${escapeHtml(e.assumption)}</td>
                  <td>
                    <div>${escapeHtml(e.reality)}</div>
                    <div style="margin-top:0.35rem; color:var(--status-pass); font-weight:500;">→ ${escapeHtml(e.model)}</div>
                  </td>
                  <td><button class="btn btn-ghost btn-sm" data-del-error="${e.id}" type="button" aria-label="Verwijder">×</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function bindErrorsEvents() {
    const form = document.getElementById("error-form");
    if (form) {
      form.addEventListener("submit", (ev) => {
        ev.preventDefault();
        const entry = {
          id: `err-${Date.now()}`,
          date: new Date().toISOString().slice(0, 10),
          source: document.getElementById("err-source").value.trim(),
          stam: document.getElementById("err-stam").value,
          assumption: document.getElementById("err-assumption").value.trim(),
          reality: document.getElementById("err-reality").value.trim(),
          model: document.getElementById("err-model").value.trim()
        };
        state.errors.unshift(entry);
        saveState();
        render();
        showToast("Fout gelogd — kennis gegroeid.");
      });
    }

    document.querySelectorAll("[data-del-error]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.errors = state.errors.filter((e) => e.id !== btn.dataset.delError);
        saveState();
        render();
      });
    });

    const mdBtn = document.getElementById("export-errors-md");
    if (mdBtn) {
      mdBtn.addEventListener("click", () => {
        const rows = state.errors.map((e) =>
          `| ${e.date} | ${e.source} | ${e.stam} | ${e.assumption} | ${e.reality} | ${e.model} |`
        ).join("\n");
        const md = `| Datum | Domein / Bron | Stam | Mijn foutieve aanname | De realiteit | Nieuw mentaal model |\n|---|---|---|---|---|---|\n${rows}`;
        navigator.clipboard?.writeText(md).then(
          () => showToast("Error Log gekopieerd als Markdown tabel!"),
          () => showToast("Kon niet naar klembord kopiëren.")
        );
      });
    }
  }

  /* ========================================================================
     6. BOEKENPLANK
     ======================================================================== */
  function renderBooksView() {
    return `
      <header class="page-header">
        <div class="page-kicker">First-Principles Literatuur</div>
        <h1 class="page-title">Boekenplank</h1>
        <p class="page-lead">
          Vat boeken nooit blind samen. Leg per boek de kernhypothese vast, koppel aan S1–S8,
          en noteer waar het model van de auteur faalt (Popper).
        </p>
      </header>

      <section class="surface" style="margin-bottom:1.5rem;">
        <h2 style="font-size:1.05rem; margin-bottom:0.85rem;">Boek toevoegen</h2>
        <form id="book-form">
          <div class="form-grid">
            <div>
              <label class="field-label" for="bk-title">Titel</label>
              <input id="bk-title" class="input" required placeholder="bijv. Materials Science and Engineering" />
            </div>
            <div>
              <label class="field-label" for="bk-author">Auteur</label>
              <input id="bk-author" class="input" required placeholder="bijv. William Callister" />
            </div>
          </div>
          <div class="form-grid">
            <div>
              <label class="field-label" for="bk-domain">Domein</label>
              <input id="bk-domain" class="input" required placeholder="Maakindustrie / Scheepsbouw / Bouwfysica" />
            </div>
            <div>
              <label class="field-label" for="bk-stam">Stam-ID's (komma-gescheiden)</label>
              <input id="bk-stam" class="input" value="S1, S2" />
            </div>
          </div>
          <div class="form-grid">
            <div>
              <label class="field-label" for="bk-core">Kernhypothese (First Principles)</label>
              <input id="bk-core" class="input" required placeholder="Wat is het centrale mechanisme?" />
            </div>
            <div>
              <label class="field-label" for="bk-critique">Kritiek &amp; Grenzen (waar faalt dit?)</label>
              <input id="bk-critique" class="input" required placeholder="Waar gelden de aannames niet?" />
            </div>
          </div>
          <button class="btn btn-primary" type="submit">Boek toevoegen</button>
        </form>
      </section>

      <div class="module-list">
        ${state.books.map((b) => `
          <article class="surface">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:1rem; flex-wrap:wrap;">
              <div>
                <h3 style="font-size:1.05rem;">${escapeHtml(b.title)} <span style="font-weight:400; color:var(--ink-muted);">— ${escapeHtml(b.author)}</span></h3>
                <div class="tag-row" style="margin-top:0.35rem;">
                  <span class="stam-chip">${escapeHtml(b.domain)}</span>
                  ${(b.stam || []).map((s) => `<span class="stam-chip">${escapeHtml(s)}</span>`).join("")}
                </div>
              </div>
              <div class="tag-row">
                <select class="select" style="width:auto; padding:0.3rem 0.55rem; font-size:0.82rem;" data-book-status="${b.id}">
                  ${["Te lezen", "Bezig", "Uitgelezen & Getoetst"].map((st) => `
                    <option value="${st}" ${b.status === st ? "selected" : ""}>${st}</option>
                  `).join("")}
                </select>
                <button class="btn btn-ghost btn-sm" data-del-book="${b.id}" type="button" aria-label="Verwijder boek">×</button>
              </div>
            </div>
            <p style="margin:0.75rem 0 0.35rem; font-size:0.9rem;"><strong>Kern:</strong> ${escapeHtml(b.core)}</p>
            <p style="margin:0; font-size:0.9rem;"><strong>Kritiek / Grenzen:</strong> ${escapeHtml(b.critique)}</p>
          </article>
        `).join("")}
      </div>
    `;
  }

  function bindBooksEvents() {
    const form = document.getElementById("book-form");
    if (form) {
      form.addEventListener("submit", (ev) => {
        ev.preventDefault();
        const stamArr = document.getElementById("bk-stam").value
          .split(",")
          .map((x) => x.trim().toUpperCase())
          .filter(Boolean);
        state.books.unshift({
          id: `bk-${Date.now()}`,
          title: document.getElementById("bk-title").value.trim(),
          author: document.getElementById("bk-author").value.trim(),
          domain: document.getElementById("bk-domain").value.trim(),
          stam: stamArr,
          status: "Bezig",
          core: document.getElementById("bk-core").value.trim(),
          critique: document.getElementById("bk-critique").value.trim()
        });
        saveState();
        render();
        showToast("Boek toegevoegd aan je boekenplank.");
      });
    }

    document.querySelectorAll("[data-book-status]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const b = state.books.find((x) => x.id === sel.dataset.bookStatus);
        if (b) {
          b.status = sel.value;
          saveState();
          showToast(`Status bijgewerkt naar '${b.status}'.`);
        }
      });
    });

    document.querySelectorAll("[data-del-book]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.books = state.books.filter((x) => x.id !== btn.dataset.delBook);
        saveState();
        render();
      });
    });
  }

  /* ========================================================================
     7. SYNC / BACKUP (Mobiel <-> Laptop <-> GitHub)
     ======================================================================== */
  function renderSyncView() {
    return `
      <header class="page-header">
        <div class="page-kicker">Zonder server toch overal synchroon</div>
        <h1 class="page-title">Sync &amp; Backup</h1>
        <p class="page-lead">
          Deze statische web-app slaat al je voortgang direct lokaal op in je browser (<code>localStorage</code>).
          Gebruik Export/Import om je voortgang in 2 seconden over te zetten tussen telefoon en laptop.
        </p>
      </header>

      <section class="surface">
        <h2 style="font-size:1.05rem; margin-bottom:0.65rem;">Exporteer voortgang</h2>
        <p style="font-size:0.9rem;">Download een JSON-backup van al je modules, conjectures, mastery-niveaus, Error Log en boeken.</p>
        <div class="action-row">
          <button id="download-json-btn" class="btn btn-primary" type="button">Download JSON Backup</button>
          <button id="copy-json-btn" class="btn" type="button">Kopieer JSON naar klembord</button>
        </div>
      </section>

      <section class="surface">
        <h2 style="font-size:1.05rem; margin-bottom:0.65rem;">Importeer voortgang</h2>
        <label class="field-label" for="import-json-input">Plak hier een eerder geëxporteerde JSON-backup:</label>
        <textarea id="import-json-input" class="textarea" placeholder='{"completedModules": [...]}'></textarea>
        <div class="action-row">
          <button id="import-json-btn" class="btn btn-pass" type="button">Herstel voortgang</button>
          <button id="reset-all-btn" class="btn" type="button">Reset naar standaard</button>
        </div>
      </section>
    `;
  }

  function bindSyncEvents() {
    document.getElementById("download-json-btn")?.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `learn-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Backup gedownload.");
    });

    document.getElementById("copy-json-btn")?.addEventListener("click", () => {
      navigator.clipboard?.writeText(JSON.stringify(state, null, 2)).then(
        () => showToast("JSON gekopieerd naar klembord."),
        () => showToast("Kopiëren mislukt.")
      );
    });

    document.getElementById("import-json-btn")?.addEventListener("click", () => {
      try {
        const parsed = JSON.parse(document.getElementById("import-json-input").value);
        state = { ...structuredClone(defaultState), ...parsed };
        saveState();
        render();
        showToast("Voortgang succesvol hersteld!");
      } catch {
        showToast("Ongeldige JSON — controleer je backup.");
      }
    });

    document.getElementById("reset-all-btn")?.addEventListener("click", () => {
      if (confirm("Weet je zeker dat je al je lokale voortgang wilt resetten?")) {
        state = structuredClone(defaultState);
        saveState();
        render();
        showToast("Voortgang gereset.");
      }
    });
  }

  /* ========================================================================
     8. BEGRIPPENLIJST (0 -> 1, GEEN JARGON)
     ======================================================================== */
  function renderGlossaryView() {
    const q = (state._glossaryQuery || "").toLowerCase().trim();
    const filterStam = state._glossaryStam || "ALL";
    const items = (DATA.glossary || []).filter((g) => {
      const matchStam = filterStam === "ALL" || g.stam === filterStam;
      const matchQ = !q ||
        g.term.toLowerCase().includes(q) ||
        g.plain.toLowerCase().includes(q) ||
        g.example.toLowerCase().includes(q);
      return matchStam && matchQ;
    });

    return `
      <header class="page-header">
        <div class="page-kicker">Vanaf nul · Geen voorkennis vereist</div>
        <h1 class="page-title">Begrippenlijst (Jargon → First Principles)</h1>
        <p class="page-lead">
          Elk technisch woord uitgelegd in gewone taal met een tastbaar voorbeeld uit de praktijk.
          Je ziet de relevante termen ook direct bovenaan elke cursusmodule.
        </p>
      </header>

      <div class="surface" style="margin-bottom:1.25rem;">
        <div class="form-grid" style="margin-bottom:0;">
          <div>
            <label class="field-label" for="glossary-search">Zoek een begrip</label>
            <input id="glossary-search" class="input" type="search" placeholder="bijv. vloeigrens, stijfheid, knik, dauwpunt..." value="${escapeHtml(state._glossaryQuery || "")}" />
          </div>
          <div>
            <label class="field-label" for="glossary-stam-filter">Filter op Stam</label>
            <select id="glossary-stam-filter" class="select">
              <option value="ALL" ${filterStam === "ALL" ? "selected" : ""}>Alle principes (S1–S8)</option>
              ${DATA.stam.map((s) => `<option value="${s.id}" ${filterStam === s.id ? "selected" : ""}>${s.id} — ${escapeHtml(s.title)}</option>`).join("")}
            </select>
          </div>
        </div>
      </div>

      <div class="module-list">
        ${items.length ? items.map((g) => `
          <article class="surface">
            <div class="tag-row" style="margin-bottom:0.4rem;">
              <h2 style="font-size:1.05rem;">${escapeHtml(g.term)}</h2>
              <span class="stam-chip">${escapeHtml(g.stam)}</span>
            </div>
            <p style="margin:0 0 0.45rem; color:var(--ink-primary);">${escapeHtml(g.plain)}</p>
            <p style="margin:0; font-size:0.88rem; color:var(--ink-muted);"><strong>Tastbaar voorbeeld:</strong> ${escapeHtml(g.example)}</p>
          </article>
        `).join("") : `<div class="surface"><p style="margin:0;">Geen begrippen gevonden voor deze zoekopdracht.</p></div>`}
      </div>
    `;
  }

  function bindGlossaryEvents() {
    const search = document.getElementById("glossary-search");
    if (search) {
      search.addEventListener("input", () => {
        state._glossaryQuery = search.value;
        const pos = search.selectionStart;
        render();
        const el = document.getElementById("glossary-search");
        if (el) {
          el.focus();
          el.setSelectionRange(pos, pos);
        }
      });
    }
    const sel = document.getElementById("glossary-stam-filter");
    if (sel) {
      sel.addEventListener("change", () => {
        state._glossaryStam = sel.value;
        render();
      });
    }
  }

  /* ========================================================================
     GLOBAL NAVIGATION & BOOT
     ======================================================================== */
  document.querySelectorAll("[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setView(btn.dataset.view, { moduleId: null });
    });
  });

  const toggleTheme = () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  };

  document.getElementById("theme-toggle-btn")?.addEventListener("click", toggleTheme);
  document.getElementById("mobile-theme-btn")?.addEventListener("click", toggleTheme);
  document.getElementById("sync-open-btn")?.addEventListener("click", () => setView("sync"));

  render();
})();

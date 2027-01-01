/* ==========================================================================
   DE PRODUCTIEHAL — App Engine (Popper & Deutsch Guided Flow)
   ========================================================================== */

(function () {
  const STORAGE_KEY = "hal_academy_v2";
  const DATA = window.HAL_DATA;

  const defaultState = {
    theme: "light",
    view: "route",
    activeChapterId: null,
    completed: [],
    answers: {},      // { L0: { selected: 'b', note: '', checked: true } }
    errors: DATA.seedErrors
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      return { ...structuredClone(defaultState), ...JSON.parse(raw) };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateHeader();
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) btn.textContent = state.theme === "dark" ? "Licht" : "Donker";
  }

  function updateHeader() {
    const done = state.completed.length;
    const total = DATA.chapters.length;
    const pEl = document.getElementById("top-progress-text");
    if (pEl) pEl.textContent = `${done} / ${total}`;
    const eEl = document.getElementById("nav-error-count");
    if (eEl) eEl.textContent = `${state.errors.length}`;

    document.querySelectorAll("[data-view]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.view);
    });
  }

  function navigate(view, chapterId = null) {
    window.HAL_LABS.stopActiveLab();
    state.view = view;
    state.activeChapterId = chapterId;
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function render() {
    applyTheme();
    updateHeader();
    const root = document.getElementById("app-root");

    if (state.view === "route" && state.activeChapterId) {
      root.innerHTML = renderLesson(state.activeChapterId);
      bindLessonEvents(state.activeChapterId);
      return;
    }

    switch (state.view) {
      case "route":
        root.innerHTML = renderRoute();
        bindRouteEvents();
        break;
      case "stam":
        root.innerHTML = renderStam();
        bindStamEvents();
        break;
      case "errors":
        root.innerHTML = renderErrors();
        bindErrorsEvents();
        break;
      case "glossary":
        root.innerHTML = renderGlossary();
        bindGlossaryEvents();
        break;
    }
  }

  /* ------------------------------------------------------------------------
     VIEW 1: ROUTE (STARTPAGINA — VANAF 0 IN DE PRODUCTIEHAL)
     ------------------------------------------------------------------------ */
  function renderRoute() {
    const nextChap = DATA.chapters.find((c) => !state.completed.includes(c.id)) || DATA.chapters[0];

    return `
      <section class="hero-card">
        <div>
          <div class="hero-kicker">Startpunt: 0 voorkennis · Popper &amp; Deutsch</div>
          <h1 class="hero-title">Gedropt in de productiehal. Van 0 naar ondernemer.</h1>
          <p class="hero-lead">
            Geen droge wiskunde vooraf. Elke les begint midden op de werkvloer met een beeld, een interactieve animatie
            en jouw eigen gok (<em>Conjecture</em>). Zo leer je denken als maker, productieleider, engineer, directeur én ondernemer.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
            <button class="btn btn-primary" data-open-chapter="${nextChap.id}" type="button">
              ${state.completed.length === 0 ? "Start Dag 1 (Les 0)" : `Verder met ${nextChap.day}`} →
            </button>
            <button class="btn" data-jump-view="glossary" type="button">Begrippen vanaf 0</button>
          </div>
        </div>
        <div class="hero-media">
          <img src="assets/dag1-hal.jpg" alt="Dag 1 in de productiehal" />
        </div>
      </section>

      <div class="section-label">De 5 petten die je leert dragen</div>
      <section class="roles-grid">
        ${DATA.roles.map((r) => `
          <div class="role-tile">
            <div class="role-num">PET ${r.num}</div>
            <div class="role-name">${esc(r.title)}</div>
            <div class="role-sub">${esc(r.sub)}</div>
          </div>
        `).join("")}
      </section>

      <div class="section-label">Jouw opleidingsroute (Dag 1 t/m Dag 9)</div>
      <section class="chapter-list">
        ${DATA.chapters.map((ch) => {
          const isDone = state.completed.includes(ch.id);
          return `
            <button class="chapter-card ${isDone ? "is-done" : ""}" data-open-chapter="${ch.id}" type="button">
              <div class="chapter-day-box">
                <span class="chapter-code">${ch.id}</span>
                <span class="chapter-day">${esc(ch.day)}</span>
              </div>
              <div>
                <div class="chapter-title">${esc(ch.title)}</div>
                <div class="chapter-sub">${esc(ch.subtitle)}</div>
                <div class="chip-row">
                  <span class="chip chip-role">${esc(ch.role)}</span>
                  ${ch.stam.map((s) => `<span class="chip">${s}</span>`).join("")}
                </div>
              </div>
              <span class="chip ${isDone ? "chip-done" : "chip-open"}">${isDone ? "✓ Gehaald" : "Start →"}</span>
            </button>
          `;
        }).join("")}
      </section>
    `;
  }

  function bindRouteEvents() {
    document.querySelectorAll("[data-open-chapter]").forEach((btn) => {
      btn.addEventListener("click", () => navigate("route", btn.dataset.openChapter));
    });
    document.querySelectorAll("[data-jump-view]").forEach((btn) => {
      btn.addEventListener("click", () => navigate(btn.dataset.jumpView));
    });
  }

  /* ------------------------------------------------------------------------
     VIEW 1B: LESSON (5-STAPPEN POPPER/DEUTSCH ERVARING)
     ------------------------------------------------------------------------ */
  function renderLesson(id) {
    const ch = DATA.chapters.find((x) => x.id === id);
    if (!ch) return renderRoute();

    const idx = DATA.chapters.findIndex((x) => x.id === id);
    const nextCh = DATA.chapters[idx + 1];
    const ans = state.answers[id] || { selected: null, note: "", checked: false };
    const isDone = state.completed.includes(id);

    const selectedOpt = ch.options.find((o) => o.id === ans.selected);
    const isCorrect = Boolean(selectedOpt && selectedOpt.correct);

    return `
      <div class="lesson-wrap">
        <div class="lesson-topbar">
          <button class="btn btn-sm" id="back-route-btn" type="button">← Terug naar Route</button>
          <div class="chip-row" style="margin:0;">
            <span class="chip chip-role">${esc(ch.role)}</span>
            ${ch.stam.map((s) => `<span class="chip">${s}</span>`).join("")}
            ${isDone ? `<span class="chip chip-done">✓ Afgerond</span>` : ""}
          </div>
        </div>

        <!-- STAP 1: DE SITUATIE -->
        <article class="lesson-hero">
          <img class="lesson-hero-img" src="${ch.image}" alt="${esc(ch.title)}" />
          <div class="lesson-hero-caption">${esc(ch.imageCaption)}</div>
          <div class="lesson-hero-body">
            <div class="step-badge">${esc(ch.day)} · ${esc(ch.phase)}</div>
            <h1>${esc(ch.title)}</h1>
            <p>${esc(ch.subtitle)}</p>
            <div class="story-box">${esc(ch.story)}</div>
          </div>
        </article>

        <!-- STAP 2: INTERACTIEVE ANIMATIE & GRAFIEK -->
        <section class="step-card">
          <div class="step-header">
            <div>
              <div class="step-badge">Stap 1 · Speel &amp; Observeer</div>
              <h2>${esc(ch.labTitle)}</h2>
            </div>
          </div>
          <p>${esc(ch.labInstruction)}</p>
          <div id="lesson-lab-mount" class="lab-stage"></div>
        </section>

        <!-- STAP 3: POPPER'S GOK (CONJECTURE) -->
        <section class="step-card">
          <div class="step-header">
            <div>
              <div class="step-badge">Stap 2 · Popper's Gok (Conjecture)</div>
              <h2>Wat denk jij dat er gebeurt — en waarom?</h2>
            </div>
          </div>
          <p style="color:var(--ink);font-weight:500;">${esc(ch.conjectureQuestion)}</p>

          <div class="option-list">
            ${ch.options.map((opt) => {
              let cls = "";
              if (ans.checked) {
                if (opt.correct) cls = "is-correct";
                else if (ans.selected === opt.id) cls = "is-wrong";
              } else if (ans.selected === opt.id) {
                cls = "selected";
              }
              return `
                <button class="option-btn ${cls}" data-opt="${opt.id}" type="button" ${ans.checked ? "disabled" : ""}>
                  <span class="option-letter">${opt.id.toUpperCase()}</span>
                  <span>${esc(opt.text)}</span>
                </button>
              `;
            }).join("")}
          </div>

          <label for="popper-note" style="display:block;font-size:0.82rem;font-weight:600;margin-bottom:0.35rem;color:var(--ink-muted);">
            Optioneel: schrijf in 1 zin je eigen redenatie (gewone mensentaal):
          </label>
          <textarea id="popper-note" class="note-input" placeholder="Bijv. 'Ik denk dit omdat...'" ${ans.checked ? "readonly" : ""}>${esc(ans.note)}</textarea>

          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;align-items:center;">
            ${!ans.checked ? `
              <button class="btn btn-primary" id="check-conjecture-btn" type="button">Test mijn gok (Ontgrendel uitleg)</button>
            ` : `
              <button class="btn btn-sm" id="retry-conjecture-btn" type="button">Opnieuw testen</button>
              ${!isCorrect ? `<button class="btn btn-sm" id="log-error-btn" type="button">+ Sla denkfout op in Popper's Foutenlog</button>` : ""}
            `}
          </div>
        </section>

        <!-- STAP 4 & 5: DE VERKLARING + TABEL + WISKUNDE + PETTEN (PAS ZICHTBAAR NA GOK!) -->
        ${ans.checked ? `
          <section class="step-card">
            <div class="feedback-banner ${isCorrect ? "correct" : "wrong"}">
              ${isCorrect
                ? `<strong>Scherp gedacht!</strong> Jouw intuïtie klopt met de werkelijkheid. Laten we jouw verklaring nu nog scherper maken (David Deutsch).`
                : `<strong>Mooi — je hebt zojuist een denkfout ontdekt!</strong> Volgens Karl Popper is dít het enige moment waarop echte kennis groeit. Sla hem gerust op in je Foutenlog.`
              }
            </div>

            <div class="step-badge">Stap 3 · De Verklaring in Gewone Taal (Deutsch)</div>
            <h2 style="margin-bottom:0.75rem;">Waarom werkt de werkelijkheid zo?</h2>
            <p style="color:var(--ink);font-size:1rem;">${esc(ch.explanationPlain)}</p>

            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>${ch.explanationTable.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr>
                </thead>
                <tbody>
                  ${ch.explanationTable.rows.map((row) => `
                    <tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>
                  `).join("")}
                </tbody>
              </table>
            </div>

            <details class="math-details">
              <summary>▸ ${esc(ch.mathTitle)} (klik om te openen — niet verplicht op dag 1)</summary>
              <div class="math-details-body">${esc(ch.mathBody)}</div>
            </details>
          </section>

          <section class="step-card">
            <div class="step-badge">Stap 4 · De Petten-Wissel</div>
            <h2>Wat betekent dit voor jou in de hal en als ondernemer?</h2>
            <div class="hats-grid">
              ${ch.hats.map((h) => `
                <div class="hat-card">
                  <div class="hat-title">${esc(h.hat)}</div>
                  <p style="font-size:0.88rem;color:var(--ink);margin:0;">${esc(h.action)}</p>
                </div>
              `).join("")}
            </div>

            <div style="margin-top:1.5rem;padding-top:1.15rem;border-top:1px solid var(--border);display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.75rem;align-items:center;">
              <button class="btn ${isDone ? "" : "btn-primary"}" id="complete-lesson-btn" type="button">
                ${isDone ? "✓ Les afgerond" : "Markeer les als begrepen ✓"}
              </button>
              ${nextCh ? `<button class="btn btn-primary" id="next-lesson-btn" type="button">Volgende: ${esc(nextCh.day)} →</button>` : ""}
            </div>
          </section>
        ` : `
          <div class="step-card" style="text-align:center;color:var(--ink-soft);border-style:dashed;">
            🔒 Kies hierboven eerst jouw gok en klik op <strong>Test mijn gok</strong> om de verklaring, tabel, simpele wiskunde en ondernemerslessen te ontgrendelen.
          </div>
        `}
      </div>
    `;
  }

  function bindLessonEvents(id) {
    const ch = DATA.chapters.find((x) => x.id === id);
    if (!ch) return;

    const labMount = document.getElementById("lesson-lab-mount");
    window.HAL_LABS.mount(ch.labId, labMount);

    const backBtn = document.getElementById("back-route-btn");
    if (backBtn) backBtn.addEventListener("click", () => navigate("route", null));

    if (!state.answers[id]) state.answers[id] = { selected: null, note: "", checked: false };

    document.querySelectorAll("[data-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.answers[id].checked) return;
        state.answers[id].selected = btn.dataset.opt;
        saveState();
        document.querySelectorAll("[data-opt]").forEach((b) => b.classList.toggle("selected", b === btn));
      });
    });

    const noteEl = document.getElementById("popper-note");
    if (noteEl) {
      noteEl.addEventListener("input", () => {
        state.answers[id].note = noteEl.value;
        saveState();
      });
    }

    const checkBtn = document.getElementById("check-conjecture-btn");
    if (checkBtn) {
      checkBtn.addEventListener("click", () => {
        if (!state.answers[id].selected) {
          toast("Kies eerst optie A, B of C (Popper-regel: eerst zelf gokken!).");
          return;
        }
        state.answers[id].checked = true;
        saveState();
        render();
      });
    }

    const retryBtn = document.getElementById("retry-conjecture-btn");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        state.answers[id] = { selected: null, note: state.answers[id].note || "", checked: false };
        saveState();
        render();
      });
    }

    const logErrBtn = document.getElementById("log-error-btn");
    if (logErrBtn) {
      logErrBtn.addEventListener("click", () => {
        const wrongOpt = ch.options.find((o) => o.id === state.answers[id].selected);
        state.errors.unshift({
          id: "err-" + Date.now(),
          date: new Date().toISOString().slice(0, 10),
          source: `${ch.day} (${ch.id})`,
          stam: ch.stam[0],
          assumption: state.answers[id].note.trim() || (wrongOpt ? wrongOpt.text : "Verkeerde inschatting"),
          reality: ch.explanationPlain.slice(0, 180) + "...",
          model: ch.hats[0] ? ch.hats[0].action : ch.title
        });
        saveState();
        toast("Denkfout opgeslagen in Popper's Foutenlog!");
        logErrBtn.disabled = true;
        logErrBtn.textContent = "✓ Opgeslagen in Foutenlog";
      });
    }

    const compBtn = document.getElementById("complete-lesson-btn");
    if (compBtn) {
      compBtn.addEventListener("click", () => {
        if (!state.completed.includes(id)) {
          state.completed.push(id);
          saveState();
          toast("Les afgerond! Op naar de volgende dag in de hal.");
          render();
        }
      });
    }

    const nextBtn = document.getElementById("next-lesson-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (!state.completed.includes(id)) {
          state.completed.push(id);
          saveState();
        }
        const idx = DATA.chapters.findIndex((x) => x.id === id);
        const nextCh = DATA.chapters[idx + 1];
        if (nextCh) navigate("route", nextCh.id);
      });
    }
  }

  /* ------------------------------------------------------------------------
     VIEW 2: DE UNIVERSELE STAM (S1–S8)
     ------------------------------------------------------------------------ */
  function renderStam() {
    return `
      <div style="margin-bottom:1.5rem;">
        <div class="hero-kicker">Semantic Tree · 8 Tijdloze Fundamenten</div>
        <h1 style="font-size:1.85rem;margin-bottom:0.4rem;">De Universele Stam (S1–S8)</h1>
        <p>Normen, software en machines veranderen elk decennium. Deze 8 wetten van fysica en economie veranderen nooit — ze vormen de basis van maakindustrie, scheepsbouw én bouwkunde.</p>
      </div>
      <div class="card-grid">
        ${DATA.stam.map((s) => `
          <div class="info-card">
            <div>
              <span class="chip chip-open" style="margin-bottom:0.5rem;display:inline-block;">${s.id}</span>
              <h3 style="margin-bottom:0.4rem;">${esc(s.title)}</h3>
              <p style="font-size:0.9rem;">${esc(s.plain)}</p>
            </div>
            <button class="btn btn-sm" data-open-chapter="${s.chapterId}" type="button">Open interactieve les →</button>
          </div>
        `).join("")}
      </div>
    `;
  }

  function bindStamEvents() {
    document.querySelectorAll("[data-open-chapter]").forEach((b) => {
      b.addEventListener("click", () => navigate("route", b.dataset.openChapter));
    });
  }

  /* ------------------------------------------------------------------------
     VIEW 3: POPPER'S FOUTENLOGBOEK
     ------------------------------------------------------------------------ */
  function renderErrors() {
    return `
      <div style="margin-bottom:1.5rem;">
        <div class="hero-kicker">Karl Popper &amp; David Deutsch</div>
        <h1 style="font-size:1.85rem;margin-bottom:0.4rem;">Popper's Foutenlogboek</h1>
        <p>Elke regel hieronder is een moment waarop jouw intuïtie botste met de natuurwetten of de economie. Dit is het waardevolste logboek van je hele opleiding.</p>
      </div>

      ${state.errors.map((e) => `
        <div class="error-row-card">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">
            <div class="chip-row" style="margin:0;">
              <span class="chip chip-open">${esc(e.stam)}</span>
              <span class="chip">${esc(e.source)}</span>
              <span class="chip">${esc(e.date)}</span>
            </div>
          </div>
          <div class="error-grid">
            <div><strong style="color:var(--red);font-size:0.78rem;text-transform:uppercase;">Oude aanname (Conjecture)</strong><p style="margin-top:0.25rem;color:var(--ink);">${esc(e.assumption)}</p></div>
            <div><strong style="color:var(--blue);font-size:0.78rem;text-transform:uppercase;">De werkelijkheid (Criticism)</strong><p style="margin-top:0.25rem;color:var(--ink);">${esc(e.reality)}</p></div>
            <div><strong style="color:var(--green);font-size:0.78rem;text-transform:uppercase;">Nieuw mentaal model</strong><p style="margin-top:0.25rem;color:var(--ink);">${esc(e.model)}</p></div>
          </div>
        </div>
      `).join("")}
    `;
  }

  function bindErrorsEvents() {}

  /* ------------------------------------------------------------------------
     VIEW 4: BEGRIPPEN VANAF 0
     ------------------------------------------------------------------------ */
  function renderGlossary() {
    return `
      <div style="margin-bottom:1.25rem;">
        <div class="hero-kicker">Geen jargon · 100% Gewone Mensentaal</div>
        <h1 style="font-size:1.85rem;margin-bottom:0.4rem;">Begrippen vanaf 0</h1>
        <p>Kom je een technisch woord tegen in de hal of op een tekening? Zoek het hier direct op in begrijpelijk Nederlands.</p>
      </div>
      <input id="glossary-search" class="search-input" type="search" placeholder="Zoek een woord (bijv. stijfheid, moment, bottleneck, martensiet)..." />
      <div class="card-grid" id="glossary-grid">
        ${DATA.glossary.map(renderGlossaryCard).join("")}
      </div>
    `;
  }

  function renderGlossaryCard(g) {
    return `
      <div class="info-card">
        <div>
          <span class="chip" style="margin-bottom:0.45rem;display:inline-block;">${esc(g.stam)}</span>
          <h3 style="font-size:1rem;margin-bottom:0.35rem;">${esc(g.term)}</h3>
          <p style="font-size:0.9rem;color:var(--ink);">${esc(g.plain)}</p>
        </div>
      </div>
    `;
  }

  function bindGlossaryEvents() {
    const input = document.getElementById("glossary-search");
    const grid = document.getElementById("glossary-grid");
    if (!input || !grid) return;
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      const filtered = DATA.glossary.filter(
        (g) => g.term.toLowerCase().includes(q) || g.plain.toLowerCase().includes(q) || g.stam.toLowerCase().includes(q)
      );
      grid.innerHTML = filtered.length
        ? filtered.map(renderGlossaryCard).join("")
        : `<p>Geen begrippen gevonden voor "${esc(q)}".</p>`;
    });
  }

  /* ------------------------------------------------------------------------
     GLOBAL BINDINGS
     ------------------------------------------------------------------------ */
  document.getElementById("brand-home-btn").addEventListener("click", () => navigate("route", null));
  document.getElementById("theme-toggle-btn").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
    if (state.view === "route" && state.activeChapterId) {
      const ch = DATA.chapters.find((x) => x.id === state.activeChapterId);
      if (ch) window.HAL_LABS.mount(ch.labId, document.getElementById("lesson-lab-mount"));
    }
  });

  document.querySelectorAll("[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => navigate(btn.dataset.view, null));
  });

  render();
})();

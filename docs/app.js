/* ==========================================================================
   DE PRODUCTIEHAL — App Engine v3 (Popper-first, 12 Niveaus, Bedrijf-tracker)
   ========================================================================== */

(function () {
  const STORAGE_KEY = "hal_academy_v3";
  const DATA = window.HAL_DATA;

  const defaultState = {
    theme: "light",
    view: "route",
    activeChapterId: null,
    completed: [],
    answers: {},    // { N0: { selected, note, checked } }
    selfDo: {},     // { N0: { attempts, selected, solved, revealed } }
    company: { cash: 25000, reputation: 50, orders: 1 },
    errors: DATA.seedErrors
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const p = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...p,
        company: { ...defaultState.company, ...(p.company || {}) }
      };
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
    toast._t = setTimeout(() => el.classList.remove("show"), 2800);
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

  function buildProgressBlock() {
    const doneList = state.completed.length ? state.completed.join(", ") : "Nog geen";
    const nextCh = DATA.chapters.find((c) => !state.completed.includes(c.id)) || DATA.chapters[DATA.chapters.length - 1];
    const recentErrs = state.errors.slice(0, 3).map((e) => `${e.stam}: ${e.assumption}`).join(" | ");
    return `VOORTGANG
- Niveau en les: ${nextCh.id} (${nextCh.title})
- Beheerst: ${doneList}
- Nog zwak: ${state.errors.slice(0, 2).map((e) => e.stam).join(", ") || "Geen"}
- Mijn denkfouten: ${recentErrs || "Geen"}
- Herhalen in volgende sessie: ${state.errors.slice(0, 3).map((e) => e.source).join(", ") || "Basis N0/N1"}
- Stand van het bedrijf: Cash € ${state.company.cash.toLocaleString("nl-NL")} | Reputatie ${state.company.reputation}/100 | Orders ${state.company.orders}
- Volgende les: ${nextCh.id} — ${nextCh.title}`;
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
     VIEW 1: ROUTE (STARTPAGINA — 12 NIVEAUS + BEDRIJF-STATUS + HERHALING)
     ------------------------------------------------------------------------ */
  function renderRoute() {
    const nextChap = DATA.chapters.find((c) => !state.completed.includes(c.id)) || DATA.chapters[0];
    const reviewItems = state.errors.slice(0, 3);

    return `
      <section class="hero-card">
        <div>
          <div class="hero-kicker">Startpunt: 0 voorkennis · Popper &amp; Deutsch</div>
          <h1 class="hero-title">Gedropt in de productiehal. Van 0 naar ondernemer.</h1>
          <p class="hero-lead">
            Geen schoolwiskunde vooraf. Elke les start in de hal: <strong>eerst zelf voorspellen</strong> (Popper),
            dan testen in een interactieve simulatie met echte getallen en pijlen op schaal, en elke les een geldvraag.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
            <button class="btn btn-primary" data-open-chapter="${nextChap.id}" type="button">
              ${state.completed.length === 0 ? "Start Niveau 0 (De Hal)" : `Verder met ${nextChap.level}`} →
            </button>
            <button class="btn" id="copy-progress-btn" type="button">Kopieer VOORTGANG</button>
          </div>
        </div>
        <div class="hero-media">
          <img src="assets/dag1-hal.jpg" alt="Dag 1 in de productiehal" />
        </div>
      </section>

      <!-- Stand van jouw bedrijf -->
      <div class="section-label">Stand van jouw staalbedrijf (groeit mee met elke gehaalde les)</div>
      <section class="roles-grid" style="grid-template-columns:repeat(3,1fr);margin-bottom:1.75rem;">
        <div class="role-tile">
          <div class="role-num">BANKREKENING (CASH)</div>
          <div class="role-name mono" style="font-size:1.2rem;color:var(--green);">€ ${state.company.cash.toLocaleString("nl-NL")}</div>
          <div class="role-sub">Stijgt door slimme technische &amp; zakelijke keuzes</div>
        </div>
        <div class="role-tile">
          <div class="role-num">REPUTATIE</div>
          <div class="role-name mono" style="font-size:1.2rem;color:var(--blue);">${Math.min(100, state.company.reputation)} / 100</div>
          <div class="role-sub">Veiligheid, kwaliteit &amp; op tijd leveren</div>
        </div>
        <div class="role-tile">
          <div class="role-num">NIVEAUS BEHEERST</div>
          <div class="role-name mono" style="font-size:1.2rem;color:var(--accent);">${state.completed.length} / ${DATA.chapters.length}</div>
          <div class="role-sub">Semantic Tree S1–S8</div>
        </div>
      </section>

      ${reviewItems.length ? `
        <section class="step-card" style="padding:1.15rem 1.25rem;margin-bottom:2rem;">
          <div class="step-badge" style="margin-bottom:0.35rem;">Herhaling (3 aandachtspunten uit je Foutenlog)</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:0.75rem;margin-top:0.5rem;">
            ${reviewItems.map((e) => `
              <div style="background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:0.75rem;font-size:0.84rem;">
                <span class="chip chip-open" style="margin-bottom:0.35rem;display:inline-block;">${esc(e.stam)}</span>
                <div style="color:var(--ink);font-weight:600;margin-bottom:0.2rem;">${esc(e.model)}</div>
              </div>
            `).join("")}
          </div>
        </section>
      ` : ""}

      <div class="section-label">De 5 rollen die je leert</div>
      <section class="roles-grid">
        ${DATA.roles.map((r) => `
          <div class="role-tile">
            <div class="role-num">ROL ${r.num}</div>
            <div class="role-name">${esc(r.title)}</div>
            <div class="role-sub">${esc(r.sub)}</div>
          </div>
        `).join("")}
      </section>

      <div class="section-label">De 12-traps leerroute (Niveau 0 t/m 11)</div>
      <section class="chapter-list">
        ${DATA.chapters.map((ch) => {
          const isDone = state.completed.includes(ch.id);
          return `
            <button class="chapter-card ${isDone ? "is-done" : ""}" data-open-chapter="${ch.id}" type="button">
              <div class="chapter-day-box">
                <span class="chapter-code">${ch.id}</span>
                <span class="chapter-day">${esc(ch.level)}</span>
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
    const cpBtn = document.getElementById("copy-progress-btn");
    if (cpBtn) {
      cpBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(buildProgressBlock()).then(() => {
          toast("VOORTGANG-blok gekopieerd! Plak hem in elke AI-sessie.");
        }).catch(() => {
          toast("Kopiëren mislukt — open je browser-klembord.");
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     VIEW 1B: LESSON (STRENGE POPPER-VOLGORDE: VOORSPELLING VÓÓR EXPERIMENT!)
     ------------------------------------------------------------------------ */
  function renderLesson(id) {
    const ch = DATA.chapters.find((x) => x.id === id);
    if (!ch) return renderRoute();

    const idx = DATA.chapters.findIndex((x) => x.id === id);
    const nextCh = DATA.chapters[idx + 1];
    const ans = state.answers[id] || { selected: null, note: "", checked: false };
    const sd = state.selfDo[id] || { attempts: 0, selected: null, solved: false, revealed: false };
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
            ${isDone ? `<span class="chip chip-done">✓ Gehaald</span>` : ""}
          </div>
        </div>

        <!-- STAP 1: SITUATIE & SEMANTIC TREE -->
        <article class="lesson-hero">
          <img class="lesson-hero-img" src="${ch.image}" alt="${esc(ch.title)}" />
          <div class="lesson-hero-caption">Semantic Tree: <strong>${ch.stam.join(" · ")}</strong> · Rust op: ${esc(ch.dependsOn)}</div>
          <div class="lesson-hero-body">
            <div class="step-badge">Stap 1 · Situatie in de hal (${esc(ch.level)})</div>
            <h1>${esc(ch.title)}</h1>
            <p>${esc(ch.subtitle)}</p>
            <div class="story-box">${esc(ch.story)}</div>
          </div>
        </article>

        <!-- STAP 2: VOORSPELLING VÓÓR HET EXPERIMENT (POPPER!) -->
        <section class="step-card">
          <div class="step-header">
            <div>
              <div class="step-badge">Stap 2 · Jouw Voorspelling (Popper — vóór je het experiment ziet!)</div>
              <h2>Wat voorspel jij op gevoel?</h2>
            </div>
          </div>
          <p style="color:var(--ink);font-weight:600;">${esc(ch.conjectureQuestion)}</p>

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
            Waarom denk je dit? (1 zin in eigen woorden — Deutsch):
          </label>
          <textarea id="popper-note" class="note-input" placeholder="Bijv. 'Ik denk dit omdat...'" ${ans.checked ? "readonly" : ""}>${esc(ans.note)}</textarea>

          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;align-items:center;">
            ${!ans.checked ? `
              <button class="btn btn-primary" id="check-conjecture-btn" type="button">Leg voorspelling vast &amp; open experiment →</button>
            ` : `
              <button class="btn btn-sm" id="retry-conjecture-btn" type="button">Opnieuw voorspellen</button>
              ${!isCorrect ? `<button class="btn btn-sm" id="log-error-btn" type="button">+ Sla denkfout op in Foutenlog</button>` : ""}
            `}
          </div>
        </section>

        <!-- STAP 3 t/m 6: PAS ZICHTBAAR NA VOORSPELLING! -->
        ${ans.checked ? `
          <!-- STAP 3: EXPERIMENT (INTERACTIEVE SIMULATIE + AANNAMES + HANDBEREKENING) -->
          <section class="step-card">
            <div class="feedback-banner ${isCorrect ? "correct" : "wrong"}">
              ${isCorrect
                ? `<strong>Scherpe voorspelling!</strong> Test hem nu direct in de interactieve simulatie hieronder om te zien <em>waarom</em> dit klopt.`
                : `<strong>Waardevolle fout (Popper)!</strong> Jouw aanname botste met de werkelijkheid — precies zo ontstaat echte kennis. Test het nu zelf in de simulatie hieronder!`
              }
            </div>

            <div class="step-badge">Stap 3 · Experiment (Test jouw voorspelling)</div>
            <h2 style="margin-bottom:0.35rem;">${esc(ch.labTitle)}</h2>
            <p>${esc(ch.labInstruction)}</p>
            <div id="lesson-lab-mount" class="lab-stage"></div>

            <div style="margin-top:0.85rem;font-size:0.82rem;color:var(--ink-muted);display:grid;gap:0.4rem;">
              <div><strong>Handberekening (controle):</strong> ${esc(ch.handCalc)}</div>
              <div><strong>Aannames van dit model:</strong> ${esc(ch.assumptions)}</div>
            </div>
          </section>

          <!-- STAP 4: VERKLARING (DEUTSCH: BEELD -> WOORDEN -> FORMULE) -->
          <section class="step-card">
            <div class="step-badge">Stap 4 · De Verklaring (Deutsch: waarom werkt dit zo?)</div>
            <h2 style="margin-bottom:0.65rem;">Het onderliggende mechanisme</h2>
            <p style="color:var(--ink);font-size:0.98rem;">${esc(ch.explanationPlain)}</p>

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
              <summary>▸ ${esc(ch.mathTitle)} (pas openen als je het verhaal snapt)</summary>
              <div class="math-details-body">${esc(ch.mathBody)}</div>
            </details>
          </section>

          <!-- STAP 5: ZELF DOEN (2-POGINGEN HINT-SYSTEEM) + GELDVRAAG -->
          <section class="step-card">
            <div class="step-badge">Stap 5 · Zelf Doen (Nieuwe situatie — pas na 2 pogingen het antwoord)</div>
            <h2 style="margin-bottom:0.5rem;">Pas het principe zelf toe</h2>
            <p style="color:var(--ink);font-weight:600;">${esc(ch.selfDo.question)}</p>

            <div class="option-list">
              ${ch.selfDo.options.map((opt) => {
                let cls = "";
                if (sd.solved || sd.revealed) {
                  if (opt.correct) cls = "is-correct";
                  else if (sd.selected === opt.id) cls = "is-wrong";
                } else if (sd.selected === opt.id) {
                  cls = "selected";
                }
                return `
                  <button class="option-btn ${cls}" data-sd-opt="${opt.id}" type="button" ${(sd.solved || sd.revealed) ? "disabled" : ""}>
                    <span class="option-letter">${opt.id.toUpperCase()}</span>
                    <span>${esc(opt.text)}</span>
                  </button>
                `;
              }).join("")}
            </div>

            ${(!sd.solved && !sd.revealed) ? `
              <button class="btn btn-primary btn-sm" id="check-selfdo-btn" type="button">Controleer antwoord (Poging ${sd.attempts + 1} van 2)</button>
            ` : ""}

            ${(sd.attempts === 1 && !sd.solved) ? `
              <div class="feedback-banner wrong" style="margin-top:0.85rem;">
                <strong>Nog niet helemaal — denk nog één keer scherp na (Hint):</strong> ${esc(ch.selfDo.hint)}
              </div>
            ` : ""}

            ${sd.solved ? `
              <div class="feedback-banner correct" style="margin-top:0.85rem;">
                <strong>Uitstekend!</strong> ${esc(ch.selfDo.answer)}
              </div>
            ` : ""}

            ${sd.revealed ? `
              <div class="feedback-banner wrong" style="margin-top:0.85rem;">
                <strong>Na 2 pogingen — het juiste antwoord:</strong> ${esc(ch.selfDo.answer)}
              </div>
            ` : ""}

            <div style="margin-top:1.25rem;padding-top:1rem;border-top:1px solid var(--border);">
              <div class="step-badge" style="color:var(--green);">Ondernemers-Geldvraag (S3)</div>
              <p style="color:var(--ink);font-weight:600;margin:0.35rem 0 0.5rem;">${esc(ch.moneyQuestion)}</p>
              <details class="math-details" style="margin-top:0.35rem;">
                <summary>▸ Bekijk het ondernemers-antwoord (€)</summary>
                <div class="math-details-body">${esc(ch.moneyAnswer)}</div>
              </details>
            </div>
          </section>

          <!-- STAP 6: GRENZEN, VEILIGHEID, ECHTE WERELD & PETTEN -->
          <section class="step-card">
            <div class="step-badge">Stap 6 · Grenzen, Veiligheid &amp; Echte Wereld</div>
            <h2 style="margin-bottom:0.75rem;">Wanneer geldt dit NIET — en wat doe je in het echt?</h2>

            <div class="hats-grid" style="margin-bottom:1rem;">
              <div class="hat-card">
                <div class="hat-title" style="color:var(--blue);">Wanneer geldt het NIET?</div>
                <p style="font-size:0.88rem;color:var(--ink);margin:0;">${esc(ch.notValidWhen)}</p>
              </div>
              <div class="hat-card">
                <div class="hat-title" style="color:var(--red);">⚠ Veiligheid &amp; Bevoegdheid</div>
                <p style="font-size:0.88rem;color:var(--ink);margin:0;">${esc(ch.safetyNote)}</p>
              </div>
              <div class="hat-card">
                <div class="hat-title" style="color:var(--green);">Echte-wereld proef (thuis/hal)</div>
                <p style="font-size:0.88rem;color:var(--ink);margin:0;">${esc(ch.realWorldTest)}</p>
              </div>
            </div>

            <div class="hats-grid">
              ${ch.hats.map((h) => `
                <div class="hat-card">
                  <div class="hat-title">Rol: ${esc(h.hat)}</div>
                  <p style="font-size:0.88rem;color:var(--ink);margin:0;">${esc(h.action)}</p>
                </div>
              `).join("")}
            </div>

            <div style="margin-top:1.5rem;padding-top:1.15rem;border-top:1px solid var(--border);display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.75rem;align-items:center;">
              <button class="btn ${isDone ? "" : "btn-primary"}" id="complete-lesson-btn" type="button">
                ${isDone ? "✓ Niveau gehaald" : `Afronden (+€ ${ch.companyImpact.cash.toLocaleString("nl-NL")} bedrijfswaarde) ✓`}
              </button>
              ${nextCh ? `<button class="btn btn-primary" id="next-lesson-btn" type="button">Volgende: ${esc(nextCh.level)} →</button>` : ""}
            </div>
          </section>
        ` : `
          <div class="step-card" style="text-align:center;color:var(--ink-soft);border-style:dashed;">
            🔒 <strong>Popper-regel:</strong> Kies eerst jouw voorspelling in Stap 2 voordat de interactieve simulatie en uitleg ontgrendelen.
          </div>
        `}
      </div>
    `;
  }

  function completeChapter(ch) {
    if (!state.completed.includes(ch.id)) {
      state.completed.push(ch.id);
      state.company.cash += ch.companyImpact.cash || 0;
      state.company.reputation = Math.min(100, state.company.reputation + (ch.companyImpact.reputation || 0));
      state.company.orders += 1;
      saveState();
    }
  }

  function bindLessonEvents(id) {
    const ch = DATA.chapters.find((x) => x.id === id);
    if (!ch) return;

    const backBtn = document.getElementById("back-route-btn");
    if (backBtn) backBtn.addEventListener("click", () => navigate("route", null));

    if (!state.answers[id]) state.answers[id] = { selected: null, note: "", checked: false };
    if (!state.selfDo[id]) state.selfDo[id] = { attempts: 0, selected: null, solved: false, revealed: false };

    // Mount lab ONLY once conjecture is checked (Popper-first!)
    if (state.answers[id].checked) {
      const labMount = document.getElementById("lesson-lab-mount");
      window.HAL_LABS.mount(ch.labId, labMount);
    }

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
          toast("Kies eerst A, B of C — voorspel op gevoel vóór je het experiment ziet!");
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
          source: `${ch.id} / ${ch.stam[0]}`,
          stam: ch.stam[0],
          assumption: state.answers[id].note.trim() || (wrongOpt ? wrongOpt.text : "Verkeerde voorspelling"),
          reality: ch.explanationPlain.slice(0, 180) + "...",
          model: ch.hats[0] ? ch.hats[0].action : ch.title
        });
        saveState();
        toast("Denkfout opgeslagen in Popper's Foutenlog!");
        logErrBtn.disabled = true;
        logErrBtn.textContent = "✓ Opgeslagen";
      });
    }

    // Self-Do 2-attempt hint system
    document.querySelectorAll("[data-sd-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.selfDo[id].solved || state.selfDo[id].revealed) return;
        state.selfDo[id].selected = btn.dataset.sdOpt;
        saveState();
        document.querySelectorAll("[data-sd-opt]").forEach((b) => b.classList.toggle("selected", b === btn));
      });
    });

    const checkSdBtn = document.getElementById("check-selfdo-btn");
    if (checkSdBtn) {
      checkSdBtn.addEventListener("click", () => {
        const sd = state.selfDo[id];
        if (!sd.selected) {
          toast("Kies eerst een antwoord bij 'Zelf Doen'.");
          return;
        }
        const opt = ch.selfDo.options.find((o) => o.id === sd.selected);
        sd.attempts += 1;
        if (opt && opt.correct) {
          sd.solved = true;
          toast("Goed opgelost!");
        } else if (sd.attempts >= 2) {
          sd.revealed = true;
          toast("Na 2 pogingen zie je nu de uitwerking.");
        } else {
          toast("Nog niet goed — bekijk de hint voor poging 2!");
        }
        saveState();
        render();
      });
    }

    const compBtn = document.getElementById("complete-lesson-btn");
    if (compBtn) {
      compBtn.addEventListener("click", () => {
        completeChapter(ch);
        toast(`${ch.level} gehaald! Bedrijf gegroeid.`);
        render();
      });
    }

    const nextBtn = document.getElementById("next-lesson-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        completeChapter(ch);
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
        <div class="hero-kicker">Semantic Tree · 8 Tijdloze Fundamenten (Naval)</div>
        <h1 style="font-size:1.85rem;margin-bottom:0.4rem;">De Universele Stam (S1–S8)</h1>
        <p>Normen, software en machines veranderen elk decennium. Deze 8 wetten van fysica en economie veranderen nooit.</p>
      </div>
      <div class="card-grid">
        ${DATA.stam.map((s) => `
          <div class="info-card">
            <div>
              <span class="chip chip-open" style="margin-bottom:0.5rem;display:inline-block;">${s.id}</span>
              <h3 style="margin-bottom:0.4rem;">${esc(s.title)}</h3>
              <p style="font-size:0.9rem;">${esc(s.plain)}</p>
            </div>
            <button class="btn btn-sm" data-open-chapter="${s.chapterId}" type="button">Open les ${s.chapterId} →</button>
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
      <div style="margin-bottom:1.5rem;display:flex;justify-content:space-between;flex-wrap:wrap;gap:1rem;align-items:flex-end;">
        <div>
          <div class="hero-kicker">Karl Popper &amp; David Deutsch</div>
          <h1 style="font-size:1.85rem;margin-bottom:0.4rem;">Popper's Foutenlogboek</h1>
          <p>Elke regel is een moment waarop jouw intuïtie botste met de realiteit. Dit is je waardevolste leerinstrument.</p>
        </div>
        <button class="btn btn-sm" id="copy-err-progress" type="button">Kopieer VOORTGANG-blok</button>
      </div>

      ${state.errors.map((e) => `
        <div class="error-row-card">
          <div class="chip-row" style="margin:0;">
            <span class="chip chip-open">${esc(e.stam)}</span>
            <span class="chip">${esc(e.source)}</span>
            <span class="chip">${esc(e.date)}</span>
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

  function bindErrorsEvents() {
    const btn = document.getElementById("copy-err-progress");
    if (btn) {
      btn.addEventListener("click", () => {
        navigator.clipboard.writeText(buildProgressBlock()).then(() => toast("VOORTGANG-blok gekopieerd!"));
      });
    }
  }

  /* ------------------------------------------------------------------------
     VIEW 4: BEGRIPPEN VANAF 0
     ------------------------------------------------------------------------ */
  function renderGlossary() {
    return `
      <div style="margin-bottom:1.25rem;">
        <div class="hero-kicker">Geen jargon · 100% Gewone Mensentaal</div>
        <h1 style="font-size:1.85rem;margin-bottom:0.4rem;">Begrippen vanaf 0</h1>
        <p>Elk vakwoord, symbool en eenheid uitgelegd in begrijpelijk Nederlands.</p>
      </div>
      <input id="glossary-search" class="search-input" type="search" placeholder="Zoek een woord (bijv. millimeter, 7850, stijfheid, bottleneck)..." />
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
    if (state.view === "route" && state.activeChapterId && state.answers[state.activeChapterId]?.checked) {
      const ch = DATA.chapters.find((x) => x.id === state.activeChapterId);
      if (ch) window.HAL_LABS.mount(ch.labId, document.getElementById("lesson-lab-mount"));
    }
  });

  document.querySelectorAll("[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => navigate(btn.dataset.view, null));
  });

  render();
})();

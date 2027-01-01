/* ==========================================================================
   DE PRODUCTIEHAL — 10 Interactieve Animaties, Grafieken & Simulatoren
   Pure Canvas API · Theme-aware · Clean RAF Lifecycle Management
   ========================================================================== */

window.HAL_LABS = (function () {
  let activeRaf = null;

  function stopActiveLab() {
    if (activeRaf) {
      cancelAnimationFrame(activeRaf);
      activeRaf = null;
    }
  }

  function themeColors() {
    const s = getComputedStyle(document.documentElement);
    const get = (v, fb) => (s.getPropertyValue(v) || "").trim() || fb;
    return {
      bg: get("--bg", "#f6f4ef"),
      surface: get("--surface", "#ffffff"),
      border: get("--border", "#dfdbd0"),
      ink: get("--ink", "#15181c"),
      muted: get("--ink-muted", "#545b64"),
      accent: get("--accent", "#d95d1e"),
      blue: get("--blue", "#1e5f8a"),
      green: get("--green", "#15803d"),
      amber: get("--amber", "#b45309"),
      red: get("--red", "#b91c1c")
    };
  }

  function prepCanvas(canvas, heightPx) {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(240, rect.width || 320);
    const h = heightPx;
    canvas.style.height = h + "px";
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    return { ctx, w, h };
  }

  function mount(labId, container) {
    stopActiveLab();
    if (!container) return;
    const builders = {
      hallMap: mountHallMap,
      steelWeight: mountSteelWeight,
      lever: mountLever,
      crane: mountCrane,
      beam: mountBeam,
      factory: mountFactory,
      heat: mountHeat,
      steel: mountSteel,
      tolerance: mountTolerance,
      vibration: mountVibration,
      fluids: mountFluids,
      robot: mountRobot
    };
    const fn = builders[labId];
    if (fn) fn(container);
  }

  /* ------------------------------------------------------------------------
     N0 — INTERACTIEVE HAL-PLATTEGROND (WAARDE & GEVAREN)
     ------------------------------------------------------------------------ */
  function mountHallMap(el) {
    const zones = [
      { id: "in", name: "1. Staalopslag", cost: "−€ 1,20 / kg (cash uit!)", role: "Inkoop & Vakman", danger: "Omvallende staalpakketten en scherpe plaatranden (plet- en snijgevaar).", desc: "Ruw grijs staal komt binnen. Zolang het hier ligt, kost het alleen geld en vloerruimte." },
      { id: "cut", name: "2. Zagen & Snijden", cost: "Toegevoegde waarde start", role: "Vakman", danger: "Draaiende zaagbladen, rondvliegende vonken en knelgevaar.", desc: "Balken en platen worden op de millimeter nauwkeurig op maat gemaakt. Fouten hier verpesten de rest van de hal." },
      { id: "weld", name: "3. Lassen & Samenstellen", cost: "Meestal de BOTTLENECK!", role: "Vakman & Productieleider", danger: "UV-lasogen, giftige lasrook, brandgevaar en gloeiend heet staal.", desc: "Hier worden losse delen een echt product. Warmte trekt staal krom (Niveau 5) als je de volgorde niet snapt." },
      { id: "crane", name: "4. Bovenloopkraan", cost: "Verbindt de hele hal", role: "Vakman (Hijsbevoegd)", danger: "DODELIJK: NOOIT onder een hangende last lopen! Let op hijshoek (Niveau 2).", desc: "Verplaatst tonnen staal door de lucht. Eén geknapte ketting of vallende last legt je hele bedrijf stil." },
      { id: "out", name: "5. Verzending & Factuur", cost: "+€ 4 tot € 12 / kg (CASH IN!)", role: "Ondernemer & Directeur", danger: "Verkeerd geladen vrachtwagen of onbetaalde factuur (cashflow-gevaar).", desc: "Pas als het product goedgekeurd bij de klant staat én de factuur betaald is, heb je echt geld verdiend." }
    ];
    let active = zones[0];

    el.innerHTML = `
      <div class="lab-controls">
        <div class="lab-toggle-row" id="hm-btns">
          ${zones.map((z, i) => `<button type="button" class="toggle-chip ${i === 0 ? "active" : ""}" data-zone="${z.id}">${z.name}</button>`).join("")}
        </div>
      </div>
      <div class="lab-canvas-grid single">
        <div class="canvas-box">
          <div class="canvas-box-head"><span>Productiehal — Van vrachtwagen tot factuur</span><span class="mono" id="hm-cost">${active.cost}</span></div>
          <canvas id="hm-anim"></canvas>
        </div>
      </div>
      <div class="lab-readout-bar" id="hm-readout"></div>
    `;

    const costEl = el.querySelector("#hm-cost");
    const readout = el.querySelector("#hm-readout");
    const cAnim = el.querySelector("#hm-anim");

    el.querySelectorAll("[data-zone]").forEach((btn) => {
      btn.addEventListener("click", () => {
        active = zones.find((z) => z.id === btn.dataset.zone) || zones[0];
        el.querySelectorAll("[data-zone]").forEach((b) => b.classList.toggle("active", b === btn));
        draw();
      });
    });

    function draw() {
      const c = themeColors();
      costEl.textContent = active.cost;
      readout.innerHTML = `<div><strong>${active.name} (${active.role}):</strong> ${active.desc}<br/><span style="color:${c.red};font-weight:600;">⚠ Gevaar: ${active.danger}</span></div>`;

      const { ctx, w, h } = prepCanvas(cAnim, 185);
      // Outer hall walls
      ctx.strokeStyle = c.border; ctx.lineWidth = 2;
      ctx.strokeRect(12, 16, w - 24, h - 32);

      // Overhead crane rails (top & bottom)
      ctx.strokeStyle = active.id === "crane" ? c.red : c.amber;
      ctx.lineWidth = active.id === "crane" ? 4 : 2;
      ctx.beginPath(); ctx.moveTo(16, 30); ctx.lineTo(w - 16, 30); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(16, h - 30); ctx.lineTo(w - 16, h - 30); ctx.stroke();

      // Crane bridge beam
      const craneX = w * 0.52;
      ctx.fillStyle = active.id === "crane" ? c.red : c.amber;
      ctx.fillRect(craneX - 8, 28, 16, h - 56);

      // 4 floor stations
      const floorZones = [
        { id: "in", label: "1. OPSLAG", x: 26, y: 46, bw: (w - 92) * 0.22, bh: h - 92 },
        { id: "cut", label: "2. ZAGEN", x: 26 + (w - 92) * 0.25, y: 46, bw: (w - 92) * 0.22, bh: h - 92 },
        { id: "weld", label: "3. LASSEN", x: 26 + (w - 92) * 0.52, y: 46, bw: (w - 92) * 0.24, bh: h - 92 },
        { id: "out", label: "5. KLANT €", x: 26 + (w - 92) * 0.79, y: 46, bw: (w - 92) * 0.23, bh: h - 92 }
      ];

      floorZones.forEach((fz) => {
        const isSel = active.id === fz.id;
        ctx.fillStyle = isSel ? c.accent : c.surface;
        ctx.strokeStyle = isSel ? c.accent : c.border;
        ctx.lineWidth = isSel ? 2.5 : 1.5;
        ctx.fillRect(fz.x, fz.y, fz.bw, fz.bh);
        ctx.strokeRect(fz.x, fz.y, fz.bw, fz.bh);
        ctx.fillStyle = isSel ? "#fff" : c.ink;
        ctx.font = "bold 11px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(fz.label, fz.x + fz.bw / 2, fz.y + fz.bh / 2 + 4);
      });

      // Crane label
      ctx.fillStyle = active.id === "crane" ? c.red : c.amber;
      ctx.font = "bold 10px monospace";
      ctx.textAlign = "center";
      ctx.fillText("4. KRAAN", craneX, 24);
      ctx.textAlign = "left";
    }
    draw();
  }

  /* ------------------------------------------------------------------------
     N1 — STALEN PLAAT: AFMETINGEN, VOLUME, GEWICHT & STAALPRIJS (7.850 kg/m³)
     ------------------------------------------------------------------------ */
  function mountSteelWeight(el) {
    el.innerHTML = `
      <div class="lab-controls">
        <div class="lab-control">
          <label><span>Lengte (mm)</span><span class="mono" id="sw-l-val">2.000 mm</span></label>
          <input id="sw-l" type="range" min="500" max="3000" step="100" value="2000" />
        </div>
        <div class="lab-control">
          <label><span>Breedte (mm)</span><span class="mono" id="sw-b-val">1.000 mm</span></label>
          <input id="sw-b" type="range" min="300" max="1500" step="100" value="1000" />
        </div>
        <div class="lab-control">
          <label><span>Dikte (mm)</span><span class="mono" id="sw-d-val">10 mm</span></label>
          <input id="sw-d" type="range" min="2" max="30" step="1" value="10" />
        </div>
      </div>
      <div class="lab-canvas-grid">
        <div class="canvas-box">
          <div class="canvas-box-head"><span>Stalen plaat (7.850 kg/m³)</span><span class="mono" id="sw-kg">157,0 kg</span></div>
          <canvas id="sw-anim"></canvas>
        </div>
        <div class="canvas-box">
          <div class="canvas-box-head"><span>Gewicht vs. Arbo-tilgrens (23 kg)</span><span class="mono" id="sw-eur">€ 188 staal</span></div>
          <canvas id="sw-graph"></canvas>
        </div>
      </div>
      <div class="lab-readout-bar" id="sw-readout"></div>
    `;

    const sL = el.querySelector("#sw-l");
    const sB = el.querySelector("#sw-b");
    const sD = el.querySelector("#sw-d");
    const vL = el.querySelector("#sw-l-val");
    const vB = el.querySelector("#sw-b-val");
    const vD = el.querySelector("#sw-d-val");
    const kgEl = el.querySelector("#sw-kg");
    const eurEl = el.querySelector("#sw-eur");
    const readout = el.querySelector("#sw-readout");
    const cAnim = el.querySelector("#sw-anim");
    const cGraph = el.querySelector("#sw-graph");

    function draw() {
      const c = themeColors();
      const L = Number(sL.value);
      const B = Number(sB.value);
      const D = Number(sD.value);
      const area = (L / 1000) * (B / 1000);
      const vol = area * (D / 1000);
      const kg = vol * 7850;
      const eur = kg * 1.2;
      const handOk = kg <= 23;

      vL.textContent = `${L.toLocaleString("nl-NL")} mm`;
      vB.textContent = `${B.toLocaleString("nl-NL")} mm`;
      vD.textContent = `${D} mm`;
      kgEl.textContent = `${kg.toFixed(1).replace(".", ",")} kg`;
      kgEl.style.color = handOk ? c.green : c.red;
      eurEl.textContent = `€ ${Math.round(eur)} ruw staal`;

      readout.innerHTML = `<span>Oppervlakte: <strong>${area.toFixed(2).replace(".", ",")} m²</strong> · Gewicht: <strong style="color:${handOk ? c.green : c.red}">${kg.toFixed(1).replace(".", ",")} kg</strong> (${handOk ? "Met de hand te tillen" : "KRAAN / HEFTRUCK VERPLICHT!"}) · Ruw staal: <strong>€ ${Math.round(eur)}</strong></span>`;

      // Isometric-ish 3D steel plate drawing
      const { ctx, w, h } = prepCanvas(cAnim, 195);
      const pw = Math.min(w * 0.62, (L / 3000) * (w * 0.68) + 40);
      const ph = Math.min(82, (B / 1500) * 78 + 18);
      const pd = Math.max(4, (D / 30) * 28);
      const x0 = (w - pw) / 2 - 10;
      const y0 = (h - ph) / 2 - pd / 2;

      // Top face
      ctx.fillStyle = "#7b8794";
      ctx.beginPath();
      ctx.moveTo(x0, y0 + 18);
      ctx.lineTo(x0 + 26, y0);
      ctx.lineTo(x0 + 26 + pw, y0);
      ctx.lineTo(x0 + pw, y0 + 18);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = c.ink; ctx.lineWidth = 1.5; ctx.stroke();

      // Front thickness face
      ctx.fillStyle = "#52606d";
      ctx.fillRect(x0, y0 + 18, pw, pd);
      ctx.strokeRect(x0, y0 + 18, pw, pd);

      // Right side thickness face
      ctx.fillStyle = "#3e4c59";
      ctx.beginPath();
      ctx.moveTo(x0 + pw, y0 + 18);
      ctx.lineTo(x0 + 26 + pw, y0);
      ctx.lineTo(x0 + 26 + pw, y0 + pd);
      ctx.lineTo(x0 + pw, y0 + 18 + pd);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Dimension labels
      ctx.fillStyle = c.ink; ctx.font = "bold 11px monospace"; ctx.textAlign = "center";
      ctx.fillText(`${L} mm × ${B} mm × ${D} mm`, w / 2, h - 14);
      ctx.fillStyle = handOk ? c.green : c.red; ctx.font = "bold 13px monospace";
      ctx.fillText(`${kg.toFixed(1).replace(".", ",")} kg`, w / 2, 24);
      ctx.textAlign = "left";

      // Weight bar vs 23kg limit
      const g = prepCanvas(cGraph, 195);
      const maxK = Math.max(200, kg + 30);
      const padL = 16, padT = 26, padB = 28;
      const phG = g.h - padT - padB;

      const yLim = padT + phG - (23 / maxK) * phG;
      g.ctx.strokeStyle = c.green; g.ctx.setLineDash([4, 3]);
      g.ctx.beginPath(); g.ctx.moveTo(10, yLim); g.ctx.lineTo(g.w - 10, yLim); g.ctx.stroke();
      g.ctx.setLineDash([]);
      g.ctx.fillStyle = c.green; g.ctx.font = "11px monospace";
      g.ctx.fillText("Max hand 23 kg", 12, yLim - 5);

      const barH = (kg / maxK) * phG;
      g.ctx.fillStyle = handOk ? c.green : c.accent;
      g.ctx.fillRect(g.w / 2 - 28, padT + phG - barH, 56, barH);
      g.ctx.fillStyle = c.ink; g.ctx.font = "bold 12px monospace"; g.ctx.textAlign = "center";
      g.ctx.fillText(`${Math.round(kg)} kg`, g.w / 2, padT + phG - barH - 6);
      g.ctx.fillStyle = c.muted; g.ctx.font = "11px sans-serif";
      g.ctx.fillText("Jouw staalplaat", g.w / 2, g.h - 10);
      g.ctx.textAlign = "left";
    }

    sL.addEventListener("input", draw);
    sB.addEventListener("input", draw);
    sD.addEventListener("input", draw);
    draw();
  }

  /* ------------------------------------------------------------------------
     L0 — DE KOEVOET (HEFBOOM)
     ------------------------------------------------------------------------ */
  function mountLever(el) {
    el.innerHTML = `
      <div class="lab-controls">
        <div class="lab-control">
          <label><span>Positie steunpunt (afstand tot blok)</span><span class="mono" id="lv-dist-val">0,40 m</span></label>
          <input id="lv-dist" type="range" min="15" max="140" value="40" />
        </div>
      </div>
      <div class="lab-canvas-grid">
        <div class="canvas-box">
          <div class="canvas-box-head"><span>Koevoet (2,00 m) — Blok: 200 kg</span><span class="mono" id="lv-effort-lbl">50 kg</span></div>
          <canvas id="lv-anim"></canvas>
        </div>
        <div class="canvas-box">
          <div class="canvas-box-head"><span>Benodigde duwkracht (kg)</span><span class="mono">Kracht × Arm</span></div>
          <canvas id="lv-graph"></canvas>
        </div>
      </div>
      <div class="lab-readout-bar" id="lv-readout"></div>
    `;

    const slider = el.querySelector("#lv-dist");
    const distVal = el.querySelector("#lv-dist-val");
    const effortLbl = el.querySelector("#lv-effort-lbl");
    const readout = el.querySelector("#lv-readout");
    const cAnim = el.querySelector("#lv-anim");
    const cGraph = el.querySelector("#lv-graph");

    let t = 0;
    function draw() {
      t += 0.04;
      const c = themeColors();
      const loadArm = Number(slider.value) / 100; // 0.15m .. 1.40m
      const myArm = 2.0 - loadArm;
      const effort = (200 * loadArm) / myArm;
      const ratio = myArm / loadArm;

      distVal.textContent = `${loadArm.toFixed(2).replace(".", ",")} m`;
      effortLbl.textContent = `${Math.round(effort)} kg duwen`;
      readout.innerHTML = `<span>Jouw arm: <strong>${myArm.toFixed(2).replace(".", ",")} m</strong> (${ratio.toFixed(1).replace(".", ",")}× langer) → je duwt maar <strong>${Math.round(effort)} kg</strong> om 200 kg te tillen!</span>`;

      // Anim canvas
      const { ctx, w, h } = prepCanvas(cAnim, 210);
      const floorY = h - 24;
      ctx.strokeStyle = c.border;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(12, floorY); ctx.lineTo(w - 12, floorY); ctx.stroke();

      const barLeft = 36;
      const barRight = w - 36;
      const barLen = barRight - barLeft;
      const fulcX = barLeft + (loadArm / 2.0) * barLen;
      const fulcY = floorY - 34;

      // Gentle rocking animation
      const tilt = Math.sin(t) * 0.06;
      const leftY = fulcY - Math.sin(tilt) * (fulcX - barLeft);
      const rightY = fulcY + Math.sin(tilt) * (barRight - fulcX);

      // Fulcrum triangle
      ctx.fillStyle = c.amber;
      ctx.beginPath();
      ctx.moveTo(fulcX, fulcY);
      ctx.lineTo(fulcX - 15, floorY);
      ctx.lineTo(fulcX + 15, floorY);
      ctx.closePath();
      ctx.fill();

      // Steel crowbar
      ctx.strokeStyle = c.ink;
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(barLeft, leftY);
      ctx.lineTo(barRight, rightY);
      ctx.stroke();

      // 200 kg block on left
      ctx.fillStyle = c.blue;
      ctx.fillRect(barLeft - 20, leftY - 42, 46, 38);
      ctx.fillStyle = "#fff";
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("200 kg", barLeft + 3, leftY - 19);

      // Hand force arrow on right
      const arrowCol = effort <= 40 ? c.green : effort <= 90 ? c.amber : c.red;
      ctx.strokeStyle = arrowCol;
      ctx.fillStyle = arrowCol;
      ctx.lineWidth = 3;
      const arrowTop = rightY - 48;
      ctx.beginPath(); ctx.moveTo(barRight, arrowTop); ctx.lineTo(barRight, rightY - 8); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(barRight - 6, rightY - 16);
      ctx.lineTo(barRight + 6, rightY - 16);
      ctx.lineTo(barRight, rightY - 6);
      ctx.closePath(); ctx.fill();
      ctx.font = "bold 12px monospace";
      ctx.fillText(`${Math.round(effort)} kg`, barRight - 14, arrowTop - 6);
      ctx.textAlign = "left";

      // Graph canvas
      const g = prepCanvas(cGraph, 210);
      const padL = 36, padR = 12, padT = 16, padB = 26;
      const pw = g.w - padL - padR, ph = g.h - padT - padB;
      const maxE = 350;
      const xFor = (cm) => padL + ((cm - 15) / (140 - 15)) * pw;
      const yFor = (kg) => padT + ph - (Math.min(kg, maxE) / maxE) * ph;

      g.ctx.strokeStyle = c.border; g.ctx.lineWidth = 1;
      g.ctx.beginPath(); g.ctx.moveTo(padL, padT); g.ctx.lineTo(padL, padT + ph); g.ctx.lineTo(padL + pw, padT + ph); g.ctx.stroke();

      g.ctx.strokeStyle = c.accent; g.ctx.lineWidth = 2.5;
      g.ctx.beginPath();
      for (let cm = 15; cm <= 140; cm += 2) {
        const la = cm / 100;
        const ef = (200 * la) / (2.0 - la);
        const x = xFor(cm), y = yFor(ef);
        if (cm === 15) g.ctx.moveTo(x, y); else g.ctx.lineTo(x, y);
      }
      g.ctx.stroke();

      g.ctx.fillStyle = arrowCol;
      g.ctx.beginPath(); g.ctx.arc(xFor(Number(slider.value)), yFor(effort), 5.5, 0, Math.PI * 2); g.ctx.fill();

      g.ctx.fillStyle = c.muted; g.ctx.font = "11px monospace";
      g.ctx.fillText("0,15m", padL, g.h - 8);
      g.ctx.fillText("1,40m", padL + pw - 34, g.h - 8);
      g.ctx.fillText("350kg", 2, padT + 8);
      g.ctx.fillText("0", 20, padT + ph);

      activeRaf = requestAnimationFrame(draw);
    }
    draw();
  }

  /* ------------------------------------------------------------------------
     L1 — BOVENLOOPKRAAN & HIJSHOEK (S1)
     ------------------------------------------------------------------------ */
  function mountCrane(el) {
    el.innerHTML = `
      <div class="lab-controls">
        <div class="lab-control">
          <label><span>Kettinghoek t.o.v. de balk</span><span class="mono" id="cr-ang-val">75° (steil)</span></label>
          <input id="cr-ang" type="range" min="10" max="85" value="75" />
        </div>
      </div>
      <div class="lab-canvas-grid">
        <div class="canvas-box">
          <div class="canvas-box-head"><span>Balk: 1.000 kg · Max/ketting: 1.000 kg</span><span class="mono" id="cr-status">VEILIG</span></div>
          <canvas id="cr-anim"></canvas>
        </div>
        <div class="canvas-box">
          <div class="canvas-box-head"><span>Kracht per ketting vs. Hoek</span><span class="mono" id="cr-tens">518 kg</span></div>
          <canvas id="cr-graph"></canvas>
        </div>
      </div>
      <div class="lab-readout-bar" id="cr-readout"></div>
    `;

    const slider = el.querySelector("#cr-ang");
    const angVal = el.querySelector("#cr-ang-val");
    const statusEl = el.querySelector("#cr-status");
    const tensEl = el.querySelector("#cr-tens");
    const readout = el.querySelector("#cr-readout");
    const cAnim = el.querySelector("#cr-anim");
    const cGraph = el.querySelector("#cr-graph");

    let phase = 0, snapDrop = 0;
    function draw() {
      phase += 0.06;
      const c = themeColors();
      const deg = Number(slider.value);
      const rad = (deg * Math.PI) / 180;
      const tension = 500 / Math.sin(rad);
      const horiz = 500 / Math.tan(rad);
      const snapped = tension > 1000;
      if (snapped && snapDrop < 18) snapDrop += 2;
      if (!snapped) snapDrop = 0;

      angVal.textContent = `${deg}° (${deg >= 60 ? "steil" : deg >= 31 ? "schuin" : "GEVAARLIJK VLAK"})`;
      tensEl.textContent = `${Math.round(tension).toLocaleString("nl-NL")} kg`;
      statusEl.textContent = snapped ? "GEKNAPT!" : tension > 780 ? "OP HET RANDJE" : "VEILIG";
      statusEl.style.color = snapped ? c.red : tension > 780 ? c.amber : c.green;

      readout.innerHTML = snapped
        ? `<span style="color:${c.red};font-weight:600;">BOEM! Bij ${deg}° trekt elke ketting met ${Math.round(tension).toLocaleString("nl-NL")} kg (zijwaarts knijpen: ${Math.round(horiz).toLocaleString("nl-NL")} kg) — terwijl de balk nog steeds 1.000 kg weegt!</span>`
        : `<span>Omhoog per ketting: <strong>500 kg</strong> · Zijwaarts knijpen: <strong>${Math.round(horiz)} kg</strong> · Totale trekkracht: <strong>${Math.round(tension)} kg</strong></span>`;

      const { ctx, w, h } = prepCanvas(cAnim, 215);
      const cx = w / 2;
      const beamW = Math.min(w * 0.72, 250);
      const halfSpan = beamW * 0.42;
      const baseBeamY = h - 46;
      const beamY = baseBeamY + snapDrop;

      const idealRise = halfSpan * Math.tan(rad);
      const maxRise = baseBeamY - 34;
      const actualRise = Math.min(idealRise, maxRise);
      const visHalf = actualRise / Math.tan(rad);
      const hookY = baseBeamY - actualRise;

      ctx.strokeStyle = c.border; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(12, h - 10); ctx.lineTo(w - 12, h - 10); ctx.stroke();

      ctx.strokeStyle = c.muted; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, Math.max(12, hookY - 6)); ctx.stroke();
      ctx.fillStyle = c.amber; ctx.fillRect(cx - 10, Math.max(8, hookY - 12), 20, 12);

      const leftX = cx - visHalf, rightX = cx + visHalf;
      const col = snapped ? c.red : tension > 780 ? c.amber : c.green;
      const jit = !snapped && tension > 750 ? Math.sin(phase * 15) * 2 : 0;

      ctx.strokeStyle = col; ctx.lineWidth = 3.5;
      if (!snapped) {
        ctx.beginPath(); ctx.moveTo(cx, hookY); ctx.lineTo(leftX + jit, beamY); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx, hookY); ctx.lineTo(rightX - jit, beamY); ctx.stroke();

        // Scaled force arrows at left lug: Green = vertical 500 kg, Orange = horizontal squeezing
        const vLen = 36;
        const hLen = Math.min(82, (horiz / 500) * 36);
        // Vertical green arrow
        ctx.strokeStyle = c.green; ctx.fillStyle = c.green; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(leftX, beamY); ctx.lineTo(leftX, beamY - vLen); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(leftX - 4, beamY - vLen + 7); ctx.lineTo(leftX + 4, beamY - vLen + 7); ctx.lineTo(leftX, beamY - vLen); ctx.closePath(); ctx.fill();
        ctx.font = "bold 10px monospace"; ctx.fillText("500 kg ↑", leftX - 48, beamY - vLen + 4);

        // Horizontal orange arrow (inward squeeze!)
        ctx.strokeStyle = c.accent; ctx.fillStyle = c.accent; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(leftX, beamY - 2); ctx.lineTo(leftX + hLen, beamY - 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(leftX + hLen - 7, beamY - 6); ctx.lineTo(leftX + hLen - 7, beamY + 2); ctx.lineTo(leftX + hLen, beamY - 2); ctx.closePath(); ctx.fill();
        ctx.fillText(`${Math.round(horiz)} kg →`, leftX + 6, beamY - 10);
      } else {
        ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(cx, hookY); ctx.lineTo(cx - visHalf * 0.45, hookY + actualRise * 0.45); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx, hookY); ctx.lineTo(cx + visHalf * 0.45, hookY + actualRise * 0.45); ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.fillStyle = "#52606d"; ctx.fillRect(cx - beamW / 2, beamY, beamW, 24);
      ctx.fillStyle = "#7b8794"; ctx.fillRect(cx - beamW / 2, beamY, beamW, 4); ctx.fillRect(cx - beamW / 2, beamY + 20, beamW, 4);
      ctx.fillStyle = "#fff"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("STALEN BALK — 1.000 kg", cx, beamY + 16);
      if (snapped) {
        ctx.fillStyle = c.red; ctx.font = "bold 12px sans-serif";
        ctx.fillText("KETTING GEKNAPT (> 1.000 kg)", cx, hookY + actualRise * 0.52);
      }
      ctx.textAlign = "left";

      // Graph
      const g = prepCanvas(cGraph, 215);
      const padL = 36, padR = 10, padT = 14, padB = 24;
      const pw = g.w - padL - padR, ph = g.h - padT - padB;
      const xFor = (a) => padL + ((a - 10) / 75) * pw;
      const yFor = (t) => padT + ph - (Math.min(t, 2500) / 2500) * ph;

      g.ctx.strokeStyle = c.border; g.ctx.lineWidth = 1;
      g.ctx.beginPath(); g.ctx.moveTo(padL, padT); g.ctx.lineTo(padL, padT + ph); g.ctx.lineTo(padL + pw, padT + ph); g.ctx.stroke();

      const yLim = yFor(1000);
      g.ctx.strokeStyle = c.red; g.ctx.setLineDash([4, 3]);
      g.ctx.beginPath(); g.ctx.moveTo(padL, yLim); g.ctx.lineTo(padL + pw, yLim); g.ctx.stroke();
      g.ctx.setLineDash([]);
      g.ctx.fillStyle = c.red; g.ctx.font = "11px monospace";
      g.ctx.fillText("Limiet 1000 kg", padL + 4, yLim - 4);

      g.ctx.strokeStyle = c.blue; g.ctx.lineWidth = 2.5;
      g.ctx.beginPath();
      for (let a = 10; a <= 85; a++) {
        const x = xFor(a), y = yFor(500 / Math.sin((a * Math.PI) / 180));
        if (a === 10) g.ctx.moveTo(x, y); else g.ctx.lineTo(x, y);
      }
      g.ctx.stroke();

      g.ctx.fillStyle = col;
      g.ctx.beginPath(); g.ctx.arc(xFor(deg), yFor(tension), 5.5, 0, Math.PI * 2); g.ctx.fill();
      g.ctx.fillStyle = c.muted; g.ctx.font = "11px monospace";
      g.ctx.fillText("10°", padL, g.h - 6);
      g.ctx.fillText("30°", xFor(30) - 8, g.h - 6);
      g.ctx.fillText("85°", padL + pw - 20, g.h - 6);

      activeRaf = requestAnimationFrame(draw);
    }
    draw();
  }

  /* ------------------------------------------------------------------------
     L2 — DOORBUIGEN VS. BREKEN (S2)
     ------------------------------------------------------------------------ */
  function mountBeam(el) {
    el.innerHTML = `
      <div class="lab-controls">
        <div class="lab-toggle-row">
          <button type="button" class="toggle-chip active" data-steel="S235">S235 (standaard)</button>
          <button type="button" class="toggle-chip" data-steel="S355">S355 (50% sterker & duurder)</button>
        </div>
        <div class="lab-control">
          <label><span>Balkhoogte (h)</span><span class="mono" id="bm-h-val">200 mm</span></label>
          <input id="bm-h" type="range" min="140" max="320" step="20" value="200" />
        </div>
        <div class="lab-control">
          <label><span>Overspanning (L)</span><span class="mono" id="bm-l-val">6,0 m</span></label>
          <input id="bm-l" type="range" min="30" max="70" step="5" value="60" />
        </div>
      </div>
      <div class="lab-canvas-grid">
        <div class="canvas-box">
          <div class="canvas-box-head"><span>Balk onder machine-last (max toegestaan: 12 mm)</span><span class="mono" id="bm-def">28,0 mm</span></div>
          <canvas id="bm-anim"></canvas>
        </div>
        <div class="canvas-box">
          <div class="canvas-box-head"><span>Vergelijking doorbuiging (mm)</span><span class="mono">Lager = stijver</span></div>
          <canvas id="bm-graph"></canvas>
        </div>
      </div>
      <div class="lab-readout-bar" id="bm-readout"></div>
    `;

    let steel = "S235";
    const hSlider = el.querySelector("#bm-h");
    const lSlider = el.querySelector("#bm-l");
    const hVal = el.querySelector("#bm-h-val");
    const lVal = el.querySelector("#bm-l-val");
    const defEl = el.querySelector("#bm-def");
    const readout = el.querySelector("#bm-readout");
    const cAnim = el.querySelector("#bm-anim");
    const cGraph = el.querySelector("#bm-graph");

    el.querySelectorAll("[data-steel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        steel = btn.dataset.steel;
        el.querySelectorAll("[data-steel]").forEach((b) => b.classList.toggle("active", b === btn));
        draw();
      });
    });

    function calcDef(hMm, lM) {
      // Base: h=200mm, L=6m => 28 mm. Scales with (L/6)^3 / (h/200)^3
      return 28 * Math.pow(lM / 6, 3) / Math.pow(hMm / 200, 3);
    }

    function draw() {
      const c = themeColors();
      const hMm = Number(hSlider.value);
      const lM = Number(lSlider.value) / 10;
      const d = calcDef(hMm, lM);
      const ok = d <= 12;

      hVal.textContent = `${hMm} mm`;
      lVal.textContent = `${lM.toFixed(1).replace(".", ",")} m`;
      defEl.textContent = `${d.toFixed(1).replace(".", ",")} mm`;
      defEl.style.color = ok ? c.green : c.red;

      readout.innerHTML = `<span>Staal: <strong>${steel}</strong> (E = 210 GPa, exact gelijk!) · Doorbuiging: <strong style="color:${ok ? c.green : c.red}">${d.toFixed(1).replace(".", ",")} mm</strong> ${ok ? "— GOEDGEKEURD (≤ 12 mm)" : "— TE VEEL DOORBUIGING (> 12 mm)"}</span>`;

      const { ctx, w, h } = prepCanvas(cAnim, 200);
      const pad = 28;
      const y0 = 78;
      const bendPx = Math.min(75, d * 1.6);

      // Supports
      ctx.fillStyle = c.muted;
      ctx.beginPath(); ctx.moveTo(pad, y0 + 10); ctx.lineTo(pad - 12, y0 + 34); ctx.lineTo(pad + 12, y0 + 34); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(w - pad, y0 + 10); ctx.lineTo(w - pad - 12, y0 + 34); ctx.lineTo(w - pad + 12, y0 + 34); ctx.closePath(); ctx.fill();

      // Dashed straight reference
      ctx.strokeStyle = c.border; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(pad, y0); ctx.lineTo(w - pad, y0); ctx.stroke();
      ctx.setLineDash([]);

      // Bent beam
      ctx.strokeStyle = ok ? c.green : c.red;
      ctx.lineWidth = Math.max(6, (hMm / 200) * 11);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(pad, y0);
      ctx.quadraticCurveTo(w / 2, y0 + bendPx * 1.5, w - pad, y0);
      ctx.stroke();

      // Machine weight arrow
      const midY = y0 + bendPx * 0.75;
      ctx.fillStyle = c.blue;
      ctx.fillRect(w / 2 - 22, midY - 40, 44, 24);
      ctx.fillStyle = "#fff"; ctx.font = "bold 10px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("LAST", w / 2, midY - 24);
      ctx.fillStyle = ok ? c.green : c.red; ctx.font = "bold 12px monospace";
      ctx.fillText(`↓ ${d.toFixed(1).replace(".", ",")} mm`, w / 2, midY + 26);
      ctx.textAlign = "left";

      // Bar graph comparing S235 vs S355 vs Current
      const g = prepCanvas(cGraph, 200);
      const bars = [
        { label: "S235 (200mm)", val: 28, col: c.muted },
        { label: "S355 (200mm)", val: 28, col: c.amber },
        { label: `Jouw balk`, val: d, col: ok ? c.green : c.red }
      ];
      const maxV = Math.max(35, d + 4);
      const padL = 16, padB = 30, padT = 22;
      const bw = (g.w - 40) / 3 - 14;
      const ph = g.h - padB - padT;

      // 12mm limit line
      const yLim = padT + ph - (12 / maxV) * ph;
      g.ctx.strokeStyle = c.green; g.ctx.setLineDash([4, 3]);
      g.ctx.beginPath(); g.ctx.moveTo(10, yLim); g.ctx.lineTo(g.w - 10, yLim); g.ctx.stroke();
      g.ctx.setLineDash([]);
      g.ctx.fillStyle = c.green; g.ctx.font = "11px monospace";
      g.ctx.fillText("Max 12 mm", 12, yLim - 4);

      bars.forEach((b, i) => {
        const x = padL + i * (bw + 16);
        const bh = Math.min(ph, (b.val / maxV) * ph);
        const y = padT + ph - bh;
        g.ctx.fillStyle = b.col;
        g.ctx.fillRect(x, y, bw, bh);
        g.ctx.fillStyle = c.ink; g.ctx.font = "bold 11px monospace"; g.ctx.textAlign = "center";
        g.ctx.fillText(`${b.val.toFixed(1)}`, x + bw / 2, y - 5);
        g.ctx.fillStyle = c.muted; g.ctx.font = "10px sans-serif";
        g.ctx.fillText(b.label, x + bw / 2, g.h - 10);
      });
      g.ctx.textAlign = "left";
    }

    hSlider.addEventListener("input", draw);
    lSlider.addEventListener("input", draw);
    draw();
  }

  /* ------------------------------------------------------------------------
     L3 — BOTTLENECK HAL-FLOW & CASHFLOW (S3)
     ------------------------------------------------------------------------ */
  function mountFactory(el) {
    el.innerHTML = `
      <div class="lab-controls">
        <div class="lab-control">
          <label><span>Snelheid Lasersnijder</span><span class="mono" id="fc-las-val">6 / dag</span></label>
          <input id="fc-las" type="range" min="3" max="12" value="6" />
        </div>
        <div class="lab-control">
          <label><span>Snelheid Lassers (Bottleneck!)</span><span class="mono" id="fc-wel-val">4 / dag</span></label>
          <input id="fc-wel" type="range" min="2" max="10" value="4" />
        </div>
        <div class="lab-control">
          <label><span>Klant betaalt na</span><span class="mono" id="fc-pay-val">90 dagen</span></label>
          <input id="fc-pay" type="range" min="15" max="120" step="15" value="90" />
        </div>
      </div>
      <div class="lab-canvas-grid">
        <div class="canvas-box">
          <div class="canvas-box-head"><span>Hal-Flow: Laser → Lassers → Verzending</span><span class="mono" id="fc-out">4 frames/dag</span></div>
          <canvas id="fc-anim"></canvas>
        </div>
        <div class="canvas-box">
          <div class="canvas-box-head"><span>Bankrekening (Cash) vs. Winst op papier</span><span class="mono" id="fc-cash"></span></div>
          <canvas id="fc-graph"></canvas>
        </div>
      </div>
      <div class="lab-readout-bar" id="fc-readout"></div>
    `;

    const sLas = el.querySelector("#fc-las");
    const sWel = el.querySelector("#fc-wel");
    const sPay = el.querySelector("#fc-pay");
    const vLas = el.querySelector("#fc-las-val");
    const vWel = el.querySelector("#fc-wel-val");
    const vPay = el.querySelector("#fc-pay-val");
    const outEl = el.querySelector("#fc-out");
    const cashEl = el.querySelector("#fc-cash");
    const readout = el.querySelector("#fc-readout");
    const cAnim = el.querySelector("#fc-anim");
    const cGraph = el.querySelector("#fc-graph");

    let tick = 0;
    function draw() {
      tick += 0.04;
      const c = themeColors();
      const las = Number(sLas.value);
      const wel = Number(sWel.value);
      const payDays = Number(sPay.value);
      const throughput = Math.min(las, wel);
      const wipQueue = Math.max(0, (las - wel) * 4);

      vLas.textContent = `${las} / dag`;
      vWel.textContent = `${wel} / dag`;
      vPay.textContent = `${payDays} dagen`;
      outEl.textContent = `${throughput} frames/dag`;

      // Cashflow gap
      const monthlyProfit = throughput * 4000; // €4k profit per unit/day scale
      const cashDip = 40000 - ((payDays - 15) / 30) * (throughput * 14000);
      cashEl.textContent = cashDip < 0 ? `€ ${Math.round(cashDip / 1000)}k (ROOD!)` : `+€ ${Math.round(cashDip / 1000)}k`;
      cashEl.style.color = cashDip < 0 ? c.red : c.green;

      readout.innerHTML = `<span>Omzet wordt 100% bepaald door <strong>${wel <= las ? "de Lassers" : "de Laser"}</strong> (${throughput}/dag). ${wipQueue > 0 ? `Voorraadstapel (WIP) voor de lassers: <strong style="color:${c.amber}">${wipQueue} frames dood geld!</strong>` : `<strong style="color:${c.green}">Geen opstapeling!</strong>`}</span>`;

      // Factory Flow Canvas
      const { ctx, w, h } = prepCanvas(cAnim, 200);
      const stY = 85;
      const boxes = [
        { x: 18, label: "LASER", cap: las, bn: las < wel },
        { x: w / 2 - 42, label: "LASSERS", cap: wel, bn: wel <= las },
        { x: w - 102, label: "KLANT €", cap: throughput, bn: false }
      ];

      // Conveyor line
      ctx.strokeStyle = c.border; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(50, stY + 25); ctx.lineTo(w - 50, stY + 25); ctx.stroke();

      // Moving dots
      const p1 = (tick * las * 0.12) % 1;
      const p2 = (tick * throughput * 0.12) % 1;
      ctx.fillStyle = c.blue;
      ctx.beginPath(); ctx.arc(102 + p1 * (boxes[1].x - 108), stY + 25, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = c.green;
      ctx.beginPath(); ctx.arc(boxes[1].x + 88 + p2 * (boxes[2].x - boxes[1].x - 94), stY + 25, 6, 0, Math.PI * 2); ctx.fill();

      // WIP pile before welding
      if (wipQueue > 0) {
        const pile = Math.min(10, Math.ceil(wipQueue / 2));
        for (let i = 0; i < pile; i++) {
          ctx.fillStyle = c.amber;
          ctx.fillRect(boxes[1].x - 24, stY + 12 - i * 7, 16, 5);
        }
        ctx.fillStyle = c.amber; ctx.font = "bold 10px monospace";
        ctx.fillText(`WIP`, boxes[1].x - 26, stY + 42);
      }

      boxes.forEach((b) => {
        ctx.fillStyle = b.bn ? c.accent : c.surface;
        ctx.strokeStyle = b.bn ? c.accent : c.border;
        ctx.lineWidth = 2;
        ctx.fillRect(b.x, stY, 84, 50);
        ctx.strokeRect(b.x, stY, 84, 50);
        ctx.fillStyle = b.bn ? "#fff" : c.ink;
        ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center";
        ctx.fillText(b.label, b.x + 42, stY + 21);
        ctx.font = "11px monospace";
        ctx.fillText(`${b.cap}/dag`, b.x + 42, stY + 38);
      });
      ctx.textAlign = "left";

      // Cash vs Profit Graph (6 months)
      const g = prepCanvas(cGraph, 200);
      const padL = 34, padR = 12, padT = 20, padB = 24;
      const pw = g.w - padL - padR, ph = g.h - padT - padB;
      const zeroY = padT + ph * 0.62;

      g.ctx.strokeStyle = c.border; g.ctx.lineWidth = 1;
      g.ctx.beginPath(); g.ctx.moveTo(padL, zeroY); g.ctx.lineTo(padL + pw, zeroY); g.ctx.stroke();
      g.ctx.fillStyle = c.muted; g.ctx.font = "10px monospace";
      g.ctx.fillText("€ 0", 6, zeroY + 4);

      // Profit line (always rising)
      g.ctx.strokeStyle = c.green; g.ctx.lineWidth = 2.5;
      g.ctx.beginPath();
      for (let m = 0; m <= 6; m++) {
        const x = padL + (m / 6) * pw;
        const y = zeroY - (m / 6) * (ph * 0.52);
        if (m === 0) g.ctx.moveTo(x, y); else g.ctx.lineTo(x, y);
      }
      g.ctx.stroke();

      // Cash line (dips when payDays is high)
      g.ctx.strokeStyle = cashDip < 0 ? c.red : c.blue; g.ctx.lineWidth = 2.5;
      g.ctx.beginPath();
      for (let m = 0; m <= 6; m++) {
        const x = padL + (m / 6) * pw;
        const lagFactor = (payDays - 15) / 105;
        const cashVal = m === 0 ? 0.15 : m < 3 ? 0.15 - lagFactor * 0.55 * (m / 2) : 0.15 - lagFactor * 0.55 + (m - 2) * 0.14;
        const y = zeroY - cashVal * ph;
        if (m === 0) g.ctx.moveTo(x, y); else g.ctx.lineTo(x, y);
      }
      g.ctx.stroke();

      g.ctx.fillStyle = c.green; g.ctx.font = "11px sans-serif";
      g.ctx.fillText("— Winst (papier)", padL + 4, padT);
      g.ctx.fillStyle = cashDip < 0 ? c.red : c.blue;
      g.ctx.fillText("— Cash (bank)", padL + 108, padT);

      activeRaf = requestAnimationFrame(draw);
    }
    draw();
  }

  /* ------------------------------------------------------------------------
     L4 — WARMSTOKEN, STUIKEN & KRIMP (S4)
     ------------------------------------------------------------------------ */
  function mountHeat(el) {
    el.innerHTML = `
      <div class="lab-controls">
        <div class="lab-toggle-row">
          <button type="button" class="toggle-chip active" data-step="0">1. Koud &amp; Recht</button>
          <button type="button" class="toggle-chip" data-step="1">2. Bovenkant Roodheet (600 °C)</button>
          <button type="button" class="toggle-chip" data-step="2">3. Afgekoeld (Blijvend HOL!)</button>
        </div>
      </div>
      <div class="lab-canvas-grid single">
        <div class="canvas-box">
          <div class="canvas-box-head"><span>Stalen balk (6 meter) — Eenzijdig warmstoken</span><span class="mono" id="ht-state">Stap 1 / 3</span></div>
          <canvas id="ht-anim"></canvas>
        </div>
      </div>
      <div class="lab-readout-bar" id="ht-readout"></div>
    `;

    let step = 0;
    const stateEl = el.querySelector("#ht-state");
    const readout = el.querySelector("#ht-readout");
    const cAnim = el.querySelector("#ht-anim");

    el.querySelectorAll("[data-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        step = Number(btn.dataset.step);
        el.querySelectorAll("[data-step]").forEach((b) => b.classList.toggle("active", b === btn));
        draw();
      });
    });

    function draw() {
      const c = themeColors();
      stateEl.textContent = `Stap ${step + 1} / 3`;
      const msgs = [
        "De balk is koud (20 °C) en kaarsrecht. Alle staalvezels hebben hun normale lengte.",
        "De bovenkant wordt roodheet en WIL uitzetten — maar het koude staal eronder blokkeert dat! De zachte rode zone wordt in elkaar gedrukt (stuiken).",
        "De balk koelt af. De ingedrukte bovenkant krimpt nu nóg verder en wordt KORT → de balk trekt blijvend HOL (uiteinden omhoog)!"
      ];
      readout.innerHTML = `<span>${msgs[step]}</span>`;

      const { ctx, w, h } = prepCanvas(cAnim, 200);
      const pad = 42, midX = w / 2, baseY = 108;

      // Dashed straight reference
      ctx.strokeStyle = c.border; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(pad, baseY); ctx.lineTo(w - pad, baseY); ctx.stroke();
      ctx.setLineDash([]);

      const curveOffset = step === 0 ? 0 : step === 1 ? -10 : 38; // step 2 bends ends UP (hollow top)

      ctx.strokeStyle = "#52606d";
      ctx.lineWidth = 28;
      ctx.lineCap = "butt";
      ctx.beginPath();
      ctx.moveTo(pad, baseY - curveOffset * 0.6);
      ctx.quadraticCurveTo(midX, baseY + curveOffset * 0.8, w - pad, baseY - curveOffset * 0.6);
      ctx.stroke();

      if (step === 1) {
        // Glowing red heated wedge on top
        const grad = ctx.createRadialGradient(midX, baseY - 12, 4, midX, baseY - 12, 46);
        grad.addColorStop(0, "#ff4d00");
        grad.addColorStop(1, "rgba(255,77,0,0)");
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(midX, baseY - 12, 46, 0, Math.PI * 2); ctx.fill();

        // Squeeze arrows
        ctx.fillStyle = c.red; ctx.font = "bold 12px sans-serif"; ctx.textAlign = "center";
        ctx.fillText("→ STUIKEN (ingedrukt!) ←", midX, baseY - 46);
      } else if (step === 2) {
        ctx.fillStyle = c.accent; ctx.font = "bold 12px sans-serif"; ctx.textAlign = "center";
        ctx.fillText("Bovenkant KORT → Balk trekt HOL!", midX, baseY - 46);
      }
      ctx.textAlign = "left";
    }
    draw();
  }

  /* ------------------------------------------------------------------------
     L5 — STAAL AFKOELSNELHEID & MARTENSIET (S5)
     ------------------------------------------------------------------------ */
  function mountSteel(el) {
    el.innerHTML = `
      <div class="lab-controls">
        <div class="lab-control">
          <label><span>Afkoelsnelheid na het lassen</span><span class="mono" id="st-spd-val">Langzaam (voorverwarmd)</span></label>
          <input id="st-spd" type="range" min="1" max="100" value="25" />
        </div>
      </div>
      <div class="lab-canvas-grid single">
        <div class="canvas-box">
          <div class="canvas-box-head"><span>Microstructuur naast de las (HAZ)</span><span class="mono" id="st-struct">Ferriet + Perliet (TAAI)</span></div>
          <canvas id="st-anim"></canvas>
        </div>
      </div>
      <div class="lab-readout-bar" id="st-readout"></div>
    `;

    const slider = el.querySelector("#st-spd");
    const spdVal = el.querySelector("#st-spd-val");
    const structEl = el.querySelector("#st-struct");
    const readout = el.querySelector("#st-readout");
    const cAnim = el.querySelector("#st-anim");

    function draw() {
      const c = themeColors();
      const v = Number(slider.value);
      const brittle = v > 65;

      spdVal.textContent = brittle ? "EXTREEM SNEL (koud dik staal)" : v > 40 ? "Matig snel" : "Langzaam (voorverwarmd)";
      structEl.textContent = brittle ? "MARTENSIET (GLASBROS!)" : "Ferriet + Perliet (TAAI)";
      structEl.style.color = brittle ? c.red : c.green;

      readout.innerHTML = brittle
        ? `<span style="color:${c.red};font-weight:600;">GEVAAR: Te snelle afkoeling vormt naaldvormig martensiet. In combinatie met vocht (waterstof) knapt de las 24 uur later spontaan!</span>`
        : `<span style="color:${c.green};font-weight:600;">VEILIG: Door langzaam afkoelen (voorverwarmen) blijven de kristallen rond en taai. Staal waarschuwt door te buigen voordat het breekt.</span>`;

      const { ctx, w, h } = prepCanvas(cAnim, 185);
      // Draw steel cross-section grains
      for (let i = 0; i < 48; i++) {
        const x = ((i * 73) % (w - 40)) + 20;
        const y = ((i * 41) % (h - 36)) + 18;
        if (!brittle) {
          ctx.fillStyle = i % 2 === 0 ? c.blue : c.green;
          ctx.globalAlpha = 0.28;
          ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 1;
          ctx.strokeStyle = c.border; ctx.lineWidth = 1;
          ctx.stroke();
        } else {
          ctx.strokeStyle = c.red; ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x - 14, y - 8); ctx.lineTo(x + 14, y + 10);
          ctx.moveTo(x + 10, y - 12); ctx.lineTo(x - 10, y + 12);
          ctx.stroke();
        }
      }

      if (brittle) {
        // Jagged delayed hydrogen crack
        ctx.strokeStyle = c.ink; ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.48, 8);
        ctx.lineTo(w * 0.51, 55);
        ctx.lineTo(w * 0.46, 105);
        ctx.lineTo(w * 0.53, 155);
        ctx.lineTo(w * 0.49, h - 8);
        ctx.stroke();
        ctx.fillStyle = c.red; ctx.font = "bold 12px sans-serif";
        ctx.fillText("← WATERSTOFSCHEUR (24u later)", w * 0.55, h / 2);
      }
    }
    slider.addEventListener("input", draw);
    draw();
  }

  /* ------------------------------------------------------------------------
     L6 — TOLERANTIE STACK-UP & TEMPERATUUR (S6)
     ------------------------------------------------------------------------ */
  function mountTolerance(el) {
    el.innerHTML = `
      <div class="lab-controls">
        <div class="lab-control">
          <label><span>Afwijking per deel (5 delen)</span><span class="mono" id="tl-err-val">+0,5 mm</span></label>
          <input id="tl-err" type="range" min="-5" max="5" step="1" value="5" />
        </div>
        <div class="lab-control">
          <label><span>Temperatuurverschil (hal vs. zomer)</span><span class="mono" id="tl-tmp-val">+20 °C</span></label>
          <input id="tl-tmp" type="range" min="0" max="30" step="2" value="20" />
        </div>
      </div>
      <div class="lab-canvas-grid single">
        <div class="canvas-box">
          <div class="canvas-box-head"><span>5 secties van 2.000 mm in een gat van 10.000 mm</span><span class="mono" id="tl-tot">+4,9 mm</span></div>
          <canvas id="tl-anim"></canvas>
        </div>
      </div>
      <div class="lab-readout-bar" id="tl-readout"></div>
    `;

    const sErr = el.querySelector("#tl-err");
    const sTmp = el.querySelector("#tl-tmp");
    const vErr = el.querySelector("#tl-err-val");
    const vTmp = el.querySelector("#tl-tmp-val");
    const totEl = el.querySelector("#tl-tot");
    const readout = el.querySelector("#tl-readout");
    const cAnim = el.querySelector("#tl-anim");

    function draw() {
      const c = themeColors();
      const errMm = Number(sErr.value) / 10;
      const dT = Number(sTmp.value);
      const stack = 5 * errMm;
      const therm = 0.000012 * 10000 * dT;
      const total = stack + therm;
      const fits = total <= 0.8;

      vErr.textContent = `${errMm >= 0 ? "+" : ""}${errMm.toFixed(1).replace(".", ",")} mm`;
      vTmp.textContent = `+${dT} °C`;
      totEl.textContent = `${total >= 0 ? "+" : ""}${total.toFixed(1).replace(".", ",")} mm`;
      totEl.style.color = fits ? c.green : c.red;

      readout.innerHTML = `<span>5× zaagfout: <strong>${stack.toFixed(1).replace(".", ",")} mm</strong> + temperatuur: <strong>+${therm.toFixed(1).replace(".", ",")} mm</strong> = <strong style="color:${fits ? c.green : c.red}">${total.toFixed(1).replace(".", ",")} mm</strong> ${fits ? "(Past!)" : "(LOOPT VAST OP BOUWPLAATS!)"}</span>`;

      const { ctx, w, h } = prepCanvas(cAnim, 170);
      const leftWall = 30, rightWall = w - 42;
      const gapW = rightWall - leftWall;
      const basePartW = gapW / 5;
      const extraPx = total * 7; // exaggerated visually

      // Concrete anchor walls
      ctx.fillStyle = c.muted;
      ctx.fillRect(14, 30, 16, 110);
      ctx.fillRect(rightWall, 30, 16, 110);

      let curX = leftWall;
      for (let i = 0; i < 5; i++) {
        const pw = basePartW + extraPx / 5;
        ctx.fillStyle = i === 4 && !fits ? c.red : c.blue;
        ctx.fillRect(curX + 1, 58, pw - 2, 54);
        ctx.fillStyle = "#fff"; ctx.font = "bold 11px monospace"; ctx.textAlign = "center";
        ctx.fillText(`#${i + 1}`, curX + pw / 2, 89);
        curX += pw;
      }

      if (!fits) {
        ctx.fillStyle = c.red; ctx.font = "bold 12px sans-serif"; ctx.textAlign = "right";
        ctx.fillText("BOTST TEGEN ANKER!", rightWall - 6, 46);
      }
      ctx.textAlign = "left";
    }
    sErr.addEventListener("input", draw);
    sTmp.addEventListener("input", draw);
    draw();
  }

  /* ------------------------------------------------------------------------
     L7 — CNC CHATTER & RESONANTIE (S7)
     ------------------------------------------------------------------------ */
  function mountVibration(el) {
    el.innerHTML = `
      <div class="lab-controls">
        <div class="lab-control">
          <label><span>Toerental frees (Hz)</span><span class="mono" id="vb-rpm-val">50 Hz</span></label>
          <input id="vb-rpm" type="range" min="15" max="95" value="50" />
        </div>
        <div class="lab-toggle-row">
          <button type="button" class="toggle-chip active" data-stiff="1">Slappe lange frees (f₀ = 50 Hz)</button>
          <button type="button" class="toggle-chip" data-stiff="2">Korte stijve frees (f₀ = 82 Hz)</button>
        </div>
      </div>
      <div class="lab-canvas-grid">
        <div class="canvas-box">
          <div class="canvas-box-head"><span>Trilling van het werkstuk</span><span class="mono" id="vb-state">CHATTER!</span></div>
          <canvas id="vb-anim"></canvas>
        </div>
        <div class="canvas-box">
          <div class="canvas-box-head"><span>Resonantie-piek (f₀)</span><span class="mono">Amplitude</span></div>
          <canvas id="vb-graph"></canvas>
        </div>
      </div>
      <div class="lab-readout-bar" id="vb-readout"></div>
    `;

    let f0 = 50;
    const slider = el.querySelector("#vb-rpm");
    const rpmVal = el.querySelector("#vb-rpm-val");
    const stateEl = el.querySelector("#vb-state");
    const readout = el.querySelector("#vb-readout");
    const cAnim = el.querySelector("#vb-anim");
    const cGraph = el.querySelector("#vb-graph");

    el.querySelectorAll("[data-stiff]").forEach((btn) => {
      btn.addEventListener("click", () => {
        f0 = btn.dataset.stiff === "1" ? 50 : 82;
        el.querySelectorAll("[data-stiff]").forEach((b) => b.classList.toggle("active", b === btn));
      });
    });

    let t = 0;
    function ampAt(f, nat) {
      const d = (f - nat) / 7;
      return 1 / Math.sqrt(1 + d * d * 4);
    }

    function draw() {
      t += 0.18;
      const c = themeColors();
      const f = Number(slider.value);
      const amp = ampAt(f, f0);
      const bad = amp > 0.65;

      rpmVal.textContent = `${f} Hz`;
      stateEl.textContent = bad ? "GILLEN / CHATTER!" : "RUSTIG SNIJDEN";
      stateEl.style.color = bad ? c.red : c.green;
      readout.innerHTML = bad
        ? `<span style="color:${c.red};font-weight:600;">RESONANTIE! Jouw toerental (${f} Hz) zit bovenop de eigenfrequentie (${f0} Hz). De frees vreet zich kapot!</span>`
        : `<span style="color:${c.green};font-weight:600;">STABIEL: Buiten de resonantiepiek (${f0} Hz) snijdt de frees spiegelglad.</span>`;

      const { ctx, w, h } = prepCanvas(cAnim, 185);
      const yMid = h / 2;
      const dy = Math.sin(t * (f / 25)) * amp * 42;

      // Clamp on left
      ctx.fillStyle = c.muted; ctx.fillRect(16, yMid - 34, 24, 68);
      // Vibrating cantilever
      ctx.strokeStyle = bad ? c.red : c.green;
      ctx.lineWidth = 10; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(40, yMid);
      ctx.quadraticCurveTo(w * 0.55, yMid, w - 34, yMid + dy);
      ctx.stroke();

      // Resonance curve
      const g = prepCanvas(cGraph, 185);
      const padL = 26, padR = 12, padT = 16, padB = 22;
      const pw = g.w - padL - padR, ph = g.h - padT - padB;
      const xFor = (hz) => padL + ((hz - 15) / 80) * pw;
      const yFor = (a) => padT + ph - a * ph;

      g.ctx.strokeStyle = c.border; g.ctx.lineWidth = 1;
      g.ctx.beginPath(); g.ctx.moveTo(padL, padT + ph); g.ctx.lineTo(padL + pw, padT + ph); g.ctx.stroke();

      g.ctx.strokeStyle = c.blue; g.ctx.lineWidth = 2.5;
      g.ctx.beginPath();
      for (let hz = 15; hz <= 95; hz++) {
        const x = xFor(hz), y = yFor(ampAt(hz, f0));
        if (hz === 15) g.ctx.moveTo(x, y); else g.ctx.lineTo(x, y);
      }
      g.ctx.stroke();

      g.ctx.fillStyle = bad ? c.red : c.green;
      g.ctx.beginPath(); g.ctx.arc(xFor(f), yFor(amp), 5.5, 0, Math.PI * 2); g.ctx.fill();
      g.ctx.fillStyle = c.muted; g.ctx.font = "11px monospace";
      g.ctx.fillText(`f₀=${f0}Hz`, xFor(f0) - 22, padT + 10);

      activeRaf = requestAnimationFrame(draw);
    }
    draw();
  }

  /* ------------------------------------------------------------------------
     L8 — SCHIP & HALFVOLLE TANK (S8)
     ------------------------------------------------------------------------ */
  function mountFluids(el) {
    el.innerHTML = `
      <div class="lab-controls">
        <div class="lab-control">
          <label><span>Slagzij (kanteling schip)</span><span class="mono" id="fl-ang-val">15°</span></label>
          <input id="fl-ang" type="range" min="-25" max="25" value="15" />
        </div>
        <div class="lab-toggle-row">
          <button type="button" class="toggle-chip active" data-baffle="0">Brede open tank (GEVAARLIJK)</button>
          <button type="button" class="toggle-chip" data-baffle="1">Met middenschot (8× veiliger!)</button>
        </div>
      </div>
      <div class="lab-canvas-grid single">
        <div class="canvas-box">
          <div class="canvas-box-head"><span>Dwarsdoorsnede schip — Vrij vloeistofoppervlak</span><span class="mono" id="fl-risk">HOOG RISICO</span></div>
          <canvas id="fl-anim"></canvas>
        </div>
      </div>
      <div class="lab-readout-bar" id="fl-readout"></div>
    `;

    let baffle = false;
    const slider = el.querySelector("#fl-ang");
    const angVal = el.querySelector("#fl-ang-val");
    const riskEl = el.querySelector("#fl-risk");
    const readout = el.querySelector("#fl-readout");
    const cAnim = el.querySelector("#fl-anim");

    el.querySelectorAll("[data-baffle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        baffle = btn.dataset.baffle === "1";
        el.querySelectorAll("[data-baffle]").forEach((b) => b.classList.toggle("active", b === btn));
        draw();
      });
    });

    function draw() {
      const c = themeColors();
      const deg = Number(slider.value);
      const rad = (deg * Math.PI) / 180;
      angVal.textContent = `${deg}°`;
      riskEl.textContent = baffle ? "8× STABIELER (VEILIG)" : "KLOTSEND WATER (GEVAAR!)";
      riskEl.style.color = baffle ? c.green : c.red;

      readout.innerHTML = baffle
        ? `<span style="color:${c.green};font-weight:600;">Eén middenschot halveert de breedte b → het stabiliteitsverlies daalt met b³ (factor 8)!</span>`
        : `<span style="color:${c.red};font-weight:600;">Zonder schot stroomt al het water direct naar de lage kant en duwt het schip verder omver.</span>`;

      const { ctx, w, h } = prepCanvas(cAnim, 210);
      const cx = w / 2, cy = h / 2 + 12;

      // Sea level
      ctx.fillStyle = c.blue; ctx.globalAlpha = 0.14;
      ctx.fillRect(0, cy + 12, w, h - cy);
      ctx.globalAlpha = 1;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rad);

      // Ship hull
      ctx.strokeStyle = c.ink; ctx.lineWidth = 3; ctx.fillStyle = c.surface;
      ctx.beginPath();
      ctx.moveTo(-105, -36); ctx.lineTo(105, -36); ctx.lineTo(82, 42); ctx.lineTo(-82, 42); ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Tank walls
      ctx.strokeStyle = c.muted; ctx.lineWidth = 2;
      ctx.strokeRect(-72, -14, 144, 48);

      // Water inside tank (tilts opposite to hull so surface stays horizontal!)
      ctx.fillStyle = c.blue; ctx.globalAlpha = 0.65;
      if (!baffle) {
        const slope = Math.tan(-rad) * 72;
        ctx.beginPath();
        ctx.moveTo(-70, 10 - slope);
        ctx.lineTo(70, 10 + slope);
        ctx.lineTo(70, 33);
        ctx.lineTo(-70, 33);
        ctx.closePath(); ctx.fill();
      } else {
        const slope = Math.tan(-rad) * 34;
        // Left half
        ctx.beginPath();
        ctx.moveTo(-70, 10 - slope); ctx.lineTo(-1, 10 + slope); ctx.lineTo(-1, 33); ctx.lineTo(-70, 33); ctx.closePath(); ctx.fill();
        // Right half
        ctx.beginPath();
        ctx.moveTo(1, 10 - slope); ctx.lineTo(70, 10 + slope); ctx.lineTo(70, 33); ctx.lineTo(1, 33); ctx.closePath(); ctx.fill();
        // Center baffle wall
        ctx.globalAlpha = 1;
        ctx.strokeStyle = c.green; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(0, 34); ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    }
    slider.addEventListener("input", draw);
    draw();
  }

  /* ------------------------------------------------------------------------
     L9 — DE VERLEIDELIJKE LASROBOT ROI (S3 + S6)
     ------------------------------------------------------------------------ */
  function mountRobot(el) {
    el.innerHTML = `
      <div class="lab-controls">
        <div class="lab-control">
          <label><span>Seriegrootte per frame</span><span class="mono" id="rb-ser-val">3 stuks</span></label>
          <input id="rb-ser" type="range" min="1" max="50" value="3" />
        </div>
        <div class="lab-control">
          <label><span>Maatafwijking zetwerk (±mm)</span><span class="mono" id="rb-tol-val">±2,0 mm</span></label>
          <input id="rb-tol" type="range" min="2" max="25" value="20" />
        </div>
      </div>
      <div class="lab-canvas-grid single">
        <div class="canvas-box">
          <div class="canvas-box-head"><span>Brochure-belofte vs. Werkelijke terugverdientijd (maanden)</span><span class="mono" id="rb-roi">78 mnd</span></div>
          <canvas id="rb-graph"></canvas>
        </div>
      </div>
      <div class="lab-readout-bar" id="rb-readout"></div>
    `;

    const sSer = el.querySelector("#rb-ser");
    const sTol = el.querySelector("#rb-tol");
    const vSer = el.querySelector("#rb-ser-val");
    const vTol = el.querySelector("#rb-tol-val");
    const roiEl = el.querySelector("#rb-roi");
    const readout = el.querySelector("#rb-readout");
    const cGraph = el.querySelector("#rb-graph");

    function draw() {
      const c = themeColors();
      const series = Number(sSer.value);
      const tolMm = Number(sTol.value) / 10;

      vSer.textContent = `${series} stuks`;
      vTol.textContent = `±${tolMm.toFixed(1).replace(".", ",")} mm`;

      const setupPenalty = 1 + 14 / series; // small series = massive programming/setup overhead
      const tolPenalty = tolMm > 0.6 ? 1 + (tolMm - 0.5) * 0.9 : 1; // rework + seam tracking / jigs
      const realMonths = Math.round(14 * setupPenalty * tolPenalty);
      const good = realMonths <= 24;

      roiEl.textContent = `${realMonths} maanden`;
      roiEl.style.color = good ? c.green : c.red;

      readout.innerHTML = good
        ? `<span style="color:${c.green};font-weight:600;">JA — Grote series (${series}) + strakke toleranties (±${tolMm.toFixed(1)} mm) maken automatiseren rendabel!</span>`
        : `<span style="color:${c.red};font-weight:600;">NIET KOPEN! Met series van ${series} en ±${tolMm.toFixed(1)} mm afwijking verdien je hem pas in ${(realMonths / 12).toFixed(1).replace(".", ",")} jaar terug. Volg Musks 5 stappen eerst!</span>`;

      const { ctx, w, h } = prepCanvas(cGraph, 160);
      const maxM = Math.max(80, realMonths + 10);
      const drawBar = (y, label, val, col) => {
        ctx.fillStyle = c.ink; ctx.font = "bold 12px sans-serif";
        ctx.fillText(label, 12, y - 6);
        const bw = Math.min(w - 95, (val / maxM) * (w - 95));
        ctx.fillStyle = col;
        ctx.fillRect(12, y, bw, 28);
        ctx.fillStyle = c.ink; ctx.font = "bold 12px monospace";
        ctx.fillText(`${val} mnd`, 20 + bw, y + 19);
      };
      drawBar(38, "Brochure verkoper", 14, c.muted);
      drawBar(104, "Jouw echte hal", realMonths, good ? c.green : c.red);
    }
    sSer.addEventListener("input", draw);
    sTol.addEventListener("input", draw);
    draw();
  }

  return { mount, stopActiveLab };
})();

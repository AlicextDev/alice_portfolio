window.AliceApp = window.AliceApp || {};

window.AliceApp.initDesk = function ({ state, data, audio, os }) {
  const deskStage = document.getElementById("deskStage");
  const itemTooltip = document.getElementById("itemTooltip");
  const deskMouse = document.getElementById("deskMouse");
  const standbyView = document.getElementById("monitorStandbyView");
  const loginView = document.getElementById("monitorLoginView");
  const nameInput = document.getElementById("visitorName");

  let tooltipTimer = null;
  function showItemTooltip(targetEl, msg, persist = false) {
    if (state.loggedIn || !msg || !targetEl) return;
    const rect = targetEl.getBoundingClientRect();
    const x = Math.min(Math.max(rect.left + rect.width / 2, 95), window.innerWidth - 95);
    const showBelow = rect.top < 78;
    const y = showBelow ? rect.bottom + 10 : rect.top - 42;

    itemTooltip.textContent = msg;
    itemTooltip.style.left = `${x}px`;
    itemTooltip.style.top = `${y}px`;
    itemTooltip.classList.add("show");

    clearTimeout(tooltipTimer);
    if (!persist) {
      tooltipTimer = setTimeout(() => itemTooltip.classList.remove("show"), 2400);
    }
  }

  function hideItemTooltip() {
    clearTimeout(tooltipTimer);
    itemTooltip.classList.remove("show");
  }

  /* Bind contextual hover labels for ALL interactive desk objects */
  document.querySelectorAll("[data-label-pt]").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      const msg = state.lang === "pt" ? el.dataset.labelPt : el.dataset.labelEn;
      if (msg) showItemTooltip(el, msg, true);
    });
    el.addEventListener("mouseleave", hideItemTooltip);
  });

  /* Zero-Crop Responsive Stage Scaling (never clips cherry lights or keyboard) */
  function updateStageScale() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const baseScale = Math.min(vw / data.STAGE_W, vh / data.STAGE_H);
    document.documentElement.style.setProperty("--stage-scale", baseScale.toFixed(4));
    if (state.loggedIn) {
      deskStage.style.transform = `scale(${(baseScale * 1.92).toFixed(4)})`;
    } else {
      deskStage.style.transform = `scale(${baseScale.toFixed(4)})`;
    }
  }
  window.addEventListener("resize", updateStageScale);
  updateStageScale();

  /* Wake Monitor from Standby ("Clique para ligar") -> Login */
  function wakeMonitor() {
    if (state.monitorAwake || state.loggedIn) return;
    state.monitorAwake = true;
    standbyView.classList.add("hidden");
    loginView.classList.remove("hidden");
    setTimeout(() => nameInput.focus(), 60);
  }
  standbyView.addEventListener("click", wakeMonitor);

  /* Cherry Blossom Fairy Lights (5-petal sakura SVG matching illustration) */
  const cherryContainer = document.getElementById("cherryLights");
  const sakuraSVG = `
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <g transform="translate(18 18)">
        <path class="cherry-petal" d="M0,-2 C-3,-6 -5,-12 -2,-15 L0,-12.5 L2,-15 C5,-12 3,-6 0,-2 Z" />
        <path class="cherry-petal" d="M0,-2 C-3,-6 -5,-12 -2,-15 L0,-12.5 L2,-15 C5,-12 3,-6 0,-2 Z" transform="rotate(72)" />
        <path class="cherry-petal" d="M0,-2 C-3,-6 -5,-12 -2,-15 L0,-12.5 L2,-15 C5,-12 3,-6 0,-2 Z" transform="rotate(144)" />
        <path class="cherry-petal" d="M0,-2 C-3,-6 -5,-12 -2,-15 L0,-12.5 L2,-15 C5,-12 3,-6 0,-2 Z" transform="rotate(216)" />
        <path class="cherry-petal" d="M0,-2 C-3,-6 -5,-12 -2,-15 L0,-12.5 L2,-15 C5,-12 3,-6 0,-2 Z" transform="rotate(288)" />
        <circle cx="0" cy="0" r="3" fill="#FFFDF6" fill-opacity="0.7" />
      </g>
    </svg>`;

  const cherryBtns = [];
  data.cherryCoords.forEach(([x, y], idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cherry-flower";
    btn.style.left = `${x}%`;
    btn.style.top = `${y}%`;
    btn.style.animationDelay = `${(idx * 0.24).toFixed(2)}s`;
    btn.innerHTML = sakuraSVG;
    btn.setAttribute("aria-label", "Mudar cor do pisca-pisca de cerejeira");
    btn.addEventListener("mouseenter", () => {
      showItemTooltip(btn, state.lang === "pt" ? "Pisca-pisca de cerejeira 🌸" : "Sakura fairy lights 🌸", true);
    });
    btn.addEventListener("mouseleave", hideItemTooltip);
    btn.addEventListener("click", () => {
      state.cherryIndex = (state.cherryIndex + 1) % data.cherryThemes.length;
      const t = data.cherryThemes[state.cherryIndex];
      document.documentElement.style.setProperty("--cherry-color", t.color);
      document.documentElement.style.setProperty("--cherry-glow", t.glow);
      cherryBtns.forEach((b) => b.classList.toggle("tinted", t.tinted));
      showItemTooltip(btn, t[state.lang]);
    });
    cherryBtns.push(btn);
    cherryContainer.appendChild(btn);
  });

  /* Pendant Lamp: Cycle 4 Light Colors */
  const lampEl = document.getElementById("lampObject");
  lampEl.addEventListener("click", () => {
    state.lampColorIndex = (state.lampColorIndex + 1) % data.lampColors.length;
    const c = data.lampColors[state.lampColorIndex];
    document.documentElement.style.setProperty("--lamp-tint", c.tint);
    showItemTooltip(lampEl, c[state.lang]);
  });

  /* Real-time Digital Clock */
  function updateClock() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const daysPt = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];
    const daysEn = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
    const monthsPt = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];
    const monthsEn = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

    const dayStr = state.lang === "pt" ? daysPt[now.getDay()] : daysEn[now.getDay()];
    const monStr = state.lang === "pt" ? monthsPt[now.getMonth()] : monthsEn[now.getMonth()];

    document.getElementById("clockDate").textContent = `${dayStr} · ${pad(now.getDate())} ${monStr}`;
    document.getElementById("clockDigital").textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    document.getElementById("taskbarClock").textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* Live Cursor-Tracking Mouse Sprite */
  window.addEventListener("mousemove", (e) => {
    if (state.loggedIn || !deskMouse) return;
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    const tx = (nx * 34).toFixed(1);
    const ty = (ny * 12).toFixed(1);
    const rot = (nx * 5).toFixed(1);
    deskMouse.style.transform = `translate(${tx}px, ${ty}px) rotate(${rot}deg)`;
  });

  window.addEventListener("mousedown", () => {
    if (state.loggedIn || !deskMouse) return;
    deskMouse.classList.add("clicking");
    setTimeout(() => deskMouse.classList.remove("clicking"), 120);
  });

  /* Interactive HTML/CSS 65% Mechanical Keyboard */
  const keyButtonsByCode = new Map();
  const kbEl = document.getElementById("deskKeyboard");
  data.keyboardRows.forEach((row) => {
    const rowEl = document.createElement("div");
    rowEl.className = "kb-row";
    row.forEach((k) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `kb-key${k.cls ? " " + k.cls : ""}`;
      btn.textContent = "";
      if (k.flex) btn.style.flex = String(k.flex);
      btn.dataset.code = k.code;
      btn.setAttribute("aria-label", k.code === " " ? "Espaço" : k.label || k.code);

      btn.addEventListener("click", () => {
        audio.playKeyClick();
        btn.classList.add("pressed");
        setTimeout(() => btn.classList.remove("pressed"), 110);
        if (state.loggedIn) return;

        if (!state.monitorAwake) {
          wakeMonitor();
          if (k.code.length === 1) {
            nameInput.value += k.code === " " ? " " : k.label.toLowerCase();
          }
          return;
        }

        if (k.code === "Backspace") {
          nameInput.value = nameInput.value.slice(0, -1);
        } else if (k.code === "Enter") {
          os.enterOS(nameInput.value);
        } else if (k.code.length === 1 && nameInput.value.length < 24) {
          nameInput.value += k.code === " " ? " " : k.label.toLowerCase();
        }
      });

      const lowerCode = k.code.toLowerCase();
      if (!keyButtonsByCode.has(lowerCode)) keyButtonsByCode.set(lowerCode, []);
      keyButtonsByCode.get(lowerCode).push(btn);
      rowEl.appendChild(btn);
    });
    kbEl.appendChild(rowEl);
  });

  window.addEventListener("keydown", (e) => {
    if (state.loggedIn) return;
    audio.playKeyClick();
    if (!state.monitorAwake && e.key.length === 1) wakeMonitor();
    if (!state.monitorAwake && e.key === "Enter") wakeMonitor();
    const btns = keyButtonsByCode.get(e.key.toLowerCase());
    if (btns) btns.forEach((b) => b.classList.add("pressed"));
  });

  window.addEventListener("keyup", (e) => {
    const btns = keyButtonsByCode.get(e.key.toLowerCase());
    if (btns) btns.forEach((b) => b.classList.remove("pressed"));
  });

  /* Turntable Controls */
  document.getElementById("vinylClickArea").addEventListener("click", audio.togglePlay);
  document.getElementById("deskPlayBtn").addEventListener("click", audio.togglePlay);
  document.getElementById("deskPrevBtn").addEventListener("click", () => audio.changeTrack(-1));
  document.getElementById("deskNextBtn").addEventListener("click", () => audio.changeTrack(1));

  /* Desk Interactive Hotspots */
  document.querySelectorAll(".interactive-item").forEach((item) => {
    item.addEventListener("click", () => {
      const targetWin = item.dataset.openWindow;
      if (targetWin) {
        if (!state.loggedIn) os.enterOS(nameInput.value);
        setTimeout(() => os.openWindow(targetWin), state.loggedIn ? 40 : 380);
        return;
      }
      const msg = state.lang === "pt" ? item.dataset.toastPt : item.dataset.toastEn;
      if (msg) showItemTooltip(item, msg);
    });
  });

  /* Scattered Mini Post-its on Desk synced with Recados */
  function renderDeskNotes(notesList) {
    const container = document.getElementById("deskStickyNotes");
    if (!container) return;
    container.innerHTML = "";
    const recent = (notesList || []).slice(0, 4);
    recent.forEach((n, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `desk-postit slot-${idx}`;
      btn.setAttribute("aria-label", `Recado de ${n.author}`);

      const txt = document.createElement("span");
      txt.className = "desk-postit-text";
      txt.textContent = `“${n.text}”`;

      const auth = document.createElement("span");
      auth.className = "desk-postit-author";
      auth.textContent = `— ${n.author}`;

      btn.append(txt, auth);
      btn.addEventListener("mouseenter", () => {
        showItemTooltip(btn, state.lang === "pt" ? `Recado de ${n.author} 📝` : `Note from ${n.author} 📝`, true);
      });
      btn.addEventListener("mouseleave", hideItemTooltip);
      btn.addEventListener("click", () => {
        hideItemTooltip();
        if (!state.loggedIn) os.enterOS(nameInput.value);
        setTimeout(() => os.openWindow("recados"), state.loggedIn ? 40 : 380);
      });
      container.appendChild(btn);
    });
  }

  return { updateStageScale, updateClock, renderDeskNotes, hideTooltip: () => itemTooltip.classList.remove("show") };
};

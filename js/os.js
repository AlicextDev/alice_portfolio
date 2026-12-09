window.AliceApp = window.AliceApp || {};

window.AliceApp.createOS = function ({ state, data, audio, getDesk }) {
  const osLayer = document.getElementById("osFullscreenLayer");
  const windowsLayer = document.getElementById("windowsLayer");
  const taskbarTabs = document.getElementById("taskbarTabs");
  const startMenu = document.getElementById("startMenu");
  const toggleZoomBtn = document.getElementById("toggleZoomBtn");
  const musicBoxProp = document.getElementById("musicBoxProp");

  function applyLang(rootEl = document) {
    rootEl.querySelectorAll("[data-pt]").forEach((el) => {
      el.textContent = el.dataset[state.lang];
    });
    rootEl.querySelectorAll("[data-ph-pt]").forEach((el) => {
      el.placeholder = state.lang === "pt" ? el.dataset.phPt : el.dataset.phEn;
    });
  }

  function updateGreeting() {
    const g = document.getElementById("osGreeting");
    const name = state.visitor;
    if (state.lang === "pt") {
      g.textContent = name ? `Olá, ${name}! Seja bem-vindo(a) ✨` : "Seja bem-vindo(a) ✨";
    } else {
      g.textContent = name ? `Hi, ${name}! Welcome ✨` : "Welcome ✨";
    }
  }

  function enterOS(name = "") {
    state.visitor = name.trim();
    state.loggedIn = true;
    state.monitorAwake = true;
    const desk = getDesk();
    if (desk) desk.hideTooltip();

    document.getElementById("monitorStandbyView").classList.add("hidden");
    document.getElementById("monitorLoginView").classList.add("hidden");
    document.getElementById("monitorOsPreview").classList.remove("hidden");
    toggleZoomBtn.classList.remove("hidden");
    if (desk) desk.updateStageScale();
    updateGreeting();

    setTimeout(() => {
      if (state.loggedIn) {
        osLayer.classList.remove("hidden");
        if (state.openWindows.size === 0) openWindow("sobre");
      }
    }, 340);
  }

  function exitToDesk() {
    state.loggedIn = false;
    state.monitorAwake = false;
    osLayer.classList.add("hidden");
    startMenu.classList.add("hidden");
    document.getElementById("monitorOsPreview").classList.add("hidden");
    document.getElementById("monitorLoginView").classList.add("hidden");
    document.getElementById("monitorStandbyView").classList.remove("hidden");
    toggleZoomBtn.classList.add("hidden");
    const desk = getDesk();
    if (desk) desk.updateStageScale();
  }

  function focusWindow(id) {
    const win = state.openWindows.get(id);
    if (!win) return;
    state.zIndex += 1;
    win.style.zIndex = state.zIndex;
    state.activeWin = id;
    renderTaskbarTabs();
  }

  function closeWindow(id) {
    const win = state.openWindows.get(id);
    if (!win) return;
    win.remove();
    state.openWindows.delete(id);
    if (state.activeWin === id) {
      const keys = Array.from(state.openWindows.keys());
      state.activeWin = keys.length ? keys[keys.length - 1] : null;
    }
    renderTaskbarTabs();
  }

  function renderTaskbarTabs() {
    taskbarTabs.innerHTML = "";
    state.openWindows.forEach((_, id) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `task-tab${state.activeWin === id ? " active" : ""}`;
      btn.textContent = data.winMeta[id]?.[state.lang] || id;
      btn.addEventListener("click", () => focusWindow(id));
      taskbarTabs.appendChild(btn);
    });
  }

  function makeDraggable(win, handle) {
    let dragging = false;
    let startX = 0, startY = 0, origLeft = 0, origTop = 0;

    handle.addEventListener("mousedown", (e) => {
      if (e.target.closest("button")) return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      origLeft = win.offsetLeft;
      origTop = win.offsetTop;
    });

    window.addEventListener("mousemove", (e) => {
      if (!dragging) return;
      win.style.left = `${Math.max(8, origLeft + (e.clientX - startX))}px`;
      win.style.top = `${Math.max(8, origTop + (e.clientY - startY))}px`;
    });

    window.addEventListener("mouseup", () => { dragging = false; });
  }

  function renderAbout(win) {
    const tl = win.querySelector("#experienceTimeline");
    tl.innerHTML = "";
    data.experiences.forEach((exp) => {
      const item = document.createElement("div");
      item.className = "tl-item";
      item.innerHTML = `<span class="tl-date">${exp.date}</span><strong>${exp.role}</strong><p data-pt="${exp.pt}" data-en="${exp.en}">${exp[state.lang]}</p>`;
      tl.appendChild(item);
    });
  }

  function renderProjects(win) {
    const grid = win.querySelector("#projectsGrid");
    grid.innerHTML = "";
    data.projects.forEach((p) => {
      const card = document.createElement("article");
      card.className = "proj-card";
      const chipsHtml = p.stack.map((s) => `<span>${s}</span>`).join("");
      const linkHtml = p.url
        ? `<a class="proj-link" href="${p.url}" target="_blank" rel="noopener">GitHub ↗</a>`
        : "";
      card.innerHTML = `
        <div class="proj-top"><span class="proj-tag">${p.tag}</span><strong>${p.title}</strong></div>
        <p data-pt="${p.pt}" data-en="${p.en}">${p[state.lang]}</p>
        <div class="chips">${chipsHtml}</div>
        ${linkHtml}`;
      grid.appendChild(card);
    });
  }

  function initTerminal(win) {
    const output = win.querySelector("#termOutput");
    const form = win.querySelector("#termForm");
    const input = win.querySelector("#termInput");
    const responses = {
      help: "Comandos: whoami, stack, projects, contact, clear",
      whoami: "Alice Xavier Tavares — Engenharia de Software (Back-end & Arquitetura) · Ciência da Computação (UCB).",
      stack: "Core: TypeScript, Python, Node.js, SQL, MySQL, REST APIs, Docker, AWS | Extras: React Native, Pandas, RPA, RandomForest/KNN.",
      projects: "ClosetMe | FarmáciaSUS (OCR + REST) | Estudo da Raposa | Churn Rate | Automação Python | Credit Scoring IA.",
      contact: "faculxtalice@gmail.com | github.com/AlicextDev | linkedin.com/in/alice-xavier-44765320a/"
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const cmd = input.value.trim().toLowerCase();
      if (!cmd) return;
      const line = document.createElement("div");
      line.textContent = `alice@dev:~$ ${cmd}`;
      output.appendChild(line);

      if (cmd === "clear") {
        output.innerHTML = "";
      } else {
        const res = document.createElement("div");
        res.style.color = "#ffd0e2";
        res.textContent = responses[cmd] || `Comando não encontrado: ${cmd}. Digite 'help'.`;
        output.appendChild(res);
      }
      input.value = "";
      output.scrollTop = output.scrollHeight;
    });
  }

  function renderGallery() {
    const win = state.openWindows.get("galeria");
    if (!win) return;
    const item = data.galleryItems[state.galIndex];
    win.querySelector("#galImg").src = item.src;
    win.querySelector("#galCaption").textContent = item[state.lang];
    const dots = win.querySelector("#galDots");
    dots.innerHTML = "";
    data.galleryItems.forEach((_, idx) => {
      const d = document.createElement("button");
      d.type = "button";
      d.className = `gal-dot${idx === state.galIndex ? " active" : ""}`;
      d.addEventListener("click", () => {
        state.galIndex = idx;
        renderGallery();
      });
      dots.appendChild(d);
    });
  }

  function initGallery(win) {
    win.querySelector("#galPrev").addEventListener("click", () => {
      state.galIndex = (state.galIndex - 1 + data.galleryItems.length) % data.galleryItems.length;
      renderGallery();
    });
    win.querySelector("#galNext").addEventListener("click", () => {
      state.galIndex = (state.galIndex + 1) % data.galleryItems.length;
      renderGallery();
    });
    renderGallery();
  }

  const NOTES_STORAGE_KEY = "alice_dev_notes";

  function loadNotes() {
    try {
      const saved = JSON.parse(localStorage.getItem(NOTES_STORAGE_KEY) || "null");
      if (Array.isArray(saved)) return saved;
    } catch {
      /* fallback */
    }
    return data.defaultNotes;
  }

  function initNotes(win) {
    const list = win.querySelector("#notesList");
    const form = win.querySelector("#noteForm");
    function render() {
      const notes = loadNotes();
      list.innerHTML = "";
      if (!notes.length) {
        const empty = document.createElement("p");
        empty.className = "notes-empty";
        empty.dataset.pt = "Nenhum recado ainda — seja o primeiro a deixar um post-it na mesa ✨";
        empty.dataset.en = "No notes yet — be the first to leave a sticky note on the desk ✨";
        empty.textContent = empty.dataset[state.lang];
        list.appendChild(empty);
      } else {
        notes.forEach((n) => {
          const card = document.createElement("div");
          card.className = "note-card";
          const p = document.createElement("p");
          p.textContent = `“${n.text}”`;
          const s = document.createElement("small");
          s.textContent = `— ${n.author}`;
          card.append(p, s);
          list.appendChild(card);
        });
      }
      const desk = getDesk();
      if (desk && desk.renderDeskNotes) desk.renderDeskNotes(notes);
    }
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const author = win.querySelector("#noteAuthor").value.trim();
      const text = win.querySelector("#noteText").value.trim();
      if (!author || !text) return;
      const notes = [{ author, text }, ...loadNotes()].slice(0, 12);
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
      form.reset();
      render();
    });
    render();
  }

  function syncMusicUI() {
    const tr = data.tracks[state.trackIndex];
    document.getElementById("deskPlayBtn").textContent = state.playing ? "⏸" : "▶";
    document.getElementById("osMuteBtn").textContent = state.playing ? "🔊" : "🔇";
    musicBoxProp.classList.toggle("is-playing", state.playing);

    const win = state.openWindows.get("musica");
    if (win) {
      win.querySelector("#winTrackTitle").textContent = tr.title;
      win.querySelector("#winTrackSub").textContent = tr.sub;
      win.querySelector("#winPlayBtn").textContent = state.playing ? "⏸ Pause" : "▶ Play";
      win.querySelector("#winMusicDisc").classList.toggle("spinning", state.playing);
    }
  }

  function initMusicWindow(win) {
    win.querySelector("#winPlayBtn").addEventListener("click", audio.togglePlay);
    win.querySelector("#winPrevBtn").addEventListener("click", () => audio.changeTrack(-1));
    win.querySelector("#winNextBtn").addEventListener("click", () => audio.changeTrack(1));

    const vol = win.querySelector("#volumeSlider");
    vol.value = Math.round(state.volume * 100);
    vol.addEventListener("input", () => audio.setVolume(Number(vol.value) / 100));

    const cut = win.querySelector("#tempoSlider");
    cut.value = state.cutoff;
    cut.addEventListener("input", () => audio.setCutoff(Number(cut.value)));
    syncMusicUI();
  }

  function openWindow(id) {
    startMenu.classList.add("hidden");
    if (state.openWindows.has(id)) {
      focusWindow(id);
      return;
    }
    const tpl = document.getElementById(`tpl-${id}`);
    if (!tpl) return;

    const win = document.createElement("article");
    win.className = `os-window win-${id}`;
    const offset = (state.openWindows.size % 5) * 26;
    const estW = id === "galeria" ? 760 : (id === "projetos" || id === "sobre" ? 660 : 560);
    win.style.left = `${Math.max(14, Math.min(150 + offset, osLayer.clientWidth - estW - 24))}px`;
    win.style.top = `${18 + offset}px`;

    const header = document.createElement("div");
    header.className = "os-win-header";
    const title = document.createElement("span");
    title.className = "os-win-title";
    title.textContent = data.winMeta[id]?.[state.lang] || id;

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "os-win-close";
    closeBtn.textContent = "×";
    closeBtn.addEventListener("click", () => closeWindow(id));

    header.append(title, closeBtn);
    const body = document.createElement("div");
    body.className = "os-win-body";
    body.appendChild(tpl.content.cloneNode(true));

    win.append(header, body);
    win.addEventListener("mousedown", () => focusWindow(id));
    makeDraggable(win, header);

    windowsLayer.appendChild(win);
    state.openWindows.set(id, win);

    if (id === "sobre") renderAbout(win);
    if (id === "projetos") renderProjects(win);
    if (id === "terminal") initTerminal(win);
    if (id === "galeria") initGallery(win);
    if (id === "musica") initMusicWindow(win);
    win.querySelectorAll("[data-open-subwin]").forEach((subBtn) => {
      subBtn.addEventListener("click", () => openWindow(subBtn.dataset.openSubwin));
    });

    applyLang(win);
    focusWindow(id);
  }

  /* Bind Global OS Controls */
  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    enterOS(document.getElementById("visitorName").value);
  });
  document.getElementById("guestEnterBtn").addEventListener("click", () => enterOS(""));
  toggleZoomBtn.addEventListener("click", exitToDesk);
  document.getElementById("osDeskBtn").addEventListener("click", exitToDesk);
  document.getElementById("osLogoutBtn").addEventListener("click", exitToDesk);
  document.getElementById("startBackToDeskBtn").addEventListener("click", exitToDesk);
  document.getElementById("osMuteBtn").addEventListener("click", audio.togglePlay);

  document.querySelectorAll("[data-win]").forEach((btn) => {
    btn.addEventListener("click", () => openWindow(btn.dataset.win));
  });

  document.getElementById("startBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    startMenu.classList.toggle("hidden");
  });

  document.getElementById("osDesktop").addEventListener("click", (e) => {
    if (!e.target.closest("#startMenu") && !e.target.closest("#startBtn")) {
      startMenu.classList.add("hidden");
    }
  });

  document.getElementById("langBtn").addEventListener("click", () => {
    state.lang = state.lang === "pt" ? "en" : "pt";
    document.getElementById("langLabel").textContent = state.lang.toUpperCase();
    applyLang(document);
    updateGreeting();
    renderTaskbarTabs();
    renderGallery();
    const desk = getDesk();
    if (desk) desk.updateClock();
  });

  return { enterOS, exitToDesk, openWindow, syncMusicUI, loadNotes };
};

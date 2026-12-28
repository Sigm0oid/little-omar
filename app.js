(function () {
  const LEVELS = window.LITTLE_OMAR_LEVELS;
  const DONE_KEY = "little_omar_completed_levels_v1";
  const TASKS_DONE_KEY = "little_omar_completed_tasks_v1";
  const UNLOCK_KEY = "little_omar_subscribed_v1";
  const TEST_UNLOCK_ALL = true; // All 10 levels (100 tasks) unlocked for testing

  let lang = "en";
  let subscribed = TEST_UNLOCK_ALL || localStorage.getItem(UNLOCK_KEY) === "true";
  let completedLevels = new Set(JSON.parse(localStorage.getItem(DONE_KEY) || "[]"));
  let completedTasks = new Set(JSON.parse(localStorage.getItem(TASKS_DONE_KEY) || "[]"));
  let stars = parseInt(localStorage.getItem("little_omar_stars") || "0", 10);
  let activeLvl = 1;
  let selectedTileId = null;

  function saveState() {
    localStorage.setItem(DONE_KEY, JSON.stringify([...completedLevels]));
    localStorage.setItem(TASKS_DONE_KEY, JSON.stringify([...completedTasks]));
    localStorage.setItem("little_omar_stars", String(stars));
    document.getElementById("starPill").textContent = `⭐ ${stars}`;
    document.getElementById("progressPill").textContent = `${completedTasks.size} / 100`;
  }

  function chime(ok = true) {
    if (!window.LittleOmarSFX) return;
    if (ok) window.LittleOmarSFX.success(lang);
    else window.LittleOmarSFX.wrong(lang);
  }
  function launchConfetti() {
    const colors = ["#FF7A59", "#FFD447", "#42C98A", "#3EA6FF", "#9B72FF", "#FF6B9D"];
    for (let i = 0; i < 36; i++) {
      const p = document.createElement("div");
      p.className = "confetti-piece";
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = colors[i % colors.length];
      p.style.animationDuration = (1.1 + Math.random() * 0.9) + "s";
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 2200);
    }
  }

  function zoneFurnitureSVG(zoneId, labelText = "") {
    const k = (labelText || "").toLowerCase();
    if (k.includes("fruit") || k.includes("bowl")) {
      // Ceramic Fruit Bowl
      return `<svg class="zone-art" viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg">
        <path d="M30,48 L190,48 Q182,102 110,104 Q38,102 30,48 Z" fill="#F6E6BC" stroke="#8C6A3D" stroke-width="4.5" stroke-linejoin="round"/>
        <ellipse cx="110" cy="48" rx="80" ry="14" fill="#FFF8E6" stroke="#8C6A3D" stroke-width="4"/>
        <circle cx="84" cy="42" r="14" fill="#E07A5F"/><circle cx="118" cy="38" r="15" fill="#F2CC8F"/><circle cx="144" cy="44" r="12" fill="#81B29A"/>
        <rect x="78" y="102" width="64" height="9" rx="4" fill="#D9B98B" stroke="#8C6A3D" stroke-width="3"/>
      </svg>`;
    }
    if (k.includes("trash") || k.includes("compost") || k.includes("pick up") || k.includes("clean first")) {
      // Real Green Recycle/Trash Bin with lid
      return `<svg class="zone-art" viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg">
        <path d="M62,36 L158,36 L146,108 L74,108 Z" fill="#7DA072" stroke="#46633D" stroke-width="4.5" stroke-linejoin="round"/>
        <rect x="52" y="24" width="116" height="14" rx="7" fill="#9BC08E" stroke="#46633D" stroke-width="4"/>
        <rect x="94" y="14" width="32" height="12" rx="5" fill="#7DA072" stroke="#46633D" stroke-width="3.5"/>
        <text x="110" y="79" text-anchor="middle" font-size="24">♻️</text>
      </svg>`;
    }
    if (k.includes("earth") || k.includes("nature") || k.includes("helps")) {
      // Terracotta Garden Planter with sprout
      return `<svg class="zone-art" viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg">
        <line x1="110" y1="54" x2="110" y2="26" stroke="#5C7C52" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="94" cy="30" rx="16" ry="9" fill="#8CC07C" transform="rotate(-22 94 30)"/>
        <ellipse cx="126" cy="30" rx="16" ry="9" fill="#8CC07C" transform="rotate(22 126 30)"/>
        <path d="M66,54 L154,54 L142,108 L78,108 Z" fill="#D98B66" stroke="#8C4E32" stroke-width="4.5"/>
        <rect x="58" y="44" width="104" height="14" rx="6" fill="#E8A27E" stroke="#8C4E32" stroke-width="4"/>
      </svg>`;
    }
    if (k.includes("salah") || k.includes("prayer")) {
      // Islamic Prayer Mat (Sajjadah) with mihrab arch
      return `<svg class="zone-art" viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="56" y="14" width="108" height="94" rx="8" fill="#4C7C6B" stroke="#2D4C41" stroke-width="4.5"/>
        <rect x="68" y="24" width="84" height="74" rx="5" fill="#639A86" stroke="#F6E6BC" stroke-width="3"/>
        <path d="M84,82 L84,54 Q110,28 136,54 L136,82 Z" fill="#F6E6BC" opacity="0.9"/>
        <line x1="60" y1="10" x2="160" y2="10" stroke="#F6E6BC" stroke-width="3" stroke-dasharray="4 5"/>
      </svg>`;
    }
    if (k.includes("bed") || k.includes("night")) {
      // Cozy Bed & Starry Pillow
      return `<svg class="zone-art" viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="26" y="54" width="168" height="48" rx="10" fill="#A3C4DE" stroke="#4D6E8A" stroke-width="4.5"/>
        <rect x="34" y="34" width="54" height="28" rx="12" fill="#FFFDF9" stroke="#4D6E8A" stroke-width="4"/>
        <rect x="26" y="22" width="14" height="86" rx="5" fill="#C49A6C" stroke="#7A5B3A" stroke-width="3.5"/>
        <rect x="180" y="52" width="14" height="56" rx="5" fill="#C49A6C" stroke="#7A5B3A" stroke-width="3.5"/>
        <text x="142" y="84" text-anchor="middle" font-size="22">🌙</text>
      </svg>`;
    }
    if (k.includes("gift") || k.includes("thanks") || k.includes("jazak")) {
      // Ribboned Gift Box
      return `<svg class="zone-art" viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="58" y="40" width="104" height="68" rx="8" fill="#E89D6D" stroke="#8C4E32" stroke-width="4.5"/>
        <rect x="50" y="28" width="120" height="18" rx="6" fill="#F2B88F" stroke="#8C4E32" stroke-width="4"/>
        <rect x="102" y="28" width="16" height="80" fill="#F6E6BC"/>
        <circle cx="96" cy="22" r="10" fill="#E6B85C" stroke="#8C4E32" stroke-width="3"/>
        <circle cx="124" cy="22" r="10" fill="#E6B85C" stroke="#8C4E32" stroke-width="3"/>
      </svg>`;
    }
    if (k.includes("salam") || k.includes("hello")) {
      // Welcome Arched Home Door
      return `<svg class="zone-art" viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg">
        <path d="M68,108 L68,46 A42,42 0 0,1 152,46 L152,108 Z" fill="#6FA8DC" stroke="#3B5B78" stroke-width="4.5"/>
        <circle cx="136" cy="68" r="5" fill="#F6E6BC"/>
        <rect x="46" y="104" width="128" height="8" rx="4" fill="#D9B98B"/>
      </svg>`;
    }
    if (k.includes("kind") || k.includes("hero") || k.includes("good")) {
      // Kindness Heart Jar
      return `<svg class="zone-art" viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="64" y="26" width="92" height="82" rx="18" fill="#FFF8E6" stroke="#C49A6C" stroke-width="4.5"/>
        <rect x="76" y="14" width="68" height="16" rx="5" fill="#E6B85C" stroke="#8C6A3D" stroke-width="3.5"/>
        <text x="110" y="76" text-anchor="middle" font-size="34">💖</text>
      </svg>`;
    }
    if (zoneId === "shelf") {
      return `<svg class="zone-art" viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="12" width="180" height="100" rx="10" fill="#B88E65" stroke="#7A5B3A" stroke-width="4.5"/>
        <rect x="30" y="22" width="160" height="36" rx="4" fill="#FFF6E5" stroke="#7A5B3A" stroke-width="3"/>
        <rect x="30" y="66" width="160" height="36" rx="4" fill="#FCEFD4" stroke="#7A5B3A" stroke-width="3"/>
        <rect x="16" y="54" width="188" height="10" rx="4" fill="#CFA478" stroke="#7A5B3A" stroke-width="3.5"/>
        <rect x="42" y="28" width="11" height="26" rx="2" fill="#E07A5F"/><rect x="56" y="32" width="11" height="22" rx="2" fill="#6FA8DC"/>
      </svg>`;
    }
    if (zoneId === "toybox" || k.includes("toy") || k.includes("play")) {
      return `<svg class="zone-art" viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg">
        <path d="M28,44 L192,44 L178,108 L42,108 Z" fill="#E89D6D" stroke="#8C4E32" stroke-width="4.5" stroke-linejoin="round"/>
        <rect x="22" y="30" width="176" height="16" rx="7" fill="#F2B88F" stroke="#8C4E32" stroke-width="4"/>
        <rect x="86" y="64" width="48" height="22" rx="8" fill="#FFFDF9" stroke="#8C4E32" stroke-width="3"/>
        <text x="110" y="80" text-anchor="middle" font-size="12" font-weight="800" fill="#8C4E32">TOYS</text>
      </svg>`;
    }
    return `<svg class="zone-art" viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M44,28 L176,28 L164,108 L56,108 Z" fill="#89B6D9" stroke="#4D6E8A" stroke-width="4.5" stroke-linejoin="round"/>
      <rect x="38" y="18" width="144" height="14" rx="7" fill="#A8CCE8" stroke="#4D6E8A" stroke-width="4"/>
      <line x1="78" y1="44" x2="82" y2="96" stroke="#4D6E8A" stroke-width="3.5" opacity="0.45"/>
      <line x1="110" y1="44" x2="110" y2="96" stroke="#4D6E8A" stroke-width="3.5" opacity="0.45"/>
      <line x1="142" y1="44" x2="138" y2="96" stroke="#4D6E8A" stroke-width="3.5" opacity="0.45"/>
    </svg>`;
  }

  function isLevelUnlocked(lvlObj) {
    if (TEST_UNLOCK_ALL || lvlObj.lvl === 1) return true;
    return completedLevels.has(lvlObj.lvl - 1);
  }

  function renderLevels() {
    const grid = document.getElementById("levelGrid");
    grid.innerHTML = "";
    LEVELS.forEach((lvl) => {
      const done = completedLevels.has(lvl.lvl);
      const progOk = isLevelUnlocked(lvl);
      const payLocked = !TEST_UNLOCK_ALL && !lvl.free && !subscribed;
      const doneCount = lvl.tasks.filter((t) => completedTasks.has(t.id)).length;
      const locked = !progOk || payLocked;

      const el = document.createElement("button");
      el.type = "button";
      el.className = "pack-card" + (locked ? " locked" : "");
      if (lvl.lvl === activeLvl) {
        el.style.outline = "4px solid #3EA6FF";
        el.style.outlineOffset = "2px";
      }
      let badge = done ? "✅ DONE" : !progOk ? `🔒 Finish L${lvl.lvl - 1}` : payLocked ? "🔒 Parent Unlock" : "▶ PLAY";
      el.innerHTML = `
        <span class="badge ${locked ? "badge-lock" : ""}">${badge}</span>
        <h3 style="margin:8px 0 4px; font-size:16px;">${lang === "ar" ? lvl.title_ar : lvl.title_en}</h3>
        <div style="font-size:12.5px; opacity:0.8;">${doneCount} / ${lvl.taskCount} tasks</div>
      `;
      el.onclick = () => {
        if (!progOk) {
          chime(false);
          alert(lang === "ar" ? `أكمل المستوى ${lvl.lvl - 1} أولاً لفتح هذا المستوى!` : `Complete Level ${lvl.lvl - 1} first to unlock Level ${lvl.lvl}!`);
          return;
        }
        if (payLocked) { openParentGate(); return; }
        window.LittleOmarSFX?.click();
        activeLvl = lvl.lvl;
        renderLevels();
        renderGame();
        const st = document.getElementById("gameStage");
        if (st) st.scrollIntoView({ behavior: "smooth", block: "start" });
      };
      grid.appendChild(el);
    });
  }

  function renderGame() {
    const lvl = LEVELS.find((x) => x.lvl === activeLvl) || LEVELS[0];
    const stage = document.getElementById("gameStage");
    stage.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
        <span class="badge">${lang === "ar" ? `المستوى ${lvl.lvl}` : `LEVEL ${lvl.lvl}`} • ${lvl.taskCount} tasks</span>
        <div style="display:flex; gap:8px; align-items:center;">
          <span id="lvlProgress" style="font-weight:900; font-size:14px;"></span>
          <button id="replayLvlBtn" type="button" class="btn" style="padding:5px 10px; font-size:12px;">↺ Reset</button>
        </div>
      </div>
      <h2 style="margin:8px 0 4px; font-size:23px;">${lang === "ar" ? lvl.title_ar : lvl.title_en}</h2>
      <p style="margin:0 0 8px; font-size:15.5px;">${lang === "ar" ? "اسحب أو اضغط كل عنصر وضعه في مكانه الصحيح!" : "Drag or tap each item and place it onto the matching furniture!"}</p>
      <div class="room-stage"><div id="zones" class="zones"></div><div class="room-rug"></div></div>
      <div id="tray" class="tray"></div>
      <div id="winBox" class="win-banner hidden"></div>
      <button id="nextLvlBtn" class="btn btn-mint hidden" style="margin-top:12px; width:100%;"></button>
    `;

    const zonesEl = stage.querySelector("#zones");
    const trayEl = stage.querySelector("#tray");
    stage.querySelector("#replayLvlBtn").onclick = () => {
      lvl.tasks.forEach((t) => completedTasks.delete(t.id));
      completedLevels.delete(lvl.lvl);
      saveState();
      renderLevels();
      renderGame();
    };
    let remaining = lvl.tasks.filter((t) => !completedTasks.has(t.id)).length;
    stage.querySelector("#lvlProgress").textContent = `${lvl.taskCount - remaining} / ${lvl.taskCount}`;

    function checkWin() {
      const doneNow = lvl.tasks.filter((t) => completedTasks.has(t.id)).length;
      stage.querySelector("#lvlProgress").textContent = `${doneNow} / ${lvl.taskCount}`;
      if (doneNow >= lvl.taskCount) {
        if (!completedLevels.has(lvl.lvl)) {
          window.LittleOmarSFX?.levelUp(lang);
          launchConfetti();
        }
        completedLevels.add(lvl.lvl);
        saveState();
        renderLevels();
        const win = stage.querySelector("#winBox");
        win.textContent = lang === "ar"
          ? `ممتاز! أنهيت المستوى ${lvl.lvl} وفتحت المستوى التالي! ⭐`
          : `Awesome! Level ${lvl.lvl} Complete — Next Level Unlocked! ⭐`;
        win.classList.remove("hidden");
        const nextBtn = stage.querySelector("#nextLvlBtn");
        if (lvl.lvl < LEVELS.length) {
          nextBtn.textContent = lang === "ar" ? `ابدأ المستوى ${lvl.lvl + 1} ←` : `Start Level ${lvl.lvl + 1} →`;
          nextBtn.classList.remove("hidden");
          nextBtn.onclick = () => {
            const nxt = LEVELS.find((x) => x.lvl === lvl.lvl + 1);
            if (nxt && !nxt.free && !subscribed) openParentGate();
            else { activeLvl = lvl.lvl + 1; renderGame(); }
          };
        }
      }
    }

    function place(task, zoneEl) {
      if (!task) return;
      if (task.target === zoneEl.dataset.zone) {
        chime(true);
        completedTasks.add(task.id);
        stars += 1;
        saveState();
        const tile = document.getElementById("tile-" + task.id);
        if (tile) tile.remove();
        const chip = document.createElement("span");
        chip.className = "placed-chip";
        chip.textContent = `${task.emoji} ${lang === "ar" ? task.label_ar : task.label_en}`;
        zoneEl.querySelector(".zone-items").appendChild(chip);
        selectedTileId = null;
        checkWin();
      } else {
        chime(false);
        zoneEl.classList.add("wobble");
        setTimeout(() => zoneEl.classList.remove("wobble"), 360);
      }
    }

    lvl.zones.forEach((z) => {
      const ze = document.createElement("div");
      ze.className = "zone";
      ze.dataset.zone = z.id;
      ze.innerHTML = `<div class="zone-title">${lang === "ar" ? z.label_ar : z.label_en}</div>${zoneFurnitureSVG(z.id, z.label_en)}<div class="zone-items"></div>`;
      ze.ondragover = (e) => { e.preventDefault(); ze.classList.add("over"); };
      ze.ondragleave = () => ze.classList.remove("over");
      ze.ondrop = (e) => { e.preventDefault(); ze.classList.remove("over"); place(lvl.tasks.find((t) => t.id === e.dataTransfer.getData("text/plain")), ze); };
      ze.onclick = () => { if (selectedTileId) place(lvl.tasks.find((t) => t.id === selectedTileId), ze); };
      lvl.tasks.filter((t) => completedTasks.has(t.id) && t.target === z.id).forEach((t) => {
        const chip = document.createElement("span");
        chip.className = "placed-chip";
        chip.textContent = `${t.emoji} ${lang === "ar" ? t.label_ar : t.label_en}`;
        ze.querySelector(".zone-items").appendChild(chip);
      });
      zonesEl.appendChild(ze);
    });

    lvl.tasks.filter((t) => !completedTasks.has(t.id)).forEach((t) => {
      const te = document.createElement("div");
      te.className = "tile";
      te.id = "tile-" + t.id;
      te.draggable = true;
      te.innerHTML = `<span class="em">${t.emoji}</span><span class="lbl">${lang === "ar" ? t.label_ar : t.label_en}</span>`;
      te.ondragstart = (e) => e.dataTransfer.setData("text/plain", t.id);
      te.onclick = () => {
        window.LittleOmarSFX?.pickup();
        document.querySelectorAll(".tile").forEach((x) => x.classList.remove("selected"));
        selectedTileId = t.id;
        te.classList.add("selected");
      };
      trayEl.appendChild(te);
    });

    checkWin();
  }

  // ---------- KAWAII SHADOW / SILHOUETTE MATCHING BOARD (Inspired by Reference Photo) ----------
  let shadowSetIdx = 0;
  function renderShadowGame() {
    const mount = document.getElementById("shadowStage");
    if (!mount || !window.KAWAII_SHADOW_SETS) return;
    const set = window.KAWAII_SHADOW_SETS[shadowSetIdx % window.KAWAII_SHADOW_SETS.length];
    const shuffled = [...set.keys].sort(() => Math.random() - 0.5);
    const matched = new Set();
    let pickedKey = null;

    mount.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:6px;">
        <div>
          <span class="badge">✨ ${lang === "ar" ? "لعبة الظلال" : "SHADOW MATCH"}</span>
          <h2 style="margin:6px 0 2px; font-size:22px; color:#FFFFFF;">${lang === "ar" ? set.title_ar : set.title_en}</h2>
        </div>
        <button id="switchShadowBtn" type="button" class="btn btn-gold">${lang === "ar" ? "🔄 تبديل الأشكال" : "🔄 Next Shapes"}</button>
      </div>
      <div class="shadow-board">
        <div class="kawaii-row" id="kawaiiTop"></div>
        <div class="white-divider"></div>
        <div class="kawaii-row" id="shadowBottom"></div>
      </div>
      <div id="shadowWin" class="win-banner hidden"></div>
    `;

    mount.querySelector("#switchShadowBtn").onclick = () => {
      window.LittleOmarSFX?.click();
      shadowSetIdx = (shadowSetIdx + 1) % window.KAWAII_SHADOW_SETS.length;
      renderShadowGame();
    };

    const topEl = mount.querySelector("#kawaiiTop");
    const botEl = mount.querySelector("#shadowBottom");

    function attemptMatch(key, slotEl) {
      if (!key || matched.has(slotEl.dataset.key)) return;
      if (key === slotEl.dataset.key) {
        matched.add(key);
        slotEl.classList.add("matched");
        slotEl.innerHTML = window.renderKawaiiSVG(key, false, 102) + `<div style="font-size:12px; font-weight:800; color:#FFF;">${window.getKawaiiLabel(key, lang)} ✓</div>`;
        const srcEl = topEl.querySelector(`[data-src="${key}"]`);
        if (srcEl) srcEl.style.opacity = "0.35";
        pickedKey = null;
        if (matched.size === set.keys.length) {
          window.LittleOmarSFX?.levelUp(lang);
          launchConfetti();
          const wb = mount.querySelector("#shadowWin");
          wb.textContent = lang === "ar" ? "يا سلام! طابقت جميع الظلال بنجاح! 🎉" : "Yay! You matched every shadow! 🎉";
          wb.classList.remove("hidden");
        } else {
          window.LittleOmarSFX?.success(lang);
        }
      } else {
        window.LittleOmarSFX?.wrong(lang);
        slotEl.classList.add("wobble");
        setTimeout(() => slotEl.classList.remove("wobble"), 360);
      }
    }

    set.keys.forEach((k) => {
      const d = document.createElement("div");
      d.className = "kawaii-drag";
      d.draggable = true;
      d.dataset.src = k;
      d.innerHTML = window.renderKawaiiSVG(k, false, 98);
      d.ondragstart = (e) => { window.LittleOmarSFX?.pickup(); e.dataTransfer.setData("text/plain", k); };
      d.onclick = () => {
        if (matched.has(k)) return;
        window.LittleOmarSFX?.pickup();
        topEl.querySelectorAll(".kawaii-drag").forEach((x) => x.classList.remove("selected"));
        pickedKey = k;
        d.classList.add("selected");
      };
      topEl.appendChild(d);
    });

    shuffled.forEach((k) => {
      const s = document.createElement("div");
      s.className = "shadow-slot";
      s.dataset.key = k;
      s.innerHTML = window.renderKawaiiSVG(k, true, 98);
      s.ondragover = (e) => { e.preventDefault(); s.classList.add("over"); };
      s.ondragleave = () => s.classList.remove("over");
      s.ondrop = (e) => {
        e.preventDefault(); s.classList.remove("over");
        attemptMatch(e.dataTransfer.getData("text/plain"), s);
      };
      s.onclick = () => attemptMatch(pickedKey, s);
      botEl.appendChild(s);
    });
  }

  let gateAnswer = 7;
  function openParentGate() {
    const x = 3 + Math.floor(Math.random() * 5), y = 2 + Math.floor(Math.random() * 4);
    gateAnswer = x + y;
    document.getElementById("gateQuestion").textContent = `${x} + ${y} = ?`;
    document.getElementById("gateInput").value = "";
    document.getElementById("gateStep").classList.remove("hidden");
    document.getElementById("subStep").classList.add("hidden");
    document.getElementById("parentModal").classList.remove("hidden");
  }

  document.addEventListener("DOMContentLoaded", () => {
    saveState();
    const sBtn = document.getElementById("soundBtn");
    if (sBtn) {
      sBtn.textContent = window.LittleOmarSFX?.isMuted() ? "🔇" : "🔊";
      sBtn.onclick = () => { sBtn.textContent = window.LittleOmarSFX.toggleMute() ? "🔇" : "🔊"; };
    }
    document.getElementById("langBtn").onclick = () => {
      window.LittleOmarSFX?.click();
      lang = lang === "en" ? "ar" : "en";
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
      document.body.classList.toggle("rtl", lang === "ar");
      document.getElementById("langBtn").textContent = lang === "ar" ? "EN" : "العربية";
      renderLevels(); renderGame(); renderShadowGame();
    };
    document.getElementById("subOpenBtn").onclick = openParentGate;
    document.getElementById("closeModalBtn").onclick = () => document.getElementById("parentModal").classList.add("hidden");
    document.getElementById("gateCheckBtn").onclick = () => {
      if (parseInt(document.getElementById("gateInput").value, 10) === gateAnswer) {
        document.getElementById("gateStep").classList.add("hidden");
        document.getElementById("subStep").classList.remove("hidden");
      } else chime(false);
    };
    document.querySelectorAll(".unlock-btn").forEach((b) => {
      b.onclick = () => {
        subscribed = true;
        localStorage.setItem(UNLOCK_KEY, "true");
        document.getElementById("parentModal").classList.add("hidden");
        chime(true);
        renderLevels();
      };
    });
    renderLevels();
    renderGame();
    renderShadowGame();
  });
})();

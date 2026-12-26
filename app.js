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
    if (ok) window.LittleOmarSFX.success();
    else window.LittleOmarSFX.wrong();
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

  function zoneFurnitureSVG(zoneId) {
    if (zoneId === "shelf") {
      return `<svg class="zone-art" viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="10" width="192" height="104" rx="10" fill="#B07744" stroke="#2B2338" stroke-width="5"/>
        <rect x="24" y="20" width="172" height="38" rx="4" fill="#FFF3D1" stroke="#2B2338" stroke-width="3.5"/>
        <rect x="24" y="66" width="172" height="38" rx="4" fill="#FFE6B8" stroke="#2B2338" stroke-width="3.5"/>
        <rect x="10" y="54" width="200" height="12" rx="5" fill="#D9A16B" stroke="#2B2338" stroke-width="4"/>
        <rect x="10" y="102" width="200" height="12" rx="5" fill="#D9A16B" stroke="#2B2338" stroke-width="4"/>
        <rect x="34" y="26" width="12" height="28" rx="2" fill="#FF7A59" stroke="#2B2338" stroke-width="2.5"/>
        <rect x="48" y="30" width="12" height="24" rx="2" fill="#3EA6FF" stroke="#2B2338" stroke-width="2.5"/>
      </svg>`;
    }
    if (zoneId === "toybox" || zoneId === "good") {
      return `<svg class="zone-art" viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg">
        <path d="M24,42 L196,42 L182,108 L38,108 Z" fill="#FF7A59" stroke="#2B2338" stroke-width="5" stroke-linejoin="round"/>
        <rect x="18" y="28" width="184" height="18" rx="8" fill="#FFA17A" stroke="#2B2338" stroke-width="5"/>
        <rect x="86" y="62" width="48" height="24" rx="8" fill="#FFFDF7" stroke="#2B2338" stroke-width="4"/>
        <text x="110" y="79" text-anchor="middle" font-size="13" font-weight="900" fill="#2B2338">${zoneId === "good" ? "GOOD" : "TOYS"}</text>
      </svg>`;
    }
    return `<svg class="zone-art" viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M40,28 L180,28 L166,108 L54,108 Z" fill="#5CB8FF" stroke="#2B2338" stroke-width="5" stroke-linejoin="round"/>
      <rect x="34" y="18" width="152" height="16" rx="8" fill="#8ED0FF" stroke="#2B2338" stroke-width="5"/>
      <line x1="76" y1="44" x2="82" y2="96" stroke="#2B2338" stroke-width="4" stroke-linecap="round" opacity="0.45"/>
      <line x1="110" y1="44" x2="110" y2="96" stroke="#2B2338" stroke-width="4" stroke-linecap="round" opacity="0.45"/>
      <line x1="144" y1="44" x2="138" y2="96" stroke="#2B2338" stroke-width="4" stroke-linecap="round" opacity="0.45"/>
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
          window.LittleOmarSFX?.levelUp();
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
      ze.innerHTML = `<div class="zone-title">${lang === "ar" ? z.label_ar : z.label_en}</div>${zoneFurnitureSVG(z.id)}<div class="zone-items"></div>`;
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
      renderLevels(); renderGame();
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
  });
})();

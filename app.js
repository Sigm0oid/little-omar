(function () {
  const LEVELS = window.LITTLE_OMAR_LEVELS || [];
  const TOTAL_TASKS = LEVELS.reduce((sum, l) => sum + l.taskCount, 0) || 100;
  const DONE_KEY = "little_omar_completed_levels_v1";
  const TASKS_DONE_KEY = "little_omar_completed_tasks_v1";
  const STARRED_TASKS_KEY = "little_omar_starred_tasks_v1";

  let lang = "en";
  let completedLevels = new Set(safeJSON(localStorage.getItem(DONE_KEY), []));
  let completedTasks = new Set(safeJSON(localStorage.getItem(TASKS_DONE_KEY), []));
  let starredTasks = new Set(safeJSON(localStorage.getItem(STARRED_TASKS_KEY), []));
  let stars = parseInt(localStorage.getItem("little_omar_stars") || "0", 10) || 0;
  let activeLvl = 1;
  let selectedTileId = null;
  let shadowSetIdx = 0;
  let toastTimer = null;

  function safeJSON(str, fallback) {
    try { return JSON.parse(str || "null") || fallback; } catch (_) { return fallback; }
  }

  function showToast(msg, speakIt = false) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
    if (speakIt) window.LittleOmarSFX?.say(msg, lang);
  }

  function saveState() {
    localStorage.setItem(DONE_KEY, JSON.stringify([...completedLevels]));
    localStorage.setItem(TASKS_DONE_KEY, JSON.stringify([...completedTasks]));
    localStorage.setItem(STARRED_TASKS_KEY, JSON.stringify([...starredTasks]));
    localStorage.setItem("little_omar_stars", String(stars));
    const sp = document.getElementById("starPill");
    const pp = document.getElementById("progressPill");
    const fill = document.getElementById("globalProgressFill");
    if (sp) sp.textContent = `⭐ ${stars}`;
    if (pp) pp.textContent = `${completedTasks.size} / ${TOTAL_TASKS}`;
    if (fill) fill.style.width = `${Math.min(100, Math.round((completedTasks.size / TOTAL_TASKS) * 100))}%`;
  }

  function updateStaticLabels() {
    document.getElementById("ageBadge").textContent = lang === "ar" ? "أعمار ٢–٥" : "Ages 2–5";
    document.getElementById("levelsHeading").textContent = lang === "ar"
      ? `${LEVELS.length} مستويات • ${TOTAL_TASKS} مهمة`
      : `${LEVELS.length} Levels • ${TOTAL_TASKS} Tasks`;
    document.getElementById("subOpenBtn").textContent = lang === "ar" ? "الآباء" : "Parents";
    document.getElementById("langBtn").textContent = lang === "ar" ? "EN" : "العربية";
    document.getElementById("parentTitle").textContent = lang === "ar" ? "منطقة الآباء 🔒" : "Parent Zone 🔒";
    const fn = document.getElementById("freeNotice");
    if (fn) {
      fn.textContent = lang === "ar"
        ? "تطبيق عمر الصغير مجاني بالكامل صدقة جارية — بدون إعلانات أو اشتراكات."
        : "Little Omar is 100% free as a Sadaqah Jariyah — no ads, no subscriptions, no paid tiers.";
    }
  }

  function chime(ok = true) {
    if (!window.LittleOmarSFX) return;
    if (ok) window.LittleOmarSFX.success(lang);
    else window.LittleOmarSFX.wrong(lang);
  }

  function launchConfetti() {
    const colors = ["#FF7A59", "#FFD447", "#A6C455", "#6EC6F5", "#F79CA5", "#FFE45E"];
    for (let i = 0; i < 32; i++) {
      const p = document.createElement("div");
      p.className = "confetti-piece";
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = colors[i % colors.length];
      p.style.animationDuration = (1.1 + Math.random() * 0.9) + "s";
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 2200);
    }
  }

  // Map every level's zone (id + English label) to a real kawaii object in zone_art.js
  function getZoneArtKey(zoneId, labelText = "") {
    const k = (labelText || "").toLowerCase();
    if (k.includes("fruit") || k.includes("bowl")) return "fruitbowl";
    if (k.includes("compost")) return "compost";
    if (k.includes("pick up") || k.includes("trash") || k.includes("bin")) return "bin";
    if (k.includes("earth") || k.includes("nature") || k.includes("helps")) return "planter";
    if (k.includes("salah") || k.includes("prayer")) return "prayermat";
    if (k.includes("clean first")) return "sink";
    if (k.includes("bed") || k.includes("night")) return "bed";
    if (k.includes("daytime") || k.includes("sun")) return "sun";
    if (k.includes("bismillah") || k.includes("before")) return "plate";
    if (k.includes("alhamdulillah") || k.includes("after")) return "thankstar";
    if (k.includes("gift") || k.includes("thanks") || k.includes("jazak")) return "gift";
    if (k.includes("salam") || k.includes("hello")) return "house";
    if (k.includes("hero") || k.includes("champion")) return "trophy";
    if (k.includes("kind") || k.includes("good")) return "heartjar";
    if (k.includes("wait") || k.includes("try again")) return "thinkcloud";
    if (k.includes("laundry") || k.includes("basket")) return "laundry";
    if (k.includes("shelf") || k.includes("book")) return "bookshelf";
    if (k.includes("toy") || k.includes("chest") || k.includes("play")) return "toychest";
    if (zoneId === "shelf") return "bookshelf";
    if (zoneId === "laundry") return "laundry";
    return "toychest";
  }

  function renderZoneSVG(zoneId, labelText) {
    if (typeof window.renderZoneArt === "function") {
      return window.renderZoneArt(getZoneArtKey(zoneId, labelText));
    }
    return "";
  }

  // ---------- Unified Pointer-Event Drag (Works on Mobile Touch, Android WebView & Desktop!) ----------
  function attachPointerDrag(el, { dropSelector, onTap, onDrop, onStart, ghostHTML }) {
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let ghost = null;
    let activeTarget = null;
    let pointerId = null;

    function clearHighlight() {
      if (activeTarget) activeTarget.classList.remove("over");
      activeTarget = null;
    }

    function cleanup() {
      if (ghost) { ghost.remove(); ghost = null; }
      clearHighlight();
      el.classList.remove("dragging-source");
      dragging = false;
      pointerId = null;
    }

    el.addEventListener("pointerdown", (e) => {
      if (e.button && e.button !== 0) return;
      if (el.classList.contains("matched-src")) return;
      pointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      moved = false;
      dragging = true;
      try { el.setPointerCapture(pointerId); } catch (_) {}
    });

    el.addEventListener("pointermove", (e) => {
      if (!dragging || e.pointerId !== pointerId) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > 8) {
        moved = true;
        onStart?.();
        el.classList.add("dragging-source");
        ghost = document.createElement("div");
        ghost.className = "drag-ghost";
        ghost.innerHTML = ghostHTML();
        document.body.appendChild(ghost);
      }
      if (moved && ghost) {
        e.preventDefault();
        ghost.style.left = e.clientX + "px";
        ghost.style.top = e.clientY + "px";
        const hits = document.elementsFromPoint(e.clientX, e.clientY);
        const target = hits.find((node) => node.matches && node.matches(dropSelector)) || null;
        if (target !== activeTarget) {
          clearHighlight();
          activeTarget = target;
          if (activeTarget) activeTarget.classList.add("over");
        }
      }
    });

    el.addEventListener("pointerup", (e) => {
      if (!dragging || e.pointerId !== pointerId) return;
      try { el.releasePointerCapture(pointerId); } catch (_) {}
      const target = activeTarget;
      const didMove = moved;
      cleanup();
      if (didMove) {
        if (target) onDrop(target);
      } else {
        onTap?.();
      }
    });

    el.addEventListener("pointercancel", () => cleanup());
  }

  function isLevelUnlocked() {
    return true; // App is 100% free; all levels available to families.
  }

  const LEVEL_SWATCHES = {
    1: "#8D9482", 2: "#74AEBE", 3: "#C48E9B", 4: "#C2A46C", 5: "#95AC6B",
    6: "#69A891", 7: "#C49078", 8: "#677299", 9: "#5F9184", 10: "#A382A8"
  };

  function renderLevels() {
    const grid = document.getElementById("levelGrid");
    if (!grid) return;
    grid.innerHTML = "";
    LEVELS.forEach((lvl) => {
      const done = completedLevels.has(lvl.lvl);
      const progOk = isLevelUnlocked(lvl);
      const payLocked = false;
      const doneCount = lvl.tasks.filter((t) => completedTasks.has(t.id)).length;
      const pct = Math.round((doneCount / lvl.taskCount) * 100);
      const locked = !progOk || payLocked;

      const el = document.createElement("button");
      el.type = "button";
      el.className = "pack-card" + (locked ? " locked" : "") + (lvl.lvl === activeLvl ? " active" : "");
      el.setAttribute("aria-pressed", String(lvl.lvl === activeLvl));

      let badge = done ? (lang === "ar" ? "✅ تم" : "✅ DONE")
        : !progOk ? (lang === "ar" ? `🔒 أنهِ ${lvl.lvl - 1}` : `🔒 Finish L${lvl.lvl - 1}`)
        : payLocked ? (lang === "ar" ? "🔒 للآباء" : "🔒 Parents")
        : (lang === "ar" ? "▶ العب" : "▶ PLAY");
      const badgeCls = done ? "badge badge-done" : locked ? "badge badge-lock" : "badge";
      const swatch = LEVEL_SWATCHES[lvl.lvl] || "#8D9482";

      el.innerHTML = `
        <span class="${badgeCls}">${badge}</span>
        <div class="pack-card-title"><span class="pack-card-dot" style="background:${swatch}"></span>${lang === "ar" ? lvl.title_ar : lvl.title_en}</div>
        <div>
          <div class="pack-card-meta">${doneCount} / ${lvl.taskCount} ${lang === "ar" ? "مهمة" : "tasks"}</div>
          <div class="pack-mini-bar"><span style="width:${pct}%; background:${swatch}"></span></div>
        </div>
      `;
      el.onclick = () => {
        if (!progOk) {
          chime(false);
          showToast(
            lang === "ar" ? `أكمل المستوى ${lvl.lvl - 1} أولاً!` : `Finish Level ${lvl.lvl - 1} first!`,
            false
          );
          return;
        }
        if (payLocked) { openParentGate(); return; }
        window.LittleOmarSFX?.click();
        activeLvl = lvl.lvl;
        selectedTileId = null;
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
    if (!stage || !lvl) return;

    // Apply unique level visual theme + trigger smooth entrance animation
    document.body.dataset.theme = `lvl-${lvl.lvl}`;
    stage.classList.remove("level-enter");
    void stage.offsetWidth;
    stage.classList.add("level-enter");

    const promptText = lang === "ar"
      ? "اسحب أو اضغط كل عنصر وضعه في مكانه الصحيح!"
      : "Drag or tap each item and place it on the matching object!";

    stage.innerHTML = `
      <div class="section-head" style="margin-bottom:4px;">
        <span class="badge">${lang === "ar" ? `المستوى ${lvl.lvl}` : `LEVEL ${lvl.lvl}`} • ${lvl.taskCount}</span>
        <div class="stage-controls">
          <span id="lvlProgress" style="font-weight:900; font-size:14px;"></span>
          <button id="listenLvlBtn" type="button" class="btn btn-voice" aria-label="Listen">🔊 ${lang === "ar" ? "استمع" : "Listen"}</button>
        </div>
      </div>
      <h2 class="stage-title">${lang === "ar" ? lvl.title_ar : lvl.title_en}</h2>
      <p class="stage-sub">${promptText}</p>
      <div class="room-stage">
        <div id="zones" class="zones"></div>
        <div class="room-rug"></div>
      </div>
      <div id="tray" class="tray"></div>
      <div id="winBox" class="win-banner hidden"></div>
      <button id="nextLvlBtn" type="button" class="btn btn-mint hidden" style="margin-top:12px; width:100%; font-size:16px;"></button>
    `;

    const zonesEl = stage.querySelector("#zones");
    const trayEl = stage.querySelector("#tray");

    stage.querySelector("#listenLvlBtn").onclick = () => {
      window.LittleOmarSFX?.say(`${lang === "ar" ? lvl.title_ar : lvl.title_en}. ${promptText}`, lang);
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
          ? `ممتاز! أنهيت المستوى ${lvl.lvl}! ⭐`
          : `Awesome! Level ${lvl.lvl} Complete! ⭐`;
        win.classList.remove("hidden");
        const nextBtn = stage.querySelector("#nextLvlBtn");
        if (lvl.lvl < LEVELS.length) {
          nextBtn.textContent = lang === "ar" ? `ابدأ المستوى ${lvl.lvl + 1} ←` : `Start Level ${lvl.lvl + 1} →`;
          nextBtn.classList.remove("hidden");
          nextBtn.onclick = () => {
            window.LittleOmarSFX?.click();
            activeLvl = lvl.lvl + 1;
            selectedTileId = null;
            renderLevels();
            renderGame();
            stage.scrollIntoView({ behavior: "smooth", block: "start" });
          };
        }
      }
    }

    function place(task, zoneEl) {
      if (!task || !zoneEl) return;
      if (task.target === zoneEl.dataset.zone) {
        chime(true);
        completedTasks.add(task.id);
        if (!starredTasks.has(task.id)) {
          starredTasks.add(task.id);
          stars += 1;
        }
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
      ze.setAttribute("role", "button");
      ze.setAttribute("aria-label", lang === "ar" ? z.label_ar : z.label_en);
      ze.innerHTML = `<div class="zone-title">${lang === "ar" ? z.label_ar : z.label_en}</div>${renderZoneSVG(z.id, z.label_en)}<div class="zone-items"></div>`;
      ze.onclick = () => {
        if (selectedTileId) {
          place(lvl.tasks.find((t) => t.id === selectedTileId), ze);
        } else {
          window.LittleOmarSFX?.say(lang === "ar" ? z.label_ar : z.label_en, lang);
        }
      };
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
      te.setAttribute("role", "button");
      const lblText = lang === "ar" ? t.label_ar : t.label_en;
      const artHTML = typeof window.renderItemArt === "function"
        ? window.renderItemArt(t.label_en, t.emoji, 68)
        : `<span class="em">${t.emoji}</span>`;
      te.innerHTML = `${artHTML}<span class="lbl">${lblText}</span>`;

      attachPointerDrag(te, {
        dropSelector: "#zones .zone",
        onStart: () => {
          window.LittleOmarSFX?.pickup();
          selectedTileId = t.id;
          trayEl.querySelectorAll(".tile").forEach((x) => x.classList.remove("selected"));
          te.classList.add("selected");
        },
        ghostHTML: () => `<div class="tile selected" style="width:92px;">${artHTML}</div>`,
        onDrop: (zoneEl) => place(t, zoneEl),
        onTap: () => {
          window.LittleOmarSFX?.pickup();
          window.LittleOmarSFX?.say(lblText, lang);
          trayEl.querySelectorAll(".tile").forEach((x) => x.classList.remove("selected"));
          selectedTileId = t.id;
          te.classList.add("selected");
        }
      });

      trayEl.appendChild(te);
    });

    checkWin();
  }

  // ---------- KAWAII SHADOW / SILHOUETTE MATCHING BOARD ----------
  function renderShadowGame() {
    const mount = document.getElementById("shadowStage");
    if (!mount || !window.KAWAII_SHADOW_SETS) return;
    const set = window.KAWAII_SHADOW_SETS[shadowSetIdx % window.KAWAII_SHADOW_SETS.length];
    const shuffled = [...set.keys].sort(() => Math.random() - 0.5);
    const matched = new Set();
    let pickedKey = null;
    const title = lang === "ar" ? set.title_ar : set.title_en;

    mount.innerHTML = `
      <div class="section-head" style="margin-bottom:6px;">
        <div>
          <span class="badge">✨ ${lang === "ar" ? "لعبة الظلال" : "SHADOW MATCH"}</span>
          <h2 class="stage-title">${title}</h2>
        </div>
        <div class="stage-controls">
          <button id="listenShadowBtn" type="button" class="btn btn-voice" aria-label="Listen">🔊</button>
          <button id="switchShadowBtn" type="button" class="btn btn-gold">${lang === "ar" ? "🔄 التالي" : "🔄 Next"}</button>
        </div>
      </div>
      <div class="shadow-board">
        <div class="kawaii-row" id="kawaiiTop"></div>
        <div class="white-divider"></div>
        <div class="kawaii-row" id="shadowBottom"></div>
      </div>
      <div id="shadowWin" class="win-banner hidden"></div>
    `;

    mount.querySelector("#listenShadowBtn").onclick = () => {
      window.LittleOmarSFX?.say(title, lang);
    };

    mount.querySelector("#switchShadowBtn").onclick = () => {
      window.LittleOmarSFX?.click();
      shadowSetIdx = (shadowSetIdx + 1) % window.KAWAII_SHADOW_SETS.length;
      renderShadowGame();
    };

    const topEl = mount.querySelector("#kawaiiTop");
    const botEl = mount.querySelector("#shadowBottom");

    function attemptMatch(key, slotEl) {
      if (!key || !slotEl || matched.has(slotEl.dataset.key)) return;
      if (key === slotEl.dataset.key) {
        matched.add(key);
        slotEl.classList.add("matched");
        slotEl.innerHTML = window.renderKawaiiSVG(key, false, 92)
          + `<div class="shadow-label">${window.getKawaiiLabel(key, lang)} ✓</div>`;
        const srcEl = topEl.querySelector(`[data-src="${key}"]`);
        if (srcEl) {
          srcEl.classList.remove("selected");
          srcEl.classList.add("matched-src");
        }
        pickedKey = null;
        if (matched.size === set.keys.length) {
          window.LittleOmarSFX?.levelUp(lang);
          launchConfetti();
          const wb = mount.querySelector("#shadowWin");
          wb.textContent = lang === "ar"
            ? "يا سلام! طابقت جميع الظلال بنجاح! 🎉"
            : "Yay! You matched every shadow! 🎉";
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
      d.dataset.src = k;
      d.setAttribute("role", "button");
      d.setAttribute("aria-label", window.getKawaiiLabel(k, lang));
      d.innerHTML = window.renderKawaiiSVG(k, false, 92);

      attachPointerDrag(d, {
        dropSelector: "#shadowBottom .shadow-slot",
        onStart: () => {
          window.LittleOmarSFX?.pickup();
          pickedKey = k;
          topEl.querySelectorAll(".kawaii-drag").forEach((x) => x.classList.remove("selected"));
          d.classList.add("selected");
        },
        ghostHTML: () => window.renderKawaiiSVG(k, false, 96),
        onDrop: (slotEl) => attemptMatch(k, slotEl),
        onTap: () => {
          if (matched.has(k)) return;
          window.LittleOmarSFX?.pickup();
          window.LittleOmarSFX?.say(window.getKawaiiLabel(k, lang), lang);
          topEl.querySelectorAll(".kawaii-drag").forEach((x) => x.classList.remove("selected"));
          pickedKey = k;
          d.classList.add("selected");
        }
      });

      topEl.appendChild(d);
    });

    shuffled.forEach((k) => {
      const s = document.createElement("div");
      s.className = "shadow-slot";
      s.dataset.key = k;
      s.setAttribute("role", "button");
      s.innerHTML = window.renderKawaiiSVG(k, true, 92);
      s.onclick = () => attemptMatch(pickedKey, s);
      botEl.appendChild(s);
    });
  }

  let gateAnswer = 7;
  let holdRaf = null;
  function stopHold() {
    if (holdRaf) cancelAnimationFrame(holdRaf);
    holdRaf = null;
    const bar = document.getElementById("holdBar");
    if (bar) bar.style.width = "0%";
  }
  function openParentGate() {
    stopHold();
    const x = 3 + Math.floor(Math.random() * 5), y = 2 + Math.floor(Math.random() * 4);
    gateAnswer = x + y;
    document.getElementById("gateQuestion").textContent = `${x} + ${y} = ?`;
    document.getElementById("gateInput").value = "";
    document.getElementById("gateError").classList.add("hidden");
    const holdStep = document.getElementById("holdStep");
    if (holdStep) holdStep.classList.remove("hidden");
    const hp = document.getElementById("holdPrompt");
    if (hp) hp.textContent = lang === "ar" ? "للكبار فقط: اضغط مع الاستمرار ٣ ثوانٍ." : "For grown-ups: press and hold the button for 3 seconds.";
    const hl = document.getElementById("holdBtnLabel");
    if (hl) hl.textContent = lang === "ar" ? "اضغط مطولاً ٣ ثوانٍ" : "Hold 3s";
    document.getElementById("gateStep").classList.add("hidden");
    document.getElementById("subStep").classList.add("hidden");
    document.getElementById("parentModal").classList.remove("hidden");
  }

  document.addEventListener("DOMContentLoaded", () => {
    saveState();
    updateStaticLabels();
    const sBtn = document.getElementById("soundBtn");
    if (sBtn) {
      sBtn.textContent = window.LittleOmarSFX?.isMuted() ? "🔇" : "🔊";
      sBtn.onclick = () => { sBtn.textContent = window.LittleOmarSFX.toggleMute() ? "🔇" : "🔊"; };
    }
    document.getElementById("langBtn").onclick = () => {
      window.LittleOmarSFX?.click();
      lang = lang === "en" ? "ar" : "en";
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
      document.body.classList.toggle("rtl", lang === "ar");
      updateStaticLabels();
      renderLevels();
      renderGame();
      renderShadowGame();
    };
    document.getElementById("subOpenBtn").onclick = openParentGate;
    document.getElementById("closeModalBtn").onclick = () => {
      stopHold();
      document.getElementById("parentModal").classList.add("hidden");
    };
    const holdBtn = document.getElementById("holdGateBtn");
    if (holdBtn) {
      const startHold = (e) => {
        e.preventDefault();
        stopHold();
        const bar = document.getElementById("holdBar");
        const start = performance.now();
        const HOLD_MS = 3000;
        const tick = (now) => {
          const pct = Math.min(100, ((now - start) / HOLD_MS) * 100);
          if (bar) bar.style.width = `${pct}%`;
          if (pct >= 100) {
            stopHold();
            window.LittleOmarSFX?.click();
            document.getElementById("holdStep").classList.add("hidden");
            document.getElementById("gateStep").classList.remove("hidden");
            document.getElementById("gateInput").focus();
            return;
          }
          holdRaf = requestAnimationFrame(tick);
        };
        holdRaf = requestAnimationFrame(tick);
      };
      holdBtn.addEventListener("pointerdown", startHold);
      holdBtn.addEventListener("pointerup", stopHold);
      holdBtn.addEventListener("pointerleave", stopHold);
      holdBtn.addEventListener("pointercancel", stopHold);
    }
    document.getElementById("gateCheckBtn").onclick = () => {
      const val = parseInt(document.getElementById("gateInput").value, 10);
      if (val === gateAnswer) {
        document.getElementById("gateError").classList.add("hidden");
        document.getElementById("gateStep").classList.add("hidden");
        document.getElementById("subStep").classList.remove("hidden");
      } else {
        chime(false);
        const err = document.getElementById("gateError");
        err.textContent = lang === "ar" ? "جرّب مرة أخرى!" : "Try again!";
        err.classList.remove("hidden");
      }
    };
    const resetLvlBtn = document.getElementById("resetLvlBtn");
    if (resetLvlBtn) {
      resetLvlBtn.onclick = () => {
        const lvl = LEVELS.find((x) => x.lvl === activeLvl) || LEVELS[0];
        if (lvl) {
          lvl.tasks.forEach((t) => completedTasks.delete(t.id));
          completedLevels.delete(lvl.lvl);
        }
        selectedTileId = null;
        saveState();
        document.getElementById("parentModal").classList.add("hidden");
        showToast(lang === "ar" ? "أعيد المستوى بدون نجوم إضافية." : "Level reset (no extra stars on replay).");
        renderLevels();
        renderGame();
      };
    }
    const resetAllBtn = document.getElementById("resetAllBtn");
    if (resetAllBtn) {
      resetAllBtn.onclick = () => {
        completedLevels.clear();
        completedTasks.clear();
        starredTasks.clear();
        stars = 0;
        activeLvl = 1;
        selectedTileId = null;
        saveState();
        document.getElementById("parentModal").classList.add("hidden");
        showToast(lang === "ar" ? "تم إعادة تعيين التقدم." : "Progress reset.");
        renderLevels();
        renderGame();
      };
    }
    renderLevels();
    renderGame();
    renderShadowGame();
  });
})();

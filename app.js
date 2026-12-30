(function () {
  const LEVELS = window.LITTLE_OMAR_LEVELS || [];
  const DONE_KEY = "little_omar_completed_levels_v1";
  const TASKS_DONE_KEY = "little_omar_completed_tasks_v1";
  const STARRED_TASKS_KEY = "little_omar_starred_tasks_v1";
  const STICKERS_KEY = "little_omar_stickers_v1";

  let lang = "en";
  let view = "home"; // "home" | "play" | "puzzles" | "shadow" | "stickers"
  let completedLevels = new Set(safeJSON(localStorage.getItem(DONE_KEY), []));
  let completedTasks = new Set(safeJSON(localStorage.getItem(TASKS_DONE_KEY), []));
  let starredTasks = new Set(safeJSON(localStorage.getItem(STARRED_TASKS_KEY), []));
  let stickers = new Set(safeJSON(localStorage.getItem(STICKERS_KEY), []));
  let stars = parseInt(localStorage.getItem("little_omar_stars") || "0", 10) || 0;
  let activeLvl = pickInitialLevel();
  let shadowSetIdx = 0;
  let missCountForItem = 0;
  let idleTimer = null;
  let toastTimer = null;
  let hasUserGesture = false;

  const LEVEL_COLORS = {
    1: "#2FA8A0", 2: "#5FA8D3", 3: "#F07156", 4: "#D69E2E", 5: "#5F995B",
    6: "#72A96B", 7: "#C8643C", 8: "#475580", 9: "#2B8A82", 10: "#E6A92E"
  };

  function safeJSON(str, fallback) {
    try { return JSON.parse(str || "null") || fallback; } catch (_) { return fallback; }
  }

  function pickInitialLevel() {
    const next = LEVELS.find((l) => !completedLevels.has(l.lvl));
    return next ? next.lvl : 1;
  }

  function saveState() {
    localStorage.setItem(DONE_KEY, JSON.stringify([...completedLevels]));
    localStorage.setItem(TASKS_DONE_KEY, JSON.stringify([...completedTasks]));
    localStorage.setItem(STARRED_TASKS_KEY, JSON.stringify([...starredTasks]));
    localStorage.setItem(STICKERS_KEY, JSON.stringify([...stickers]));
    localStorage.setItem("little_omar_stars", String(stars));
    const num = document.getElementById("starCountNum");
    if (num) num.textContent = String(stars);
  }

  function showToast(msg, speakIt = false) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2400);
    if (speakIt) window.LittleOmarSFX?.say(msg, lang);
  }

  function clearIdle() {
    if (idleTimer) {
      clearTimeout(idleTimer);
      idleTimer = null;
    }
  }

  function scheduleIdleNudge(el) {
    clearIdle();
    if (!el) return;
    idleTimer = setTimeout(() => {
      if (el && el.isConnected) el.classList.add("idle-nudge");
    }, 3800);
  }

  function soundIconSVG(muted) {
    if (muted) {
      return `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M22 9l-6 6M16 9l6 6"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9 9 0 0 1 0 14"/>
    </svg>`;
  }

  function starPipSVG(filled) {
    return filled
      ? `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 2.2l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.2z" fill="#F2C14E" stroke="#C89322" stroke-width="1.3" stroke-linejoin="round"/></svg>`
      : `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle class="star-pip-dot" cx="12" cy="12" r="7"/></svg>`;
  }

  function starBurstAt(cx, cy) {
    const layer = document.getElementById("fxLayer");
    if (!layer) return;
    const colors = ["#F2C14E", "#2FA8A0", "#F07156", "#88B87E"];
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const dist = 44 + Math.random() * 24;
      const el = document.createElement("div");
      el.className = "burst-star";
      el.style.left = `${cx}px`;
      el.style.top = `${cy}px`;
      el.style.setProperty("--dx", `${Math.cos(ang) * dist}px`);
      el.style.setProperty("--dy", `${Math.sin(ang) * dist}px`);
      el.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 2l2.6 5.3 5.9.8-4.3 4.1 1 5.8L12 15.2 6.8 18l1-5.8L3.5 8.1l5.9-.8z" fill="${colors[i % colors.length]}"/></svg>`;
      layer.appendChild(el);
      setTimeout(() => el.remove(), 700);
    }
  }

  function launchConfetti() {
    const layer = document.getElementById("fxLayer");
    if (!layer) return;
    const colors = ["#F2C14E", "#2FA8A0", "#F07156", "#88B87E", "#FFE8A3", "#5FA8D3"];
    for (let i = 0; i < 36; i++) {
      const p = document.createElement("div");
      p.className = "confetti-piece";
      p.style.left = `${4 + Math.random() * 92}%`;
      p.style.background = colors[i % colors.length];
      p.style.animationDuration = `${1.2 + Math.random() * 0.9}s`;
      layer.appendChild(p);
      setTimeout(() => p.remove(), 2200);
    }
  }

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

  function shortLevelTitle(lvl) {
    const raw = lang === "ar" ? lvl.title_ar : lvl.title_en;
    return raw.replace(/^(Level\s+\d+:\s*|المستوى\s+[\d٠-٩]+:\s*)/, "");
  }

  function updateStaticChrome() {
    document.getElementById("brandTitle").textContent = lang === "ar" ? "عمر الصغير" : "Little Omar";
    document.getElementById("langBtn").textContent = lang === "ar" ? "EN" : "ع";
    document.getElementById("langBtn").setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
    document.getElementById("homeBtn").setAttribute("aria-label", lang === "ar" ? "الرئيسية" : "Home Map");
    document.getElementById("parentBtn").setAttribute("aria-label", lang === "ar" ? "الآباء" : "Parents");
    document.getElementById("parentTitle").textContent = lang === "ar" ? "منطقة الآباء" : "Parent Zone";
    document.getElementById("resetLvlTitle").textContent = lang === "ar" ? "إعادة هذا المستوى" : "Reset This Level";
    document.getElementById("resetLvlDesc").textContent = lang === "ar" ? "أعد اللعب بدون نجوم إضافية" : "Replay current level without adding extra stars";
    document.getElementById("resetLvlBtn").textContent = lang === "ar" ? "إعادة" : "Replay";
    document.getElementById("resetAllTitle").textContent = lang === "ar" ? "مسح التقدم" : "Reset Progress";
    document.getElementById("resetAllDesc").textContent = lang === "ar" ? "مسح كل النجوم والملصقات والمستويات" : "Clear all stars & completed levels";
    document.getElementById("resetAllBtn").textContent = lang === "ar" ? "مسح" : "Reset";
    document.getElementById("freeNotice").textContent = lang === "ar"
      ? "تطبيق عمر الصغير مجاني بالكامل صدقة جارية — بدون إعلانات أو اشتراكات."
      : "Little Omar is 100% free as a Sadaqah Jariyah — no ads, no subscriptions, no paid tiers.";

    const sBtn = document.getElementById("soundBtn");
    if (sBtn) sBtn.innerHTML = soundIconSVG(window.LittleOmarSFX?.isMuted());

    const avatar = document.getElementById("brandAvatar");
    if (avatar && typeof window.renderOmarMascot === "function") {
      avatar.innerHTML = window.renderOmarMascot("idle", 42);
    }
    const homeBtn = document.getElementById("homeBtn");
    const showBack = view !== "home";
    homeBtn.classList.toggle("hidden", !showBack);
    avatar.classList.toggle("hidden", true);

    // Floating bottom pill nav labels, active state & hide during active sorting Play
    const pill = document.getElementById("bottomPill");
    if (pill) {
      pill.classList.toggle("hidden", view === "play");
      // Hide redundant topbar lock icon when bottom pill (with Parents tab) is visible
      const parentBtn = document.getElementById("parentBtn");
      if (parentBtn) parentBtn.classList.toggle("hidden", view !== "play");
      const labels = lang === "ar"
        ? { nav_home: "الرئيسية", nav_puzzles: "الألغاز", nav_shadows: "الظلال", nav_stickers: "الملصقات", nav_parents: "الأهل" }
        : { nav_home: "Home", nav_puzzles: "Puzzles", nav_shadows: "Shadows", nav_stickers: "Stickers", nav_parents: "Parents" };
      pill.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.dataset.i18n;
        if (labels[key]) el.textContent = labels[key];
      });
      pill.querySelectorAll("[data-nav]").forEach((btn) => {
        const nav = btn.dataset.nav;
        if (nav === view) btn.setAttribute("aria-current", "page");
        else btn.removeAttribute("aria-current");
      });
    }
  }

  function setView(nextView) {
    clearIdle();
    if (view === "puzzles" && nextView !== "puzzles") {
      window.LittleOmarPuzzleGame?.destroy?.();
    }
    view = nextView;
    document.body.dataset.view = nextView;
    ["viewHome", "viewPlay", "viewPuzzles", "viewShadow", "viewStickers"].forEach((id) => {
      document.getElementById(id)?.classList.add("hidden");
    });
    updateStaticChrome();

    if (nextView === "home") {
      document.body.dataset.theme = "home";
      document.getElementById("viewHome").classList.remove("hidden");
      renderHome();
    } else if (nextView === "play") {
      document.getElementById("viewPlay").classList.remove("hidden");
      renderPlay();
    } else if (nextView === "puzzles") {
      document.body.dataset.theme = "puzzles";
      document.getElementById("viewPuzzles").classList.remove("hidden");
      window.LittleOmarPuzzleGame?.mount(document.getElementById("viewPuzzles"), {
        getLang: () => lang,
        addStars: (n) => { stars += n; saveState(); },
        showToast,
        starBurstAt,
        launchConfetti
      });
    } else if (nextView === "shadow") {
      document.body.dataset.theme = "shadow";
      document.getElementById("viewShadow").classList.remove("hidden");
      renderShadow();
    } else if (nextView === "stickers") {
      document.body.dataset.theme = "stickers";
      document.getElementById("viewStickers").classList.remove("hidden");
      renderStickers();
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ---------- Unified Pointer-Event Drag (Mobile Touch + Android WebView + Desktop) ----------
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
      hasUserGesture = true;
      if (e.button && e.button !== 0) return;
      if (el.classList.contains("matched-src")) return;
      el.classList.remove("idle-nudge");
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
        ghost.style.left = `${e.clientX}px`;
        ghost.style.top = `${e.clientY}px`;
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
        if (target) onDrop(target, e.clientX, e.clientY);
      } else {
        onTap?.();
      }
    });

    el.addEventListener("pointercancel", () => cleanup());
  }

  // ---------- HOME / T3 SOFT GARDEN TRAIL ----------
  const PASTEL_NODES = {
    1: "#BCEEEB", 2: "#FCD8BA", 3: "#FFE08A", 4: "#C9EBB8", 5: "#FADCD9",
    6: "#D5EFFB", 7: "#FCD8BA", 8: "#D5EFFB", 9: "#BCEEEB", 10: "#FFE08A"
  };

  function renderHome() {
    const mount = document.getElementById("viewHome");
    if (!mount) return;
    const playLabel = lang === "ar" ? "العب الآن" : "Play";
    const curLvlObj = LEVELS.find((l) => l.lvl === activeLvl) || LEVELS[0];
    const curTitle = curLvlObj ? shortLevelTitle(curLvlObj) : "";

    // Evenly spaced S-curve coordinates (zero node/label collisions)
    const nodeCoords = [
      { x: 50, y: 6 },  { x: 74, y: 15.5 }, { x: 50, y: 25 }, { x: 26, y: 34.5 }, { x: 50, y: 44 },
      { x: 74, y: 54 }, { x: 50, y: 63.5 }, { x: 26, y: 73 }, { x: 50, y: 82.5 }, { x: 50, y: 92.5 }
    ];

    mount.innerHTML = `
      <div class="trail-hero">
        <div class="trail-clouds" aria-hidden="true">
          <svg viewBox="0 0 390 90" preserveAspectRatio="xMidYMin slice">
            <g fill="#FFFFFF" opacity="0.72">
              <circle cx="148" cy="18" r="12"/><circle cx="164" cy="12" r="15"/><circle cx="180" cy="18" r="11"/><rect x="148" y="16" width="32" height="14" rx="7"/>
              <circle cx="332" cy="22" r="12"/><circle cx="348" cy="16" r="15"/><circle cx="364" cy="22" r="11"/><rect x="332" y="20" width="32" height="14" rx="7"/>
            </g>
          </svg>
        </div>
        <div class="trail-omar-row">
          <div class="omar-hero-wrap">${window.renderOmarMascot("cheer", 92)}</div>
          <button id="heroPlayBtn" type="button" class="trail-cur-pill">
            <span class="trail-cur-badge" dir="ltr">${activeLvl}</span>
            <span class="trail-cur-text">
              <strong>${curTitle}</strong>
              <small>${playLabel} ›</small>
            </span>
          </button>
        </div>
      </div>

      <div class="trail-stage">
        <svg class="trail-svg-bg" viewBox="0 0 390 880" preserveAspectRatio="none" aria-hidden="true">
          <!-- Decorative layered storybook meadow trees framing the sides (never overlapping nodes) -->
          <g opacity="0.96">
            <g transform="translate(34,132)">
              <rect x="-6" y="10" width="12" height="28" rx="5" fill="#9A6E4B"/>
              <circle cx="-12" cy="4" r="18" fill="#5F995B"/>
              <circle cx="12" cy="5" r="17" fill="#5F995B"/>
              <circle cx="0" cy="-12" r="22" fill="#6FB365"/>
              <circle cx="-6" cy="-14" r="14" fill="#8CD07E" opacity="0.72"/>
            </g>
            <g transform="translate(352,334)">
              <rect x="-6" y="10" width="12" height="30" rx="5" fill="#9A6E4B"/>
              <circle cx="-14" cy="4" r="19" fill="#528E4F"/>
              <circle cx="13" cy="6" r="18" fill="#528E4F"/>
              <circle cx="0" cy="-12" r="24" fill="#64A95C"/>
              <circle cx="-6" cy="-16" r="14" fill="#84C877" opacity="0.7"/>
            </g>
            <g transform="translate(34,548)">
              <rect x="-6" y="10" width="12" height="28" rx="5" fill="#9A6E4B"/>
              <circle cx="-12" cy="4" r="17" fill="#5F995B"/>
              <circle cx="12" cy="5" r="17" fill="#5F995B"/>
              <circle cx="0" cy="-11" r="21" fill="#72B668"/>
              <circle cx="-5" cy="-14" r="13" fill="#92D485" opacity="0.7"/>
            </g>
            <g transform="translate(354,712)">
              <rect x="-6" y="10" width="12" height="26" rx="5" fill="#9A6E4B"/>
              <circle cx="-12" cy="4" r="17" fill="#528E4F"/>
              <circle cx="11" cy="5" r="16" fill="#528E4F"/>
              <circle cx="0" cy="-10" r="20" fill="#64A95C"/>
              <circle cx="-5" cy="-13" r="12" fill="#86CB79" opacity="0.7"/>
            </g>
          </g>
          <!-- Winding sandstone stepping-stone trail -->
          <path d="M195,52 C305,90 315,170 235,216 C160,260 80,270 100,326 C122,385 288,412 288,476 C288,542 110,590 100,645 C92,695 195,728 195,818"
            fill="none" stroke="#C9A06E" stroke-width="58" stroke-linecap="round"/>
          <path d="M195,52 C305,90 315,170 235,216 C160,260 80,270 100,326 C122,385 288,412 288,476 C288,542 110,590 100,645 C92,695 195,728 195,818"
            fill="none" stroke="#E6C79C" stroke-width="48" stroke-linecap="round"/>
          <path d="M195,52 C305,90 315,170 235,216 C160,260 80,270 100,326 C122,385 288,412 288,476 C288,542 110,590 100,645 C92,695 195,728 195,818"
            fill="none" stroke="#FFF3DA" stroke-width="6" stroke-dasharray="14 18" stroke-linecap="round" opacity="0.72"/>
        </svg>
        <div id="levelMap" class="trail-nodes"></div>
      </div>
    `;

    mount.querySelector("#heroPlayBtn").onclick = () => {
      hasUserGesture = true;
      window.LittleOmarSFX?.click();
      setView("play");
    };

    const nodesWrap = mount.querySelector("#levelMap");
    LEVELS.forEach((lvl, idx) => {
      const done = completedLevels.has(lvl.lvl);
      const doneCount = lvl.tasks.filter((t) => completedTasks.has(t.id)).length;
      const isCurrent = lvl.lvl === activeLvl;
      const pastel = PASTEL_NODES[lvl.lvl] || "#BCEEEB";
      const accent = LEVEL_COLORS[lvl.lvl] || "#2FA8A0";
      const pos = nodeCoords[idx] || { x: 50, y: 10 + idx * 9 };
      const node = document.createElement("button");
      node.type = "button";
      node.className = "trail-node" + (done ? " done" : "") + (isCurrent ? " current" : "");
      node.style.left = `${lang === "ar" ? 100 - pos.x : pos.x}%`;
      node.style.top = `${pos.y}%`;
      node.setAttribute("aria-label", `${lang === "ar" ? lvl.title_ar : lvl.title_en}`);
      const filledDots = Math.round((doneCount / lvl.taskCount) * 5);
      const dotsHTML = Array.from({ length: 5 }, (_, i) =>
        `<span class="lvl-mini-dot${i < filledDots ? " filled" : ""}"></span>`
      ).join("");
      node.innerHTML = `
        <span class="trail-circle" style="background:${done ? "#C9EBB8" : pastel}; border-color:${done ? "#5F995B" : accent}" dir="ltr">
          <span class="trail-num" style="color:${done ? "#2F662B" : "#3B2314"}">${done ? "✓" : lvl.lvl}</span>
        </span>
        <span class="trail-label">${shortLevelTitle(lvl)}</span>
        <span class="lvl-mini-dots" aria-hidden="true">${dotsHTML}</span>
      `;
      node.onclick = () => {
        hasUserGesture = true;
        window.LittleOmarSFX?.click();
        activeLvl = lvl.lvl;
        setView("play");
      };
      nodesWrap.appendChild(node);
    });
  }

  // ---------- PLAY VIEW (BIG SINGLE ACTIVE ITEM + VISUAL PIPS + WARM JUICE) ----------
  function renderPlay() {
    const lvl = LEVELS.find((x) => x.lvl === activeLvl) || LEVELS[0];
    const mount = document.getElementById("viewPlay");
    if (!mount || !lvl) return;

    document.body.dataset.theme = `lvl-${lvl.lvl}`;
    missCountForItem = 0;

    const remainingTasks = lvl.tasks.filter((t) => !completedTasks.has(t.id));
    const doneCount = lvl.taskCount - remainingTasks.length;

    // Celebration screen when all 10 tasks in this level are complete
    if (remainingTasks.length === 0) {
      const firstTime = !completedLevels.has(lvl.lvl);
      completedLevels.add(lvl.lvl);
      stickers.add(lvl.lvl);
      saveState();
      if (firstTime) {
        window.LittleOmarSFX?.levelUp(lang);
        launchConfetti();
      }
      const stMeta = window.getStickerMeta(lvl.lvl);
      mount.innerHTML = `
        <div class="celebration">
          <div>${window.renderOmarMascot("cheer", 132)}</div>
          <div class="celebration-sticker">${window.renderStickerSVG(lvl.lvl, 124, false)}</div>
          <h2 class="celebration-title">${lang === "ar" ? "يا سلام! أحسنت!" : "Yay! You Did It!"}</h2>
          <p class="celebration-sub">${lang === "ar" ? `ربحت ملصق: ${stMeta.ar}` : `New Sticker: ${stMeta.en}`}</p>
          <div class="celebration-actions">
            ${lvl.lvl < LEVELS.length ? `
              <button id="nextLvlBtn" type="button" class="cta-btn cta-teal home-sub-btn">
                <span>${lang === "ar" ? `المستوى ${lvl.lvl + 1}` : `Level ${lvl.lvl + 1}`}</span>
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" class="dir-arrow" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
              </button>` : ""}
            <button id="bonusShadowBtn" type="button" class="cta-btn cta-saffron home-sub-btn">
              <span>${lang === "ar" ? "لعبة الظلال" : "Shadow Match"}</span>
            </button>
          </div>
        </div>
      `;
      const nextBtn = mount.querySelector("#nextLvlBtn");
      if (nextBtn) {
        nextBtn.onclick = () => {
          window.LittleOmarSFX?.click();
          activeLvl = lvl.lvl + 1;
          renderPlay();
        };
      }
      mount.querySelector("#bonusShadowBtn").onclick = () => {
        window.LittleOmarSFX?.click();
        setView("shadow");
      };
      return;
    }

    const activeTask = remainingTasks[0];
    const itemLabel = lang === "ar" ? activeTask.label_ar : activeTask.label_en;

    const pipsHTML = lvl.tasks.map((_, i) =>
      `<span class="star-pip${i < doneCount ? " filled" : ""}">${starPipSVG(i < doneCount)}</span>`
    ).join("");

    mount.innerHTML = `
      <div class="play-header">
        <div class="play-meta">
          <div id="omarBuddy" class="omar-buddy">${window.renderOmarMascot("idle", 58)}</div>
          <h2 class="play-title">${shortLevelTitle(lvl)}</h2>
        </div>
        <button id="listenBtn" type="button" class="icon-btn icon-btn-lg" aria-label="${lang === "ar" ? "استمع" : "Listen"}">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9 9 0 0 1 0 14"/>
          </svg>
        </button>
      </div>
      <div id="starPips" class="star-pips" aria-label="${doneCount} of ${lvl.taskCount}">${pipsHTML}</div>
      <div id="zones" class="zones"></div>
      <div class="active-dock">
        <div class="item-stack">
          <div class="item-shadow" aria-hidden="true"></div>
          <div id="activeItem" class="hero-item" role="button" tabindex="0" aria-label="${itemLabel}">
            ${window.renderItemArt(activeTask.label_en, activeTask.emoji, 146)}
            <span class="hero-item-label">${itemLabel}</span>
          </div>
        </div>
        <div id="cheerBubble" class="cheer-bubble" aria-live="polite"></div>
      </div>
    `;

    const buddyEl = mount.querySelector("#omarBuddy");
    const bubbleEl = mount.querySelector("#cheerBubble");
    const activeItemEl = mount.querySelector("#activeItem");
    const zonesEl = mount.querySelector("#zones");

    function setOmarMood(mood, msg = "") {
      buddyEl.innerHTML = window.renderOmarMascot(mood, 58);
      if (bubbleEl) bubbleEl.textContent = msg;
    }

    mount.querySelector("#listenBtn").onclick = () => {
      hasUserGesture = true;
      window.LittleOmarSFX?.say(itemLabel, lang);
      activeItemEl.classList.remove("selected");
      void activeItemEl.offsetWidth;
      activeItemEl.classList.add("selected");
    };

    function attemptPlace(zoneEl, cx, cy) {
      if (!zoneEl || !activeTask) return;
      clearIdle();
      if (zoneEl.dataset.zone === activeTask.target) {
        const rect = zoneEl.getBoundingClientRect();
        starBurstAt(cx ?? rect.left + rect.width / 2, cy ?? rect.top + rect.height / 2);
        zoneEl.classList.remove("squash", "hint-halo", "hint-wiggle");
        void zoneEl.offsetWidth;
        zoneEl.classList.add("squash");

        window.LittleOmarSFX?.success(lang);
        setOmarMood("cheer", lang === "ar" ? "يا سلام!" : "Yay!");
        completedTasks.add(activeTask.id);
        if (!starredTasks.has(activeTask.id)) {
          starredTasks.add(activeTask.id);
          stars += 1;
        }
        saveState();

        setTimeout(() => {
          if (view === "play") renderPlay();
        }, 420);
      } else {
        // Warm encouraging miss feedback: float back + wiggle RIGHT target!
        missCountForItem += 1;
        window.LittleOmarSFX?.wrong(lang);
        setOmarMood(
          "encourage",
          lang === "ar" ? "لنجرّب هذا المكان!" : "Let's try this one!"
        );
        const rightZone = zonesEl.querySelector(`[data-zone="${activeTask.target}"]`);
        if (rightZone) {
          rightZone.classList.remove("hint-wiggle");
          void rightZone.offsetWidth;
          rightZone.classList.add("hint-wiggle");
          if (missCountForItem >= 2) rightZone.classList.add("hint-halo");
        }
        scheduleIdleNudge(activeItemEl);
      }
    }

    lvl.zones.forEach((z) => {
      const ze = document.createElement("div");
      ze.className = "zone";
      ze.dataset.zone = z.id;
      ze.setAttribute("role", "button");
      ze.setAttribute("tabindex", "0");
      const zLabel = lang === "ar" ? z.label_ar : z.label_en;
      const placed = lvl.tasks.filter((t) => completedTasks.has(t.id) && t.target === z.id);
      const placedHTML = placed.map((t) =>
        `<span class="placed-mini" aria-hidden="true">${window.renderItemArt(t.label_en, t.emoji, 26)}</span>`
      ).join("");
      ze.innerHTML = `
        <div class="zone-title">${zLabel}</div>
        ${window.renderZoneArt(getZoneArtKey(z.id, z.label_en))}
        <div class="zone-placed">${placedHTML}</div>
      `;
      ze.onclick = () => {
        hasUserGesture = true;
        attemptPlace(ze);
      };
      zonesEl.appendChild(ze);
    });

    attachPointerDrag(activeItemEl, {
      dropSelector: "#zones .zone",
      onStart: () => {
        window.LittleOmarSFX?.pickup();
        activeItemEl.classList.add("selected");
      },
      ghostHTML: () => window.renderItemArt(activeTask.label_en, activeTask.emoji, 128),
      onDrop: (zoneEl, cx, cy) => {
        activeItemEl.classList.remove("selected");
        attemptPlace(zoneEl, cx, cy);
      },
      onTap: () => {
        window.LittleOmarSFX?.pickup();
        window.LittleOmarSFX?.say(itemLabel, lang);
        activeItemEl.classList.add("selected");
        scheduleIdleNudge(activeItemEl);
      }
    });

    if (hasUserGesture) {
      window.LittleOmarSFX?.say(itemLabel, lang);
    }
    scheduleIdleNudge(activeItemEl);
  }

  // ---------- DEDICATED SHADOW MATCH VIEW ----------
  function renderShadow() {
    const mount = document.getElementById("viewShadow");
    if (!mount || !window.KAWAII_SHADOW_SETS) return;
    const set = window.KAWAII_SHADOW_SETS[shadowSetIdx % window.KAWAII_SHADOW_SETS.length];
    const shuffled = [...set.keys].sort(() => Math.random() - 0.5);
    const matched = new Set();
    let pickedKey = null;
    const title = lang === "ar" ? set.title_ar : set.title_en;

    function updateShadowPips() {
      const el = mount.querySelector("#shadowPips");
      if (!el) return;
      el.innerHTML = set.keys.map((_, i) =>
        `<span class="star-pip${i < matched.size ? " filled" : ""}">${starPipSVG(i < matched.size)}</span>`
      ).join("");
    }

    mount.innerHTML = `
      <div class="shadow-header">
        <div class="play-meta">
          <div id="shadowOmar" class="omar-buddy">${window.renderOmarMascot("idle", 56)}</div>
          <h2 class="shadow-title">${title}</h2>
        </div>
        <button id="nextShadowBtn" type="button" class="icon-btn icon-btn-lg" aria-label="${lang === "ar" ? "التالي" : "Next set"}">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>
          </svg>
        </button>
      </div>
      <div id="shadowPips" class="star-pips"></div>
      <div class="shadow-board">
        <div id="kawaiiTop" class="kawaii-row"></div>
        <div class="shadow-divider"></div>
        <div id="shadowBottom" class="kawaii-row"></div>
      </div>
      <div id="shadowWin" class="celebration hidden"></div>
    `;

    updateShadowPips();
    mount.querySelector("#nextShadowBtn").onclick = () => {
      window.LittleOmarSFX?.click();
      shadowSetIdx = (shadowSetIdx + 1) % window.KAWAII_SHADOW_SETS.length;
      renderShadow();
    };

    const topEl = mount.querySelector("#kawaiiTop");
    const botEl = mount.querySelector("#shadowBottom");
    const omarEl = mount.querySelector("#shadowOmar");

    function attemptMatch(key, slotEl, cx, cy) {
      if (!key || !slotEl || matched.has(slotEl.dataset.key)) return;
      if (key === slotEl.dataset.key) {
        matched.add(key);
        const rect = slotEl.getBoundingClientRect();
        starBurstAt(cx ?? rect.left + rect.width / 2, cy ?? rect.top + rect.height / 2);
        slotEl.classList.add("matched");
        slotEl.innerHTML = window.renderKawaiiSVG(key, false, 94)
          + `<span class="shadow-label">${window.getKawaiiLabel(key, lang)}</span>`;
        const srcEl = topEl.querySelector(`[data-src="${key}"]`);
        if (srcEl) {
          srcEl.classList.remove("selected");
          srcEl.classList.add("matched-src");
        }
        pickedKey = null;
        omarEl.innerHTML = window.renderOmarMascot("cheer", 56);
        updateShadowPips();

        if (matched.size === set.keys.length) {
          window.LittleOmarSFX?.levelUp(lang);
          launchConfetti();
          const win = mount.querySelector("#shadowWin");
          win.classList.remove("hidden");
          win.innerHTML = `
            <h3 class="celebration-title" style="color:#FFFDF7;">${lang === "ar" ? "يا سلام! طابقت الجميع!" : "Yay! Every Shadow Matched!"}</h3>
            <button id="playMoreShadowBtn" type="button" class="cta-btn cta-saffron">${lang === "ar" ? "مجموعة جديدة" : "More Shadows"}</button>
          `;
          win.querySelector("#playMoreShadowBtn").onclick = () => {
            window.LittleOmarSFX?.click();
            shadowSetIdx = (shadowSetIdx + 1) % window.KAWAII_SHADOW_SETS.length;
            renderShadow();
          };
        } else {
          window.LittleOmarSFX?.success(lang);
        }
      } else {
        window.LittleOmarSFX?.wrong(lang);
        omarEl.innerHTML = window.renderOmarMascot("encourage", 56);
        const rightSlot = botEl.querySelector(`[data-key="${key}"]`);
        if (rightSlot) {
          rightSlot.classList.remove("hint-wiggle");
          void rightSlot.offsetWidth;
          rightSlot.classList.add("hint-wiggle");
        }
      }
    }

    set.keys.forEach((k) => {
      const d = document.createElement("div");
      d.className = "kawaii-drag";
      d.dataset.src = k;
      d.setAttribute("role", "button");
      d.setAttribute("aria-label", window.getKawaiiLabel(k, lang));
      d.innerHTML = window.renderKawaiiSVG(k, false, 94);
      attachPointerDrag(d, {
        dropSelector: "#shadowBottom .shadow-slot",
        onStart: () => {
          window.LittleOmarSFX?.pickup();
          pickedKey = k;
          topEl.querySelectorAll(".kawaii-drag").forEach((x) => x.classList.remove("selected"));
          d.classList.add("selected");
        },
        ghostHTML: () => window.renderKawaiiSVG(k, false, 102),
        onDrop: (slotEl, cx, cy) => attemptMatch(k, slotEl, cx, cy),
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
      s.innerHTML = window.renderKawaiiSVG(k, true, 94);
      s.onclick = () => attemptMatch(pickedKey, s);
      botEl.appendChild(s);
    });
  }

  // ---------- STICKER BOOK VIEW ----------
  function renderStickers() {
    const mount = document.getElementById("viewStickers");
    if (!mount) return;
    const title = lang === "ar" ? "دفتر الملصقات" : "Sticker Book";
    mount.innerHTML = `
      <div style="text-align:center;">
        <h2 class="play-title" style="font-size:24px;">${title}</h2>
        <div style="margin-top:4px; font-weight:800; color:var(--on-bg-soft);" dir="ltr">${stickers.size} / ${LEVELS.length}</div>
      </div>
      <div id="stickerGrid" class="sticker-grid"></div>
    `;
    const grid = mount.querySelector("#stickerGrid");
    LEVELS.forEach((lvl) => {
      const unlocked = stickers.has(lvl.lvl);
      const meta = window.getStickerMeta(lvl.lvl);
      const cell = document.createElement("div");
      cell.className = "sticker-cell";
      cell.innerHTML = `
        ${window.renderStickerSVG(lvl.lvl, 88, !unlocked)}
        <span class="sticker-name">${unlocked ? (lang === "ar" ? meta.ar : meta.en) : (lang === "ar" ? `المستوى ${lvl.lvl}` : `Level ${lvl.lvl}`)}</span>
      `;
      grid.appendChild(cell);
    });
  }

  // ---------- GROWN-UP GATE (3s Press-and-Hold + Math Check) ----------
  let gateAnswer = 7;
  let holdRaf = null;
  function stopHold() {
    if (holdRaf) cancelAnimationFrame(holdRaf);
    holdRaf = null;
    const bar = document.getElementById("holdBar");
    if (bar) bar.style.width = "0%";
  }
  function closeParentModal() {
    stopHold();
    document.getElementById("parentModal").classList.add("hidden");
  }
  function openParentGate() {
    stopHold();
    const x = 3 + Math.floor(Math.random() * 5), y = 2 + Math.floor(Math.random() * 4);
    gateAnswer = x + y;
    document.getElementById("gateQuestion").textContent = `${x} + ${y} = ?`;
    document.getElementById("gateInput").value = "";
    document.getElementById("gateError").classList.add("hidden");
    document.getElementById("holdStep").classList.remove("hidden");
    document.getElementById("holdPrompt").textContent = lang === "ar"
      ? "للكبار فقط: اضغط مع الاستمرار ٣ ثوانٍ."
      : "For grown-ups: press and hold the button for 3 seconds.";
    document.getElementById("holdBtnLabel").textContent = lang === "ar" ? "اضغط مطولاً ٣ ثوانٍ" : "Hold 3s";
    document.getElementById("gateStep").classList.add("hidden");
    document.getElementById("subStep").classList.add("hidden");
    document.getElementById("parentModal").classList.remove("hidden");
  }

  document.addEventListener("DOMContentLoaded", () => {
    saveState();
    updateStaticChrome();

    document.getElementById("homeBtn").onclick = () => {
      window.LittleOmarSFX?.click();
      setView("home");
    };
    document.querySelectorAll("#bottomPill [data-nav]").forEach((btn) => {
      btn.onclick = () => {
        hasUserGesture = true;
        const nav = btn.dataset.nav;
        if (nav === "parents") {
          openParentGate();
        } else {
          window.LittleOmarSFX?.click();
          setView(nav);
        }
      };
    });
    document.getElementById("soundBtn").onclick = () => {
      const muted = window.LittleOmarSFX.toggleMute();
      document.getElementById("soundBtn").innerHTML = soundIconSVG(muted);
    };
    document.getElementById("langBtn").onclick = () => {
      window.LittleOmarSFX?.click();
      lang = lang === "en" ? "ar" : "en";
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
      document.body.classList.toggle("rtl", lang === "ar");
      setView(view);
    };
    document.getElementById("parentBtn").onclick = openParentGate;
    document.getElementById("closeModalBtn").onclick = closeParentModal;
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeParentModal();
    });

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
        window.LittleOmarSFX?.wrong(lang);
        const err = document.getElementById("gateError");
        err.textContent = lang === "ar" ? "جرّب مرة أخرى!" : "Try again!";
        err.classList.remove("hidden");
      }
    };

    document.getElementById("resetLvlBtn").onclick = () => {
      const lvl = LEVELS.find((x) => x.lvl === activeLvl) || LEVELS[0];
      if (lvl) {
        lvl.tasks.forEach((t) => completedTasks.delete(t.id));
        completedLevels.delete(lvl.lvl);
      }
      saveState();
      closeParentModal();
      showToast(lang === "ar" ? "أعيد المستوى بدون نجوم إضافية." : "Level reset (no extra stars on replay).");
      setView(view);
    };

    document.getElementById("resetAllBtn").onclick = () => {
      completedLevels.clear();
      completedTasks.clear();
      starredTasks.clear();
      stickers.clear();
      stars = 0;
      activeLvl = 1;
      window.LittleOmarPuzzleGame?.resetAll?.();
      saveState();
      closeParentModal();
      showToast(lang === "ar" ? "تم إعادة تعيين التقدم." : "Progress reset.");
      setView("home");
    };

    setView("home");
  });
})();

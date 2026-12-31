(function () {
  const STARS_KEY = "little_omar_stars";

  let view = "home"; // "home" | "shadow" | "puzzles"
  let stars = parseInt(localStorage.getItem(STARS_KEY) || "0", 10) || 0;
  let shadowSetIdx = 0;
  let lastLeftKeys = [];
  let lastRightKeys = [];
  let idleTimer = null;
  let toastTimer = null;
  let audioUnlocked = false;

  // ---------- Audio Unlock on First User Gesture ----------
  function unlockAudio() {
    if (audioUnlocked) return;
    audioUnlocked = true;
    window.LittleOmarSFX?.unlock?.();
  }
  document.addEventListener("pointerdown", unlockAudio, { once: true, passive: true });
  document.addEventListener("touchstart", unlockAudio, { once: true, passive: true });

  // ---------- State & Chrome ----------
  function saveState() {
    localStorage.setItem(STARS_KEY, String(stars));
    const num = document.getElementById("starCountNum");
    if (num) num.textContent = String(stars);
  }

  function showParentToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2400);
  }

  function clearIdle() {
    if (idleTimer) {
      clearTimeout(idleTimer);
      idleTimer = null;
    }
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
      ? `<svg viewBox="0 0 28 28" width="26" height="26" aria-hidden="true">
          <path d="M14 2.4l3.4 6.9 7.6 1.1-5.5 5.4 1.3 7.6L14 19.8l-6.8 3.6 1.3-7.6L3 10.4l7.6-1.1L14 2.4z" fill="#FFD43B" stroke="#D99B16" stroke-width="1.6" stroke-linejoin="round"/>
        </svg>`
      : `<svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
          <circle class="progress-dot-empty" cx="14" cy="14" r="8.5" fill="rgba(255,255,255,0.48)" stroke="rgba(45,106,52,0.35)" stroke-width="2.2"/>
        </svg>`;
  }

  function starBurstAt(cx, cy) {
    const layer = document.getElementById("fxLayer");
    if (!layer) return;
    const colors = ["#FFD43B", "#2FA8A0", "#FF7A59", "#69DB7C", "#74C0FC"];
    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2;
      const dist = 46 + Math.random() * 28;
      const el = document.createElement("div");
      el.className = "burst-star";
      el.style.left = `${cx}px`;
      el.style.top = `${cy}px`;
      el.style.setProperty("--dx", `${Math.cos(ang) * dist}px`);
      el.style.setProperty("--dy", `${Math.sin(ang) * dist}px`);
      el.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 2l2.6 5.3 5.9.8-4.3 4.1 1 5.8L12 15.2 6.8 18l1-5.8L3.5 8.1l5.9-.8z" fill="${colors[i % colors.length]}"/></svg>`;
      layer.appendChild(el);
      setTimeout(() => el.remove(), 750);
    }
  }

  function launchConfetti() {
    const layer = document.getElementById("fxLayer");
    if (!layer) return;
    const colors = ["#FFD43B", "#2FA8A0", "#FF7A59", "#69DB7C", "#FF8FAB", "#74C0FC"];
    for (let i = 0; i < 40; i++) {
      const p = document.createElement("div");
      p.className = "confetti-piece";
      p.style.left = `${4 + Math.random() * 92}%`;
      p.style.background = colors[i % colors.length];
      p.style.animationDuration = `${1.2 + Math.random() * 0.9}s`;
      layer.appendChild(p);
      setTimeout(() => p.remove(), 2200);
    }
  }

  function updateStaticChrome() {
    const sBtn = document.getElementById("soundBtn");
    if (sBtn) sBtn.innerHTML = soundIconSVG(window.LittleOmarSFX?.isMuted?.());

    const homeBtn = document.getElementById("homeBtn");
    if (homeBtn) homeBtn.classList.toggle("hidden", view === "home");
  }

  // ---------- Randomization Helpers ----------
  function fisherYates(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function sameOrder(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) return false;
    }
    return true;
  }

  function shuffleNoRepeat(items, prevOrder, forbidSameIndexArr = null) {
    const prevKey = Array.isArray(prevOrder) && prevOrder.length ? prevOrder.join("|") : "";
    if (typeof window.LittleOmarDrag?.shuffleAvoidRepeat === "function") {
      return window.LittleOmarDrag.shuffleAvoidRepeat(items, prevKey, (x) => String(x), forbidSameIndexArr);
    }
    if (items.length <= 1) return [...items];
    for (let attempt = 0; attempt < 24; attempt++) {
      const cand = fisherYates(items);
      const isDerangement = !forbidSameIndexArr || cand.every((k, i) => k !== forbidSameIndexArr[i]);
      if (!sameOrder(cand, prevOrder) && isDerangement) return cand;
    }
    const fallback = [...items];
    fallback.push(fallback.shift());
    return fallback;
  }

  function buildShadowRoundColumns(allKeys) {
    const roundKeys = allKeys.length > 3 ? fisherYates(allKeys).slice(0, 3) : [...allKeys];
    const leftKeys = shuffleNoRepeat(roundKeys, lastLeftKeys, null);

    let rightKeys;
    if (roundKeys.length <= 1) {
      rightKeys = [...leftKeys];
    } else {
      rightKeys = shuffleNoRepeat(roundKeys, lastRightKeys, leftKeys);
      // Guarantee strict derangement even on edge cases
      if (rightKeys.some((k, i) => k === leftKeys[i])) {
        const rot1 = leftKeys.map((_, i) => leftKeys[(i + 1) % leftKeys.length]);
        const rot2 = leftKeys.map((_, i) => leftKeys[(i + 2) % leftKeys.length]);
        rightKeys = !sameOrder(rot1, lastRightKeys) ? rot1 : rot2;
      }
    }

    lastLeftKeys = [...leftKeys];
    lastRightKeys = [...rightKeys];
    return { leftKeys, rightKeys };
  }

  // ---------- View Router ----------
  function setView(nextView) {
    clearIdle();
    window.LittleOmarDrag?.cleanupAll?.();

    if (view === "puzzles" && nextView !== "puzzles") {
      window.LittleOmarPuzzleGame?.destroy?.();
    }

    view = nextView;
    document.body.dataset.view = nextView;

    ["viewHome", "viewShadow", "viewPuzzles"].forEach((id) => {
      document.getElementById(id)?.classList.add("hidden");
    });

    updateStaticChrome();

    if (nextView === "home") {
      document.body.dataset.theme = "home";
      document.getElementById("viewHome")?.classList.remove("hidden");
      renderHome();
    } else if (nextView === "shadow") {
      document.body.dataset.theme = "shadow";
      document.getElementById("viewShadow")?.classList.remove("hidden");
      renderShadow();
    } else if (nextView === "puzzles") {
      document.body.dataset.theme = "puzzles";
      document.getElementById("viewPuzzles")?.classList.remove("hidden");
      window.LittleOmarPuzzleGame?.mount?.(document.getElementById("viewPuzzles"), {
        getLang: () => "en",
        addStars: (n) => {
          stars += n;
          saveState();
        },
        showToast: () => {},
        starBurstAt,
        launchConfetti
      });
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ---------- HOME / UPFRONT ZERO-TEXT MODE PICKER ----------
  function shadowModeCardArtSVG() {
    return `<svg class="mode-card-art" viewBox="0 0 220 156" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Sparkles -->
      <path d="M110 14l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#FFD43B"/>
      <circle cx="30" cy="30" r="5" fill="#FFE066"/>
      <circle cx="192" cy="126" r="4.5" fill="#A9E34B"/>

      <!-- Left: Bright colorful red apple with leaf -->
      <g transform="translate(8, 22)">
        <path d="M46,24 Q50,10 55,8" fill="none" stroke="#6B3E26" stroke-width="5.5" stroke-linecap="round"/>
        <ellipse cx="60" cy="20" rx="13" ry="6.5" fill="#69DB7C" transform="rotate(-24 60 20)"/>
        <path d="M46,28 C27,16 7,33 10,64 C13,93 32,106 46,99 C60,106 79,93 82,64 C85,33 65,16 46,28 Z" fill="#FF595E"/>
        <ellipse cx="29" cy="54" rx="8" ry="15" fill="#FFFFFF" opacity="0.42" transform="rotate(-18 29 54)"/>
      </g>

      <!-- Playful curved dotted arrow connecting object to its shadow -->
      <path d="M86 58 Q112 32 134 56" fill="none" stroke="#FFD43B" stroke-width="5.5" stroke-dasharray="7 8" stroke-linecap="round"/>
      <path d="M126 44 L138 58 L121 62" fill="none" stroke="#FFD43B" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>

      <!-- Right: Crisp dark forest-green silhouette of the same apple -->
      <g transform="translate(120, 26)">
        <path d="M46,24 Q50,10 55,8" fill="none" stroke="#22543D" stroke-width="5.5" stroke-linecap="round"/>
        <ellipse cx="60" cy="20" rx="13" ry="6.5" fill="#22543D" transform="rotate(-24 60 20)"/>
        <path d="M46,28 C27,16 7,33 10,64 C13,93 32,106 46,99 C60,106 79,93 82,64 C85,33 65,16 46,28 Z" fill="#22543D"/>
      </g>
    </svg>`;
  }

  function puzzleModeCardArtSVG() {
    return `<svg class="mode-card-art" viewBox="0 0 220 156" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Sparkles -->
      <path d="M184 22l3.2 7.2 7.2 3.2-7.2 3.2-3.2 7.2-3.2-7.2-7.2-3.2 7.2-3.2z" fill="#FFD43B"/>
      <circle cx="34" cy="34" r="5" fill="#FF8FAB"/>
      <circle cx="42" cy="132" r="4.5" fill="#74C0FC"/>

      <g transform="translate(46, 16)">
        <!-- Top-Left Piece (Sunny Yellow) -->
        <path d="M14,10 H56 V28 A11,11 0 1,1 56,50 V62 H42 A11,11 0 1,1 20,62 H14 A8,8 0 0,1 6,54 V18 A8,8 0 0,1 14,10 Z"
          fill="#FFD43B" stroke="#FFFFFF" stroke-width="3.5" stroke-linejoin="round"/>
        <!-- Bottom-Left Piece (Sky Teal) -->
        <path d="M14,62 H20 A11,11 0 1,0 42,62 H56 V78 A11,11 0 1,0 56,100 V114 H14 A8,8 0 0,1 6,106 V70 A8,8 0 0,1 14,62 Z"
          fill="#38BDF8" stroke="#FFFFFF" stroke-width="3.5" stroke-linejoin="round"/>
        <!-- Bottom-Right Piece (Meadow Green) -->
        <path d="M56,62 H74 A11,11 0 1,1 96,62 H106 A8,8 0 0,1 114,70 V106 A8,8 0 0,1 106,114 H56 V100 A11,11 0 1,1 56,78 Z"
          fill="#51CF66" stroke="#FFFFFF" stroke-width="3.5" stroke-linejoin="round"/>
        <!-- Top-Right Piece (Coral Pink — playfully snapping into place!) -->
        <g transform="translate(10, -8) rotate(8 86 36)">
          <path d="M56,10 H106 A8,8 0 0,1 114,18 V54 A8,8 0 0,1 106,62 H96 A11,11 0 1,0 74,62 H56 V50 A11,11 0 1,0 56,28 Z"
            fill="#FF6B6B" stroke="#FFFFFF" stroke-width="3.5" stroke-linejoin="round"/>
        </g>
      </g>
    </svg>`;
  }

  function renderHome() {
    const mount = document.getElementById("viewHome");
    if (!mount) return;

    const mascotHTML = typeof window.renderOmarMascot === "function"
      ? window.renderOmarMascot("cheer", 104)
      : "";

    mount.innerHTML = `
      <div class="home-stage">
        <div class="home-mascot" aria-hidden="true">${mascotHTML}</div>
        <div class="mode-grid">
          <button id="modeShadowBtn" type="button" class="mode-card mode-card--shadow" aria-label="Shadow Match">
            ${shadowModeCardArtSVG()}
          </button>
          <button id="modePuzzlesBtn" type="button" class="mode-card mode-card--puzzles" aria-label="Puzzles">
            ${puzzleModeCardArtSVG()}
          </button>
        </div>
      </div>
    `;

    mount.querySelector("#modeShadowBtn").onclick = () => {
      unlockAudio();
      window.LittleOmarSFX?.click?.();
      setView("shadow");
    };

    mount.querySelector("#modePuzzlesBtn").onclick = () => {
      unlockAudio();
      window.LittleOmarSFX?.click?.();
      setView("puzzles");
    };
  }

  // ---------- SHADOW MATCHING GAME (ZERO-TEXT 2-COLUMN MEADOW BOARD) ----------
  function renderShadow() {
    clearIdle();
    window.LittleOmarDrag?.cleanupAll?.();

    const mount = document.getElementById("viewShadow");
    const sets = window.KAWAII_SHADOW_SETS;
    if (!mount || !Array.isArray(sets) || sets.length === 0) return;

    const set = sets[shadowSetIdx % sets.length];
    const { leftKeys, rightKeys } = buildShadowRoundColumns(set.keys);
    const matched = new Set();
    let pickedKey = null;
    let isRoundCompleting = false;

    mount.innerHTML = `
      <div class="shadow-hud">
        <div id="shadowProgress" class="progress-dots" aria-label="Round progress"></div>
        <button id="nextShadowBtn" type="button" class="icon-btn icon-btn-refresh" aria-label="Next round">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>
          </svg>
        </button>
      </div>
      <div class="shadow-meadow-board">
        <div id="shadowLeftCol" class="shadow-col shadow-col--items"></div>
        <div id="shadowRightCol" class="shadow-col shadow-col--targets"></div>
      </div>
      <div id="shadowWinOverlay" class="win-overlay hidden"></div>
    `;

    const progressEl = mount.querySelector("#shadowProgress");
    const leftCol = mount.querySelector("#shadowLeftCol");
    const rightCol = mount.querySelector("#shadowRightCol");
    const winOverlay = mount.querySelector("#shadowWinOverlay");

    function updateShadowProgress() {
      if (!progressEl) return;
      progressEl.innerHTML = leftKeys
        .map((_, i) => `<span class="progress-dot${i < matched.size ? " filled" : ""}">${starPipSVG(i < matched.size)}</span>`)
        .join("");
    }

    function clearHints() {
      leftCol.querySelectorAll(".idle-nudge").forEach((el) => el.classList.remove("idle-nudge"));
      rightCol.querySelectorAll(".hint-glow, .hint-wiggle").forEach((el) => {
        el.classList.remove("hint-glow", "hint-wiggle");
      });
    }

    function scheduleShadowIdleHint() {
      clearIdle();
      if (isRoundCompleting) return;
      const nextKey = leftKeys.find((k) => !matched.has(k));
      if (!nextKey) return;
      idleTimer = setTimeout(() => {
        if (isRoundCompleting || view !== "shadow" || !mount.isConnected) return;
        const itemEl = leftCol.querySelector(`[data-src="${nextKey}"]`);
        const slotEl = rightCol.querySelector(`[data-key="${nextKey}"]`);
        if (itemEl && !matched.has(nextKey)) itemEl.classList.add("idle-nudge");
        if (slotEl && !matched.has(nextKey)) slotEl.classList.add("hint-glow");
      }, 4000);
    }

    function showShadowWinOverlay() {
      const cheerOmar = typeof window.renderOmarMascot === "function"
        ? window.renderOmarMascot("cheer", 136)
        : "";
      winOverlay.innerHTML = `
        <div class="win-overlay-card">
          <div class="win-mascot" aria-hidden="true">${cheerOmar}</div>
          <button id="playMoreShadowBtn" type="button" class="big-next-btn" aria-label="Next round">
            <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true">
              <path d="M15 10.5C15 8.2 17.5 6.8 19.5 8L38.5 20.5C40.3 21.7 40.3 24.3 38.5 25.5L19.5 38C17.5 39.2 15 37.8 15 35.5V10.5Z" fill="currentColor"/>
            </svg>
          </button>
        </div>
      `;
      winOverlay.classList.remove("hidden");
      winOverlay.querySelector("#playMoreShadowBtn").onclick = () => {
        unlockAudio();
        window.LittleOmarSFX?.click?.();
        shadowSetIdx = (shadowSetIdx + 1) % sets.length;
        renderShadow();
      };
    }

    function attemptMatch(key, slotEl, cx, cy) {
      if (isRoundCompleting || !key || !slotEl) return;
      const targetKey = slotEl.dataset.key;
      if (!targetKey || matched.has(key) || matched.has(targetKey)) return;

      clearIdle();
      clearHints();

      if (key === targetKey) {
        matched.add(key);
        const rect = slotEl.getBoundingClientRect();
        starBurstAt(cx ?? rect.left + rect.width / 2, cy ?? rect.top + rect.height / 2);

        slotEl.classList.remove("over", "wrong-wobble", "hint-glow", "hint-wiggle");
        slotEl.innerHTML = window.renderKawaiiSVG(key, false, 112);
        slotEl.classList.add("matched");

        const srcEl = leftCol.querySelector(`[data-src="${key}"]`);
        if (srcEl) {
          srcEl.classList.remove("selected", "idle-nudge");
          srcEl.classList.add("matched-src");
        }

        pickedKey = null;
        stars += 1;
        saveState();
        updateShadowProgress();

        if (matched.size === leftKeys.length) {
          isRoundCompleting = true;
          clearIdle();
          window.LittleOmarDrag?.cleanupAll?.();
          window.LittleOmarSFX?.levelUp?.();
          launchConfetti();
          showShadowWinOverlay();
        } else {
          window.LittleOmarSFX?.success?.();
          scheduleShadowIdleHint();
        }
      } else {
        window.LittleOmarSFX?.wrong?.();

        slotEl.classList.remove("wrong-wobble");
        void slotEl.offsetWidth;
        slotEl.classList.add("wrong-wobble");
        setTimeout(() => slotEl.classList.remove("wrong-wobble"), 550);

        const rightSlot = rightCol.querySelector(`[data-key="${key}"]`);
        if (rightSlot && !matched.has(key)) {
          rightSlot.classList.remove("hint-wiggle");
          void rightSlot.offsetWidth;
          rightSlot.classList.add("hint-wiggle");
        }

        scheduleShadowIdleHint();
      }
    }

    updateShadowProgress();

    mount.querySelector("#nextShadowBtn").onclick = () => {
      unlockAudio();
      window.LittleOmarSFX?.click?.();
      shadowSetIdx = (shadowSetIdx + 1) % sets.length;
      renderShadow();
    };

    // Build Left Column (Draggable Colorful Objects)
    leftKeys.forEach((k) => {
      const itemEl = document.createElement("div");
      itemEl.className = "shadow-item";
      itemEl.dataset.src = k;
      itemEl.setAttribute("role", "button");
      itemEl.setAttribute("tabindex", "0");
      itemEl.setAttribute("aria-label", window.getKawaiiLabel ? window.getKawaiiLabel(k, "en") : k);
      itemEl.innerHTML = window.renderKawaiiSVG(k, false, 112);

      const handleSelectTap = () => {
        if (isRoundCompleting || matched.has(k)) return;
        unlockAudio();
        clearIdle();
        clearHints();
        window.LittleOmarSFX?.pickup?.();
        leftCol.querySelectorAll(".shadow-item").forEach((x) => x.classList.remove("selected"));
        pickedKey = k;
        itemEl.classList.add("selected");
        scheduleShadowIdleHint();
      };

      if (typeof window.LittleOmarDrag?.attachDrag === "function") {
        window.LittleOmarDrag.attachDrag(itemEl, {
          dropSelector: "#shadowRightCol .shadow-slot",
          hitPadding: 34,
          canDrag: () => !isRoundCompleting && !matched.has(k),
          ghostHTML: () => window.renderKawaiiSVG(k, false, 118),
          onStart: () => {
            unlockAudio();
            clearIdle();
            clearHints();
            window.LittleOmarSFX?.pickup?.();
            pickedKey = k;
            leftCol.querySelectorAll(".shadow-item").forEach((x) => x.classList.remove("selected"));
            itemEl.classList.add("selected");
          },
          onDrop: (slotEl, cx, cy) => {
            itemEl.classList.remove("selected");
            if (slotEl) {
              attemptMatch(k, slotEl, cx, cy);
            } else {
              scheduleShadowIdleHint();
            }
          },
          onTap: handleSelectTap
        });
      } else {
        itemEl.onclick = handleSelectTap;
      }

      leftCol.appendChild(itemEl);
    });

    // Build Right Column (Dark Silhouette Targets)
    rightKeys.forEach((k) => {
      const slotEl = document.createElement("div");
      slotEl.className = "shadow-slot";
      slotEl.dataset.key = k;
      slotEl.setAttribute("role", "button");
      slotEl.setAttribute("tabindex", "0");
      slotEl.setAttribute("aria-label", "Shadow target");
      slotEl.innerHTML = window.renderKawaiiSVG(k, true, 112);

      slotEl.onclick = () => {
        if (isRoundCompleting || !pickedKey) return;
        unlockAudio();
        const rect = slotEl.getBoundingClientRect();
        attemptMatch(pickedKey, slotEl, rect.left + rect.width / 2, rect.top + rect.height / 2);
      };

      rightCol.appendChild(slotEl);
    });

    scheduleShadowIdleHint();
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
    document.getElementById("parentModal")?.classList.add("hidden");
  }

  function openParentGate() {
    stopHold();
    const x = 3 + Math.floor(Math.random() * 5);
    const y = 2 + Math.floor(Math.random() * 4);
    gateAnswer = x + y;
    const qEl = document.getElementById("gateQuestion");
    if (qEl) qEl.textContent = `${x} + ${y} = ?`;
    const inputEl = document.getElementById("gateInput");
    if (inputEl) inputEl.value = "";
    document.getElementById("gateError")?.classList.add("hidden");
    document.getElementById("holdStep")?.classList.remove("hidden");
    document.getElementById("gateStep")?.classList.add("hidden");
    document.getElementById("subStep")?.classList.add("hidden");
    document.getElementById("parentModal")?.classList.remove("hidden");
  }

  // ---------- Bootstrap ----------
  document.addEventListener("DOMContentLoaded", () => {
    saveState();
    updateStaticChrome();

    document.getElementById("homeBtn")?.addEventListener("click", () => {
      unlockAudio();
      window.LittleOmarSFX?.click?.();
      setView("home");
    });

    document.getElementById("soundBtn")?.addEventListener("click", () => {
      unlockAudio();
      const muted = window.LittleOmarSFX?.toggleMute?.();
      const sBtn = document.getElementById("soundBtn");
      if (sBtn) sBtn.innerHTML = soundIconSVG(muted);
    });

    document.getElementById("parentBtn")?.addEventListener("click", () => {
      unlockAudio();
      openParentGate();
    });

    document.getElementById("closeModalBtn")?.addEventListener("click", closeParentModal);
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
            window.LittleOmarSFX?.click?.();
            document.getElementById("holdStep")?.classList.add("hidden");
            document.getElementById("gateStep")?.classList.remove("hidden");
            document.getElementById("gateInput")?.focus();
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

    document.getElementById("gateCheckBtn")?.addEventListener("click", () => {
      const val = parseInt(document.getElementById("gateInput")?.value || "", 10);
      if (val === gateAnswer) {
        document.getElementById("gateError")?.classList.add("hidden");
        document.getElementById("gateStep")?.classList.add("hidden");
        document.getElementById("subStep")?.classList.remove("hidden");
      } else {
        window.LittleOmarSFX?.wrong?.();
        const err = document.getElementById("gateError");
        if (err) {
          err.textContent = "Try again!";
          err.classList.remove("hidden");
        }
      }
    });

    document.getElementById("resetAllBtn")?.addEventListener("click", () => {
      stars = 0;
      shadowSetIdx = 0;
      lastLeftKeys = [];
      lastRightKeys = [];
      window.LittleOmarPuzzleGame?.resetAll?.();
      saveState();
      closeParentModal();
      showParentToast("Progress reset.");
      setView("home");
    });

    setView("home");
  });
})();

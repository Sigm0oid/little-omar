// Drag-and-Drop to the Correct Spot Game Engine for Little Omar (Ages 2-5).
// Pre-reader visual-first 3-pair matching: drag each colorful item into its matching
// illustrated spot (or tap item then tap spot). Single-pointer-locked zero-ghost physics,
// strict derangement shuffle per round, 3.5s idle hint, gentle retry wiggle, and celebratory overlay.
(function () {
  let activeDragHandles = [];
  let idleTimer = null;
  let lastTargetKey = "";
  let lastItemKey = "";

  function clearDragHandles() {
    activeDragHandles.forEach((h) => {
      try { h?.destroy?.(); } catch (_) {}
    });
    activeDragHandles = [];
  }

  function clearIdle() {
    if (idleTimer) {
      clearTimeout(idleTimer);
      idleTimer = null;
    }
  }

  function starPipSVG(filled) {
    return filled
      ? `<svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
          <path d="M14 2.4l3.4 6.9 7.6 1.1-5.5 5.4 1.3 7.6L14 19.8l-6.8 3.6 1.3-7.6L3 10.4l7.6-1.1L14 2.4z" fill="#FFD43B" stroke="#D99B16" stroke-width="1.6" stroke-linejoin="round"/>
        </svg>`
      : `<svg viewBox="0 0 28 28" width="22" height="22" aria-hidden="true">
          <circle cx="14" cy="14" r="8" fill="rgba(59,35,20,0.14)" stroke="rgba(127,82,224,0.3)" stroke-width="2"/>
        </svg>`;
  }

  function roadIconSVG(size = 24) {
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M4 19c2-4 6-4 8-8s6-4 8-8"/>
      <circle cx="5" cy="18" r="2.2" fill="currentColor"/>
      <circle cx="12" cy="11" r="2.2" fill="currentColor"/>
      <circle cx="19" cy="4" r="2.2" fill="currentColor"/>
    </svg>`;
  }

  function checkMarkSVG(size = 22) {
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M5 13l4.5 4.5L19 7.5"/>
    </svg>`;
  }

  function buildShuffledRound(level) {
    const drag = window.LittleOmarDrag;
    const rawTargets = Array.isArray(level.targets) ? level.targets.slice(0, 3) : [];
    const rawItems = Array.isArray(level.items) ? level.items.slice(0, 3) : [];

    const targets = drag?.shuffleAvoidRepeat
      ? drag.shuffleAvoidRepeat(rawTargets, lastTargetKey, (t) => String(t.id), null)
      : rawTargets.slice().sort(() => Math.random() - 0.5);

    const targetIds = targets.map((t) => String(t.id));

    let items;
    if (drag?.shuffleAvoidRepeat) {
      items = drag.shuffleAvoidRepeat(rawItems, lastItemKey, (it) => String(it.targetId), targetIds);
    } else {
      items = rawItems.slice().sort(() => Math.random() - 0.5);
    }

    // Guarantee strict derangement: no item starts directly below its matching target spot
    if (items.length >= 2 && items.some((it, i) => String(it.targetId) === targetIds[i])) {
      const rot1 = items.map((_, i) => items[(i + 1) % items.length]);
      const rot2 = items.map((_, i) => items[(i + 2) % items.length]);
      if (!rot1.some((it, i) => String(it.targetId) === targetIds[i])) {
        items = rot1;
      } else if (!rot2.some((it, i) => String(it.targetId) === targetIds[i])) {
        items = rot2;
      }
    }

    lastTargetKey = targets.map((t) => String(t.id)).join("|");
    lastItemKey = items.map((it) => String(it.targetId)).join("|");
    return { targets, items };
  }

  function mount(container, ctx = {}) {
    clearIdle();
    clearDragHandles();
    window.LittleOmarDrag?.cleanupAll?.();

    const levels = window.LITTLE_OMAR_DRAGDROP_LEVELS;
    if (!container || !Array.isArray(levels) || levels.length === 0) return;

    const total = levels.length;
    const levelIdx = Math.max(0, Math.min(total - 1, Number(ctx.levelIdx) || 0));
    const level = levels[levelIdx];
    const { targets, items } = buildShuffledRound(level);

    const placedIds = new Set(); // placed item IDs
    let selectedItemId = null;
    let isRoundCompleting = false;

    container.innerHTML = `
      <div class="dd-hud">
        <button id="ddRoadBtn" type="button" class="icon-btn icon-btn-road" aria-label="Level Road" title="Level Road">
          ${roadIconSVG(24)}
        </button>
        <div class="dd-hud-center">
          <span class="level-badge" dir="ltr">#${levelIdx + 1}</span>
          <div id="ddProgress" class="progress-dots progress-dots--light" aria-label="Round progress"></div>
        </div>
        <button id="ddReplayBtn" type="button" class="icon-btn icon-btn-refresh" aria-label="Shuffle round" title="Replay">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>
          </svg>
        </button>
      </div>
      <div class="dd-board">
        <div id="ddTargetsRow" class="dd-targets-row" aria-label="Target spots"></div>
        <div id="ddItemsRow" class="dd-items-row" aria-label="Draggable items"></div>
      </div>
      <div id="ddWinOverlay" class="win-overlay hidden"></div>
    `;

    const progressEl = container.querySelector("#ddProgress");
    const targetsRow = container.querySelector("#ddTargetsRow");
    const itemsRow = container.querySelector("#ddItemsRow");
    const winOverlay = container.querySelector("#ddWinOverlay");

    const itemById = new Map(items.map((it) => [String(it.id), it]));

    function updateProgress() {
      if (!progressEl) return;
      progressEl.innerHTML = items
        .map((_, i) => `<span class="progress-dot${i < placedIds.size ? " filled" : ""}">${starPipSVG(i < placedIds.size)}</span>`)
        .join("");
    }

    function clearHints() {
      itemsRow.querySelectorAll(".idle-nudge").forEach((el) => el.classList.remove("idle-nudge"));
      targetsRow.querySelectorAll(".hint-glow, .hint-wiggle").forEach((el) => {
        el.classList.remove("hint-glow", "hint-wiggle");
      });
    }

    function scheduleIdleHint() {
      clearIdle();
      if (isRoundCompleting) return;
      const nextItem = items.find((it) => !placedIds.has(String(it.id)));
      if (!nextItem) return;
      idleTimer = setTimeout(() => {
        if (isRoundCompleting || !container.isConnected) return;
        if (window.LittleOmarDrag?.isDragging?.()) {
          scheduleIdleHint();
          return;
        }
        const itemEl = itemsRow.querySelector(`[data-item-id="${nextItem.id}"]`);
        const targetEl = targetsRow.querySelector(`[data-target-id="${nextItem.targetId}"]`);
        if (itemEl && !placedIds.has(String(nextItem.id))) {
          itemEl.classList.add("idle-nudge");
        }
        if (targetEl && !targetEl.classList.contains("filled")) {
          targetEl.classList.add("hint-glow");
        }
      }, 3500);
    }

    function showWinOverlay() {
      const cheerOmar = typeof window.renderOmarMascot === "function"
        ? window.renderOmarMascot("cheer", 136)
        : "";
      const hasNext = levelIdx + 1 < total;

      winOverlay.innerHTML = `
        <div class="win-overlay-card">
          <div class="win-mascot" aria-hidden="true">${cheerOmar}</div>
          <div class="win-actions">
            <button id="ddWinRoadBtn" type="button" class="icon-btn icon-btn-lg win-road-btn" aria-label="Level Road" title="Level Road">
              ${roadIconSVG(30)}
            </button>
            <button id="ddWinNextBtn" type="button" class="big-next-btn" aria-label="${hasNext ? "Next level" : "Play again"}">
              <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
                <path d="M15 10.5C15 8.2 17.5 6.8 19.5 8L38.5 20.5C40.3 21.7 40.3 24.3 38.5 25.5L19.5 38C17.5 39.2 15 37.8 15 35.5V10.5Z" fill="currentColor"/>
              </svg>
            </button>
          </div>
        </div>
      `;
      winOverlay.classList.remove("hidden");

      winOverlay.querySelector("#ddWinRoadBtn").onclick = () => {
        window.LittleOmarSFX?.click?.();
        ctx.onBackToRoad?.();
      };

      winOverlay.querySelector("#ddWinNextBtn").onclick = () => {
        window.LittleOmarSFX?.click?.();
        if (typeof ctx.onNextLevel === "function") {
          ctx.onNextLevel((levelIdx + 1) % total);
        } else {
          mount(container, { ...ctx, levelIdx: (levelIdx + 1) % total });
        }
      };
    }

    function attemptPlace(itemId, targetEl, cx, cy) {
      if (isRoundCompleting || !itemId || !targetEl) return;
      if (targetEl.classList.contains("filled")) return;

      const item = itemById.get(String(itemId));
      if (!item || placedIds.has(String(item.id))) return;

      const targetId = String(targetEl.dataset.targetId || "");
      clearIdle();
      clearHints();

      if (String(item.targetId) === targetId) {
        placedIds.add(String(item.id));
        selectedItemId = null;

        const rect = targetEl.getBoundingClientRect();
        ctx.starBurstAt?.(cx ?? rect.left + rect.width / 2, cy ?? rect.top + rect.height / 2);

        targetEl.classList.remove("over", "wrong-wobble", "hint-glow", "hint-wiggle");
        targetEl.classList.add("filled");
        const placedSlot = targetEl.querySelector(".dd-placed-item");
        if (placedSlot) {
          placedSlot.innerHTML = item.renderSVG(86);
          placedSlot.classList.remove("hidden");
        }

        const itemEl = itemsRow.querySelector(`[data-item-id="${item.id}"]`);
        if (itemEl) {
          itemEl.classList.remove("selected", "idle-nudge", "dragging-source");
          itemEl.classList.add("placed");
          itemEl.innerHTML = `<span class="dd-placed-check" aria-hidden="true">${checkMarkSVG(24)}</span>`;
        }

        ctx.addStars?.(1);
        updateProgress();

        if (placedIds.size === items.length) {
          isRoundCompleting = true;
          clearIdle();
          clearDragHandles();
          window.LittleOmarDrag?.cleanupAll?.();
          ctx.onComplete?.(levelIdx, level.id);
          window.LittleOmarSFX?.levelUp?.();
          ctx.launchConfetti?.();
          showWinOverlay();
        } else {
          window.LittleOmarSFX?.success?.();
          scheduleIdleHint();
        }
      } else {
        window.LittleOmarSFX?.wrong?.();

        targetEl.classList.remove("wrong-wobble");
        void targetEl.offsetWidth;
        targetEl.classList.add("wrong-wobble");
        setTimeout(() => targetEl.classList.remove("wrong-wobble"), 520);

        const rightTargetEl = targetsRow.querySelector(`[data-target-id="${item.targetId}"]`);
        if (rightTargetEl && !rightTargetEl.classList.contains("filled")) {
          rightTargetEl.classList.remove("hint-wiggle");
          void rightTargetEl.offsetWidth;
          rightTargetEl.classList.add("hint-wiggle");
          setTimeout(() => rightTargetEl.classList.remove("hint-wiggle"), 760);
        }

        scheduleIdleHint();
      }
    }

    // Wire HUD buttons
    container.querySelector("#ddRoadBtn").onclick = () => {
      window.LittleOmarSFX?.click?.();
      ctx.onBackToRoad?.();
    };

    container.querySelector("#ddReplayBtn").onclick = () => {
      window.LittleOmarSFX?.click?.();
      mount(container, ctx);
    };

    // Render Target Spots (top row)
    targets.forEach((target) => {
      const targetEl = document.createElement("button");
      targetEl.type = "button";
      targetEl.className = "dd-target";
      targetEl.dataset.targetId = String(target.id);
      targetEl.setAttribute("aria-label", target.label || "Target spot");
      targetEl.innerHTML = `
        <span class="dd-target-pad" aria-hidden="true"></span>
        <span class="dd-target-art" aria-hidden="true">${target.renderSpotSVG(100)}</span>
        <span class="dd-placed-item hidden" aria-hidden="true"></span>
      `;

      targetEl.onclick = () => {
        if (isRoundCompleting || !selectedItemId || targetEl.classList.contains("filled")) return;
        const rect = targetEl.getBoundingClientRect();
        attemptPlace(selectedItemId, targetEl, rect.left + rect.width / 2, rect.top + rect.height / 2);
      };

      targetsRow.appendChild(targetEl);
    });

    // Render Draggable Items (bottom row)
    items.forEach((item, idx) => {
      const itemEl = document.createElement("div");
      itemEl.className = "dd-item";
      itemEl.style.setProperty("--dd-delay", `${idx * 0.35}s`);
      itemEl.dataset.itemId = String(item.id);
      itemEl.dataset.targetId = String(item.targetId);
      itemEl.setAttribute("role", "button");
      itemEl.setAttribute("tabindex", "0");
      itemEl.setAttribute("aria-label", item.label || "Item");
      itemEl.innerHTML = `<span class="dd-item-art" aria-hidden="true">${item.renderSVG(96)}</span>`;

      const handleSelectTap = () => {
        if (isRoundCompleting || placedIds.has(String(item.id))) return;
        clearIdle();
        clearHints();
        window.LittleOmarSFX?.pickup?.();
        const wasSelected = selectedItemId === String(item.id);
        itemsRow.querySelectorAll(".dd-item").forEach((x) => x.classList.remove("selected"));
        if (wasSelected) {
          selectedItemId = null;
        } else {
          selectedItemId = String(item.id);
          itemEl.classList.add("selected");
        }
        scheduleIdleHint();
      };

      if (typeof window.LittleOmarDrag?.attachDrag === "function") {
        const handle = window.LittleOmarDrag.attachDrag(itemEl, {
          dropSelector: "#ddTargetsRow .dd-target:not(.filled)",
          hitPadding: 36,
          canDrag: () => !isRoundCompleting && !placedIds.has(String(item.id)),
          ghostHTML: () => item.renderSVG(112),
          onStart: () => {
            clearIdle();
            clearHints();
            window.LittleOmarSFX?.pickup?.();
            selectedItemId = String(item.id);
            itemsRow.querySelectorAll(".dd-item").forEach((x) => x.classList.remove("selected"));
            itemEl.classList.add("selected");
          },
          onDrop: (targetEl, cx, cy) => {
            itemEl.classList.remove("selected");
            if (targetEl) {
              attemptPlace(String(item.id), targetEl, cx, cy);
            } else {
              selectedItemId = null;
              scheduleIdleHint();
            }
          },
          onCancel: () => {
            itemEl.classList.remove("selected");
            selectedItemId = null;
            scheduleIdleHint();
          },
          onTap: handleSelectTap
        });
        activeDragHandles.push(handle);
      } else {
        itemEl.onclick = handleSelectTap;
      }

      itemsRow.appendChild(itemEl);
    });

    updateProgress();
    scheduleIdleHint();
  }

  function destroy() {
    clearIdle();
    clearDragHandles();
    window.LittleOmarDrag?.cleanupAll?.();
  }

  window.LittleOmarDragDropGame = {
    mount,
    destroy
  };
})();

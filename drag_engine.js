// Toddler-proof pointer drag-and-drop & unbiased randomization engine for Little Omar.
// Guarantees single-pointer lock, zero orphaned ghost nodes, forgiving drop hit-testing,
// and Fisher-Yates shuffling that avoids repeating previous layouts or fixed-index matches.
(function () {
  let activeSession = null;
  let globalListenersBound = false;

  /**
   * True unbiased Fisher-Yates shuffle returning a new array.
   */
  function shuffle(arr) {
    if (!Array.isArray(arr)) return [];
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  /**
   * Fisher-Yates shuffle that tries up to 24 times to avoid repeating `prevKey`
   * AND (when `forbidSameIndexArr` of matching length >= 2 is given) avoids keeping
   * any element at the exact same index (derangement when possible).
   */
  function shuffleAvoidRepeat(arr, prevKey, keyFn = (x) => String(x), forbidSameIndexArr = null) {
    if (!Array.isArray(arr)) return [];
    if (arr.length < 2) return arr.slice();

    const toKey = typeof keyFn === "function" ? keyFn : (x) => String(x);
    const hasPrev = prevKey !== undefined && prevKey !== null && prevKey !== "";
    const forbidKeys =
      Array.isArray(forbidSameIndexArr) && forbidSameIndexArr.length === arr.length
        ? forbidSameIndexArr.map(toKey)
        : null;

    let best = null;
    let bestSameCount = Infinity;
    let bestNotPrev = false;

    for (let attempt = 0; attempt < 24; attempt++) {
      const cand = shuffle(arr);
      const candKeys = cand.map(toKey);
      const candJoined = candKeys.join("|");
      const notPrev = !hasPrev || candJoined !== prevKey;

      let sameCount = 0;
      if (forbidKeys) {
        for (let i = 0; i < candKeys.length; i++) {
          if (candKeys[i] === forbidKeys[i]) sameCount++;
        }
      }

      if (notPrev && sameCount === 0) {
        return cand;
      }

      if (
        best === null ||
        (notPrev && !bestNotPrev) ||
        (notPrev === bestNotPrev && sameCount < bestSameCount)
      ) {
        best = cand;
        bestSameCount = sameCount;
        bestNotPrev = notPrev;
      }
    }

    // Deterministic fallback if all random tries matched prevKey (e.g. 2-item array)
    if (best && !bestNotPrev && arr.length >= 2) {
      const rotated = best.slice(1).concat(best[0]);
      if (rotated.map(toKey).join("|") !== prevKey) {
        return rotated;
      }
    }

    return best || shuffle(arr);
  }

  function removeAllGhostsAndClasses() {
    document
      .querySelectorAll('.drag-ghost, .pz-drag-ghost, [data-drag-ghost="true"]')
      .forEach((node) => node.remove());
    document
      .querySelectorAll(".dragging-source")
      .forEach((node) => node.classList.remove("dragging-source"));
    document
      .querySelectorAll(".over")
      .forEach((node) => node.classList.remove("over"));
  }

  function finishSession(session) {
    if (!session) return;
    if (activeSession === session) {
      activeSession = null;
    }
    try {
      if (session.el && typeof session.el.releasePointerCapture === "function") {
        session.el.releasePointerCapture(session.pointerId);
      }
    } catch (_) {}
    if (session.ghost) {
      try { session.ghost.remove(); } catch (_) {}
      session.ghost = null;
    }
    if (session.lastOver) {
      session.lastOver.classList.remove("over");
      session.lastOver = null;
    }
    if (session.el) {
      session.el.classList.remove("dragging-source");
    }
  }

  /**
   * Deterministically aborts any active drag session and strips all ghost nodes
   * and transient drag classes across the entire document.
   */
  function cleanupAll() {
    const prev = activeSession;
    const wasDragging = Boolean(prev && prev.dragging);
    if (prev) {
      finishSession(prev);
    }
    removeAllGhostsAndClasses();
    if (wasDragging && prev && typeof prev.onCancel === "function") {
      try { prev.onCancel(); } catch (_) {}
    }
  }

  function bindGlobalSafetyListeners() {
    if (globalListenersBound) return;
    globalListenersBound = true;

    const abortIfActive = () => {
      if (
        activeSession ||
        document.querySelector('.drag-ghost, .pz-drag-ghost, [data-drag-ghost="true"]')
      ) {
        cleanupAll();
      }
    };

    window.addEventListener("blur", abortIfActive);
    window.addEventListener("pagehide", abortIfActive);
    window.addEventListener("contextmenu", (e) => {
      if (activeSession) {
        e.preventDefault();
        cleanupAll();
      }
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) abortIfActive();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && activeSession) {
        cleanupAll();
      }
    });
  }

  /**
   * Forgiving toddler drop-zone hit-tester:
   * 1) Checks direct elements under (x, y) via elementsFromPoint.
   * 2) Falls back to all `dropSelector` bounding boxes expanded by `hitPadding` px,
   *    picking the closest center whose expanded box contains (x, y).
   */
  function findDropTarget(dropSelector, x, y, hitPadding) {
    if (!dropSelector) return null;

    if (typeof document.elementsFromPoint === "function") {
      const stack = document.elementsFromPoint(x, y) || [];
      for (let i = 0; i < stack.length; i++) {
        const node = stack[i];
        if (!node || typeof node.closest !== "function") continue;
        if (node.closest('[data-drag-ghost="true"]')) continue;
        if (typeof node.matches === "function" && node.matches(dropSelector)) {
          return node;
        }
        const matched = node.closest(dropSelector);
        if (matched) return matched;
      }
    }

    const pad = typeof hitPadding === "number" ? hitPadding : 28;
    const candidates = document.querySelectorAll(dropSelector);
    let best = null;
    let bestDist = Infinity;

    for (let i = 0; i < candidates.length; i++) {
      const cand = candidates[i];
      const rect = cand.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) continue;
      if (
        x >= rect.left - pad &&
        x <= rect.right + pad &&
        y >= rect.top - pad &&
        y <= rect.bottom + pad
      ) {
        const cx = (rect.left + rect.right) / 2;
        const cy = (rect.top + rect.bottom) / 2;
        const dist = Math.hypot(x - cx, y - cy);
        if (dist < bestDist) {
          bestDist = dist;
          best = cand;
        }
      }
    }

    return best;
  }

  /**
   * Attaches a single-pointer-locked drag + tap handler to `el`.
   * Returns `{ destroy() }`.
   */
  function attachDrag(el, options = {}) {
    bindGlobalSafetyListeners();
    if (!el) return { destroy() {} };

    const {
      dropSelector = null,
      hitPadding = 28,
      onStart = null,
      onMove = null,
      onDrop = null,
      onCancel = null,
      onTap = null,
      ghostHTML = null,
      ghostClass = "drag-ghost",
      canDrag = null
    } = options;

    let suppressClickUntil = 0;

    function onPointerDown(e) {
      // Global single-pointer lock: ignore secondary fingers or overlapping drags
      if (activeSession) return;
      if (e.isPrimary === false) return;
      if (typeof e.button === "number" && e.button !== 0) return;
      if (typeof canDrag === "function" && !canDrag(e)) return;

      const session = {
        el,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        dragging: false,
        ghost: null,
        lastOver: null,
        onCancel: typeof onCancel === "function" ? onCancel : null
      };

      activeSession = session;
      try {
        el.setPointerCapture(e.pointerId);
      } catch (_) {}
    }

    function onPointerMove(e) {
      if (!activeSession || activeSession.el !== el || e.pointerId !== activeSession.pointerId) {
        return;
      }

      const session = activeSession;
      const dx = e.clientX - session.startX;
      const dy = e.clientY - session.startY;

      if (!session.dragging && Math.hypot(dx, dy) > 6) {
        session.dragging = true;
        el.classList.add("dragging-source");

        const ghost = document.createElement("div");
        ghost.className = ghostClass || "drag-ghost";
        ghost.setAttribute("data-drag-ghost", "true");
        ghost.innerHTML =
          typeof ghostHTML === "function" ? ghostHTML(el) : (ghostHTML || el.innerHTML);
        ghost.style.left = `${e.clientX}px`;
        ghost.style.top = `${e.clientY}px`;
        document.body.appendChild(ghost);
        session.ghost = ghost;

        if (typeof onStart === "function") {
          onStart(e);
        }
      }

      if (session.dragging) {
        e.preventDefault();
        if (session.ghost) {
          session.ghost.style.left = `${e.clientX}px`;
          session.ghost.style.top = `${e.clientY}px`;
        }

        const target = findDropTarget(dropSelector, e.clientX, e.clientY, hitPadding);
        if (session.lastOver && session.lastOver !== target) {
          session.lastOver.classList.remove("over");
        }
        if (target) {
          target.classList.add("over");
        }
        session.lastOver = target;

        if (typeof onMove === "function") {
          onMove(target, e.clientX, e.clientY, e);
        }
      }
    }

    function onPointerUp(e) {
      if (!activeSession || activeSession.el !== el || e.pointerId !== activeSession.pointerId) {
        return;
      }

      const session = activeSession;
      const wasDragging = session.dragging;
      const x = e.clientX;
      const y = e.clientY;

      // Always clean up ghost, classes, and activeSession FIRST
      finishSession(session);

      if (wasDragging) {
        suppressClickUntil = Date.now() + 300;
        const target = findDropTarget(dropSelector, x, y, hitPadding);
        if (typeof onDrop === "function") {
          onDrop(target, x, y, e);
        }
      } else if (typeof onTap === "function") {
        suppressClickUntil = Date.now() + 300;
        onTap(e);
      }
    }

    function onPointerAbort(e) {
      if (!activeSession || activeSession.el !== el || e.pointerId !== activeSession.pointerId) {
        return;
      }

      const session = activeSession;
      const wasDragging = session.dragging;

      // Always clean up FIRST
      finishSession(session);

      if (wasDragging) {
        suppressClickUntil = Date.now() + 300;
        if (typeof onCancel === "function") {
          onCancel(e);
        }
      }
    }

    function onClickCapture(e) {
      if (Date.now() < suppressClickUntil) {
        e.preventDefault();
        e.stopPropagation();
      }
    }

    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerUp);
    el.addEventListener("pointercancel", onPointerAbort);
    el.addEventListener("lostpointercapture", onPointerAbort);
    el.addEventListener("click", onClickCapture, true);

    return {
      destroy() {
        if (activeSession && activeSession.el === el) {
          finishSession(activeSession);
        }
        el.removeEventListener("pointerdown", onPointerDown);
        el.removeEventListener("pointermove", onPointerMove);
        el.removeEventListener("pointerup", onPointerUp);
        el.removeEventListener("pointercancel", onPointerAbort);
        el.removeEventListener("lostpointercapture", onPointerAbort);
        el.removeEventListener("click", onClickCapture, true);
      }
    };
  }

  bindGlobalSafetyListeners();

  window.LittleOmarDrag = {
    shuffle,
    shuffleAvoidRepeat,
    cleanupAll,
    attachDrag,
    isDragging: () => Boolean(activeSession && activeSession.dragging)
  };
})();

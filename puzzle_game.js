// Islamic Picture-Tile Jigsaw Puzzle Engine for Little Omar (Ages 2-5).
// 4x4 rounded grid, 4 chunky wooden-edge polyomino pieces clipped via SVG <clipPath>.
// Pre-reader visual-first UI (zero visible text), single-pointer-locked drag + tap-to-place,
// randomized Fisher-Yates tray order per round, magnetic snap, gentle 3.5s idle / 2-miss visual hint,
// seam-fade reveal + one-time +2 star reward under `little_omar_starred_puzzles_v1`.
(function () {
  const STARRED_PUZZLES_KEY = "little_omar_starred_puzzles_v1";
  const SOLVED_PUZZLES_KEY = "little_omar_solved_puzzles_v1";

  function safeJSON(str, fallback) {
    try { return JSON.parse(str || "null") || fallback; } catch (_) { return fallback; }
  }

  const CELL = 100;
  let activeDragHandles = [];

  let state = {
    mode: "play", // "play" | "gallery"
    activeIdx: 0,
    placed: new Set(),
    selectedPiece: null,
    missCounts: {},
    hintPiece: null,
    idleTimer: null,
    trayOrder: null,
    prevTrayKey: "",
    isTransitioning: false,
    starred: new Set(safeJSON(localStorage.getItem(STARRED_PUZZLES_KEY), [])),
    solved: new Set(safeJSON(localStorage.getItem(SOLVED_PUZZLES_KEY), []))
  };

  function savePuzzleState() {
    localStorage.setItem(STARRED_PUZZLES_KEY, JSON.stringify([...state.starred]));
    localStorage.setItem(SOLVED_PUZZLES_KEY, JSON.stringify([...state.solved]));
  }

  function clearDragHandles() {
    activeDragHandles.forEach((h) => {
      try { h?.destroy?.(); } catch (_) {}
    });
    activeDragHandles = [];
  }

  function clearIdle() {
    if (state.idleTimer) {
      clearTimeout(state.idleTimer);
      state.idleTimer = null;
    }
  }

  function nextTrayOrder() {
    const base = [0, 1, 2, 3];
    const order = window.LittleOmarDrag?.shuffleAvoidRepeat
      ? window.LittleOmarDrag.shuffleAvoidRepeat(base, state.prevTrayKey, (x) => String(x), state.trayOrder)
      : base.slice().sort(() => Math.random() - 0.5);
    state.trayOrder = order;
    state.prevTrayKey = order.join("|");
    return order;
  }

  function startRound(idx) {
    if (typeof idx === "number") {
      state.activeIdx = idx;
    }
    state.placed.clear();
    state.selectedPiece = null;
    state.missCounts = {};
    state.hintPiece = null;
    state.isTransitioning = false;
    nextTrayOrder();
  }

  function scheduleIdleHint(puzzle, onHint) {
    clearIdle();
    if (state.isTransitioning) return;
    const order = state.trayOrder || [0, 1, 2, 3];
    const nextUnplaced = order.find((i) => !state.placed.has(i));
    if (nextUnplaced === undefined) return;
    state.idleTimer = setTimeout(() => {
      if (state.mode !== "play" || state.isTransitioning) return;
      if (window.LittleOmarDrag?.isDragging?.()) {
        scheduleIdleHint(puzzle, onHint);
        return;
      }
      state.hintPiece = state.selectedPiece !== null && !state.placed.has(state.selectedPiece)
        ? state.selectedPiece
        : nextUnplaced;
      onHint?.();
    }, 3500);
  }

  function goldenStarSVG(size = 18) {
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path d="M12 2.2l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.2z" fill="#F2C14E" stroke="#C89322" stroke-width="1.3" stroke-linejoin="round"/></svg>`;
  }

  function checkMarkSVG(size = 20) {
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l4.5 4.5L19 7.5"/></svg>`;
  }

  // Renders a single chunky wooden-edge polyomino piece SVG cropped tightly to its bounds
  function renderPieceSVG(puzzle, pieceIdx, uidPrefix, options = {}) {
    const cells = puzzle.partition[pieceIdx];
    const art = window.LittleOmarPuzzleArt;
    const b = art.pieceBounds(cells, CELL);
    const pad = 10;
    const vbX = b.x - pad;
    const vbY = b.y - pad;
    const vbW = b.w + pad * 2;
    const vbH = b.h + pad * 2 + 8; // extra bottom space for 3D wooden bevel
    const clipId = `${uidPrefix}_clip_${puzzle.id}_${pieceIdx}`;
    const sceneMarkup = puzzle.renderScene();
    const bevel = art.pieceClipSVG(cells, CELL);
    const edgeColor = options.edgeColor || "#5D3E28";

    return `<svg class="pz-piece-svg" viewBox="${vbX} ${vbY} ${vbW} ${vbH}" width="${options.width || 110}" height="${options.height || 110}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <clipPath id="${clipId}">${bevel}</clipPath>
      </defs>
      <!-- Chunky wooden-block thickness (+7px Y bevel) -->
      <g transform="translate(0,7)" fill="${edgeColor}" opacity="0.96">${bevel}</g>
      <!-- Slight dark rim around piece silhouette -->
      <g fill="${edgeColor}">${bevel}</g>
      <!-- Scene clipped cleanly inside the rounded polyomino -->
      <g clip-path="url(#${clipId})">${sceneMarkup}</g>
    </svg>`;
  }

  function renderGallery(mount, ctx) {
    window.LittleOmarDrag?.cleanupAll?.();
    clearDragHandles();
    clearIdle();
    const puzzles = window.LITTLE_OMAR_PUZZLES || [];
    const lang = ctx.getLang();

    mount.innerHTML = `<div class="pz-gallery-grid" id="pzGalleryGrid"></div>`;

    const grid = mount.querySelector("#pzGalleryGrid");
    puzzles.forEach((pz, idx) => {
      const isSolved = state.solved.has(pz.id);
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "pz-tile" + (isSolved ? " solved" : "");
      tile.style.background = pz.bg;
      tile.setAttribute("aria-label", lang === "ar" ? pz.title_ar : pz.title_en);
      tile.innerHTML = `
        <div class="pz-tile-art">
          <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            ${pz.renderScene()}
          </svg>
        </div>
        ${isSolved ? `<span class="pz-tile-star-badge" aria-hidden="true">${goldenStarSVG(22)}</span>` : ""}
      `;
      tile.onclick = () => {
        window.LittleOmarSFX?.click();
        state.mode = "play";
        startRound(idx);
        renderPlay(mount, ctx);
      };
      grid.appendChild(tile);
    });
  }

  function roadIconSVG(size = 24) {
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M4 19c2-4 6-4 8-8s6-4 8-8"/>
      <circle cx="5" cy="18" r="2.2" fill="currentColor"/>
      <circle cx="12" cy="11" r="2.2" fill="currentColor"/>
      <circle cx="19" cy="4" r="2.2" fill="currentColor"/>
    </svg>`;
  }

  function renderPlay(mount, ctx) {
    window.LittleOmarDrag?.cleanupAll?.();
    clearDragHandles();
    clearIdle();

    const puzzles = window.LITTLE_OMAR_PUZZLES || [];
    const puzzle = puzzles[state.activeIdx] || puzzles[0];
    if (!puzzle) return;
    if (!state.trayOrder) {
      nextTrayOrder();
    }

    const lang = ctx.getLang ? ctx.getLang() : "en";
    const art = window.LittleOmarPuzzleArt;
    const isComplete = state.placed.size === 4;
    const sceneMarkup = puzzle.renderScene();

    // 4 big visual star/dot pips showing placed pieces (0..4)
    const pipsHTML = [0, 1, 2, 3].map((i) =>
      i < state.placed.size
        ? goldenStarSVG(24)
        : `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="7.5" fill="rgba(59,35,20,0.16)"/></svg>`
    ).join("");

    // Build recessed 4x4 grid + placed pieces + hint outline layer
    const cellRects = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        cellRects.push(`<rect x="${c * CELL + 4}" y="${r * CELL + 4}" width="${CELL - 8}" height="${CELL - 8}" rx="18" fill="#E6D9C3" class="pz-cell-bg"/>`);
      }
    }

    const placedLayers = [0, 1, 2, 3]
      .filter((i) => state.placed.has(i))
      .map((i) => {
        const clip = art.pieceClipSVG(puzzle.partition[i], CELL);
        const id = `board_clip_${puzzle.id}_${i}`;
        return `<defs><clipPath id="${id}">${clip}</clipPath></defs>
          <g clip-path="url(#${id})">${sceneMarkup}</g>`;
      }).join("");

    const hintIdx = !isComplete && state.hintPiece !== null && !state.placed.has(state.hintPiece)
      ? state.hintPiece
      : null;
    const hintLayer = hintIdx !== null
      ? `<g class="pz-hint-halo" fill="rgba(242,193,78,0.38)" stroke="#F2C14E" stroke-width="6" stroke-dasharray="14 10">
          ${art.pieceRectsSVG(puzzle.partition[hintIdx], CELL, 5, 16)}
        </g>`
      : "";

    const hoverGhostLayer = `<g id="pzHoverGhost" class="pz-hover-ghost hidden"></g>`;

    const completeReveal = isComplete
      ? `<g class="pz-full-reveal">${sceneMarkup}</g>`
      : "";

    const trayOrder = state.trayOrder;
    const cheerOmar = typeof window.renderOmarMascot === "function"
      ? window.renderOmarMascot("cheer", 96)
      : "";

    mount.innerHTML = `
      <div class="pz-play-shell">
        <div class="pz-top-bar">
          <button type="button" id="pzRoadBtn" class="icon-btn icon-btn-road" aria-label="${lang === "ar" ? "خريطة المستويات" : "Level Road"}" title="Level Road">
            ${roadIconSVG(24)}
          </button>
          <div class="pz-status-row">
            <span class="level-badge" dir="ltr">#${state.activeIdx + 1}</span>
            <div class="pz-omar-slot" id="pzOmarSlot">${typeof window.renderOmarMascot === "function" ? window.renderOmarMascot(isComplete ? "cheer" : "idle", 52) : ""}</div>
            <div class="pz-pips" dir="ltr">${pipsHTML}</div>
          </div>
          <button type="button" id="pzReplayIconBtn" class="icon-btn icon-btn-refresh" aria-label="${lang === "ar" ? "إعادة" : "Replay"}" title="Replay">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
          </button>
        </div>

        <div class="pz-stage">
          <div class="pz-board-wrap${isComplete ? " complete" : ""}" id="pzBoardWrap">
            <svg id="pzBoardSvg" class="pz-board-svg" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${lang === "ar" ? puzzle.title_ar : puzzle.title_en}">
              <rect width="400" height="400" rx="28" fill="#D8C8AE" class="pz-board-frame"/>
              ${cellRects.join("")}
              ${hintLayer}
              ${placedLayers}
              ${hoverGhostLayer}
              ${completeReveal}
            </svg>
          </div>

          ${isComplete ? `
            <div class="pz-complete-overlay">
              <div class="win-mascot" aria-hidden="true">${cheerOmar}</div>
              <div class="win-actions">
                <button type="button" id="pzWinRoadBtn" class="icon-btn icon-btn-lg win-road-btn" aria-label="${lang === "ar" ? "خريطة المستويات" : "Level Road"}" title="Level Road">
                  ${roadIconSVG(30)}
                </button>
                <button type="button" id="pzNextBtn" class="big-next-btn" aria-label="${lang === "ar" ? "اللغز التالي" : "Next Puzzle"}">
                  <svg viewBox="0 0 48 48" width="42" height="42" fill="currentColor" aria-hidden="true"><path d="M15 10.5C15 8.2 17.5 6.8 19.5 8L38.5 20.5C40.3 21.7 40.3 24.3 38.5 25.5L19.5 38C17.5 39.2 15 37.8 15 35.5V10.5Z"/></svg>
                </button>
              </div>
            </div>
          ` : `
            <div class="pz-tray" id="pzTray" aria-label="${lang === "ar" ? "قطع الأحجية" : "Puzzle pieces"}"></div>
          `}
        </div>
      </div>
    `;

    // Wire top controls
    mount.querySelector("#pzRoadBtn").onclick = () => {
      window.LittleOmarSFX?.click();
      state.isTransitioning = false;
      if (typeof ctx.onBackToRoad === "function") {
        ctx.onBackToRoad();
      } else {
        state.mode = "gallery";
        renderGallery(mount, ctx);
      }
    };
    mount.querySelector("#pzReplayIconBtn").onclick = () => {
      window.LittleOmarSFX?.click();
      startRound(state.activeIdx);
      renderPlay(mount, ctx);
    };

    if (isComplete) {
      mount.querySelector("#pzWinRoadBtn").onclick = () => {
        window.LittleOmarSFX?.click();
        if (typeof ctx.onBackToRoad === "function") {
          ctx.onBackToRoad();
        } else {
          state.mode = "gallery";
          renderGallery(mount, ctx);
        }
      };
      mount.querySelector("#pzNextBtn").onclick = () => {
        window.LittleOmarSFX?.click();
        const nextIdx = (state.activeIdx + 1) % puzzles.length;
        if (typeof ctx.onNextLevel === "function") {
          ctx.onNextLevel(nextIdx);
        } else {
          startRound(nextIdx);
          renderPlay(mount, ctx);
        }
      };
      return;
    }

    const boardSvg = mount.querySelector("#pzBoardSvg");
    const hoverGhost = mount.querySelector("#pzHoverGhost");
    const tray = mount.querySelector("#pzTray");

    function clearHoverGhost() {
      if (hoverGhost) {
        hoverGhost.innerHTML = "";
        hoverGhost.classList.add("hidden");
      }
    }

    function setOmarMood(mood) {
      const slot = mount.querySelector("#pzOmarSlot");
      if (slot && typeof window.renderOmarMascot === "function") {
        slot.innerHTML = window.renderOmarMascot(mood, 52);
      }
    }

    function placePiece(pieceIdx, clientX, clientY) {
      if (state.isTransitioning || state.placed.has(pieceIdx)) return;
      state.placed.add(pieceIdx);
      state.selectedPiece = null;
      state.hintPiece = null;
      clearIdle();
      clearHoverGhost();
      window.LittleOmarSFX?.success(lang);
      if (clientX && clientY) ctx.starBurstAt?.(clientX, clientY);

      if (state.placed.size === 4) {
        state.isTransitioning = true;
        state.solved.add(puzzle.id);
        if (!state.starred.has(puzzle.id)) {
          state.starred.add(puzzle.id);
          ctx.addStars?.(2);
        }
        savePuzzleState();
        ctx.onComplete?.(state.activeIdx, puzzle.id);
        window.LittleOmarSFX?.levelUp(lang);
        ctx.launchConfetti?.();
      } else {
        savePuzzleState();
      }
      renderPlay(mount, ctx);
    }

    function handleMiss(pieceIdx) {
      if (state.isTransitioning || state.placed.has(pieceIdx)) return;
      state.missCounts[pieceIdx] = (state.missCounts[pieceIdx] || 0) + 1;
      window.LittleOmarSFX?.wrong(lang);
      setOmarMood("encourage");
      if (state.missCounts[pieceIdx] >= 2) {
        state.hintPiece = pieceIdx;
        renderPlay(mount, ctx);
      } else {
        scheduleIdleHint(puzzle, () => {
          if (state.mode === "play" && mount.isConnected) renderPlay(mount, ctx);
        });
      }
    }

    // Distance from a board SVG coordinate (0..400) to piece center
    function isNearHome(pieceIdx, svgX, svgY) {
      const cells = puzzle.partition[pieceIdx];
      const b = art.pieceBounds(cells, CELL);
      const cx = b.x + b.w / 2;
      const cy = b.y + b.h / 2;
      // Within ~0.85 cell of piece center OR directly over any of its own cells
      if (Math.hypot(svgX - cx, svgY - cy) <= CELL * 0.85) return true;
      const col = Math.floor(svgX / CELL);
      const row = Math.floor(svgY / CELL);
      return cells.some(([c, r]) => c === col && r === row);
    }

    function clientToBoardSVG(clientX, clientY) {
      const rect = boardSvg.getBoundingClientRect();
      return {
        inside:
          clientX >= rect.left - 28 &&
          clientX <= rect.right + 28 &&
          clientY >= rect.top - 28 &&
          clientY <= rect.bottom + 28,
        x: ((clientX - rect.left) / rect.width) * 400,
        y: ((clientY - rect.top) / rect.height) * 400
      };
    }

    // Tap-to-place directly on board when a piece is selected
    boardSvg.addEventListener("pointerdown", (e) => {
      if (state.isTransitioning) return;
      if (state.selectedPiece === null || state.placed.has(state.selectedPiece)) return;
      if (window.LittleOmarDrag?.isDragging?.()) return;
      const pt = clientToBoardSVG(e.clientX, e.clientY);
      if (!pt.inside) return;
      if (isNearHome(state.selectedPiece, pt.x, pt.y)) {
        placePiece(state.selectedPiece, e.clientX, e.clientY);
      } else {
        handleMiss(state.selectedPiece);
      }
    });

    // Populate tray with 4 chunky wooden pieces in randomized per-round order
    trayOrder.forEach((pieceIdx) => {
      const isPlaced = state.placed.has(pieceIdx);
      const isHinted = hintIdx === pieceIdx;
      const slot = document.createElement("button");
      slot.type = "button";
      slot.className = "pz-tray-slot"
        + (isPlaced ? " placed" : "")
        + (state.selectedPiece === pieceIdx ? " selected" : "")
        + (isHinted ? " idle-nudge" : "");
      slot.setAttribute("aria-label", `${lang === "ar" ? "قطعة" : "Piece"} ${pieceIdx + 1}`);

      if (isPlaced) {
        slot.disabled = true;
        slot.innerHTML = `<span class="pz-slot-check" aria-hidden="true">${checkMarkSVG(20)}</span>`;
      } else {
        slot.innerHTML = renderPieceSVG(puzzle, pieceIdx, "tray", { width: 112, height: 100 });

        if (window.LittleOmarDrag?.attachDrag) {
          const handle = window.LittleOmarDrag.attachDrag(slot, {
            dropSelector: "#pzBoardSvg",
            hitPadding: 28,
            ghostClass: "pz-drag-ghost",
            ghostHTML: () => renderPieceSVG(puzzle, pieceIdx, "drag", { width: 156, height: 156 }),
            canDrag: () => !state.isTransitioning && !state.placed.has(pieceIdx),
            onStart: () => {
              clearIdle();
              window.LittleOmarSFX?.pickup();
            },
            onMove: (target, x, y) => {
              const pt = clientToBoardSVG(x, y);
              if ((target || pt.inside) && isNearHome(pieceIdx, pt.x, pt.y)) {
                hoverGhost.innerHTML = `<g fill="rgba(255,253,247,0.42)" stroke="#FFFDF7" stroke-width="5" stroke-dasharray="10 8">${art.pieceRectsSVG(puzzle.partition[pieceIdx], CELL, 4, 16)}</g>`;
                hoverGhost.classList.remove("hidden");
              } else {
                clearHoverGhost();
              }
            },
            onDrop: (target, x, y) => {
              clearHoverGhost();
              const pt = clientToBoardSVG(x, y);
              if (target || pt.inside) {
                if (isNearHome(pieceIdx, pt.x, pt.y)) {
                  placePiece(pieceIdx, x, y);
                } else {
                  handleMiss(pieceIdx);
                }
              } else {
                scheduleIdleHint(puzzle, () => {
                  if (state.mode === "play" && mount.isConnected) renderPlay(mount, ctx);
                });
              }
            },
            onCancel: () => {
              clearHoverGhost();
              scheduleIdleHint(puzzle, () => {
                if (state.mode === "play" && mount.isConnected) renderPlay(mount, ctx);
              });
            },
            onTap: () => {
              if (state.isTransitioning || state.placed.has(pieceIdx)) return;
              window.LittleOmarSFX?.click();
              state.selectedPiece = state.selectedPiece === pieceIdx ? null : pieceIdx;
              renderPlay(mount, ctx);
            }
          });
          activeDragHandles.push(handle);
        }
      }
      tray.appendChild(slot);
    });

    scheduleIdleHint(puzzle, () => {
      if (state.mode === "play" && mount.isConnected) renderPlay(mount, ctx);
    });
  }

  window.LittleOmarPuzzleGame = {
    mount(container, ctx = {}) {
      window.LittleOmarDrag?.cleanupAll?.();
      if (!container) return;
      state.mode = "play";
      if (typeof ctx.levelIdx === "number") {
        startRound(ctx.levelIdx);
      } else {
        startRound(state.activeIdx);
      }
      renderPlay(container, ctx);
    },
    openGallery(container, ctx) {
      window.LittleOmarDrag?.cleanupAll?.();
      state.mode = "gallery";
      renderGallery(container, ctx);
    },
    getSolvedIds() {
      return [...state.solved];
    },
    resetAll() {
      window.LittleOmarDrag?.cleanupAll?.();
      clearDragHandles();
      clearIdle();
      state.starred.clear();
      state.solved.clear();
      state.placed.clear();
      state.activeIdx = 0;
      state.selectedPiece = null;
      state.hintPiece = null;
      state.missCounts = {};
      state.trayOrder = null;
      state.prevTrayKey = "";
      state.isTransitioning = false;
      savePuzzleState();
    },
    destroy() {
      window.LittleOmarDrag?.cleanupAll?.();
      clearDragHandles();
      clearIdle();
    }
  };
})();

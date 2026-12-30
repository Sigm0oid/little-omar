// Islamic Picture-Tile Jigsaw Puzzle Engine for Little Omar (Ages 2-5).
// 4x4 rounded grid, 4 chunky wooden-edge polyomino pieces clipped via SVG <clipPath>.
// Dual input (pointer drag + tap-to-place), magnetic snap, zero rotation, zero timer,
// gentle encouraging miss feedback, hint-halo after 2 misses / 4s idle,
// seam-fade reveal + one-time +2 star reward under `little_omar_starred_puzzles_v1`.
(function () {
  const STARRED_PUZZLES_KEY = "little_omar_starred_puzzles_v1";
  const SOLVED_PUZZLES_KEY = "little_omar_solved_puzzles_v1";

  function safeJSON(str, fallback) {
    try { return JSON.parse(str || "null") || fallback; } catch (_) { return fallback; }
  }

  const CELL = 100;
  let state = {
    mode: "gallery", // "gallery" | "play"
    activeIdx: 0,
    placed: new Set(),
    selectedPiece: null,
    missCounts: {},
    hintPiece: null,
    idleTimer: null,
    starred: new Set(safeJSON(localStorage.getItem(STARRED_PUZZLES_KEY), [])),
    solved: new Set(safeJSON(localStorage.getItem(SOLVED_PUZZLES_KEY), []))
  };

  function savePuzzleState() {
    localStorage.setItem(STARRED_PUZZLES_KEY, JSON.stringify([...state.starred]));
    localStorage.setItem(SOLVED_PUZZLES_KEY, JSON.stringify([...state.solved]));
  }

  function clearIdle() {
    if (state.idleTimer) {
      clearTimeout(state.idleTimer);
      state.idleTimer = null;
    }
  }

  function scheduleIdleHint(puzzle, onHint) {
    clearIdle();
    const nextUnplaced = [0, 1, 2, 3].find((i) => !state.placed.has(i));
    if (nextUnplaced === undefined) return;
    state.idleTimer = setTimeout(() => {
      if (state.mode !== "play") return;
      state.hintPiece = state.selectedPiece !== null && !state.placed.has(state.selectedPiece)
        ? state.selectedPiece
        : nextUnplaced;
      onHint?.();
    }, 4000);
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
    const highlightColor = options.highlightColor || "rgba(255,255,255,0.42)";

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
    clearIdle();
    const puzzles = window.LITTLE_OMAR_PUZZLES || [];
    const lang = ctx.getLang();
    const heading = lang === "ar" ? "ألغاز عمر الإسلامية" : "Picture Puzzles";
    const sub = lang === "ar" ? "اختر صورة وركّب القطع!" : "Pick a picture & snap the tiles!";

    mount.innerHTML = `
      <div class="pz-gallery-head">
        <div class="pz-omar-mini">${window.renderOmarMascot("idle", 56)}</div>
        <div>
          <h2 class="pz-heading">${heading}</h2>
          <p class="pz-sub">${sub}</p>
        </div>
      </div>
      <div class="pz-gallery-grid" id="pzGalleryGrid"></div>
    `;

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
        <span class="pz-tile-title"><span class="pz-tile-badge" dir="ltr">${isSolved ? "✓" : `P${idx + 1}`}</span>${lang === "ar" ? pz.title_ar : pz.title_en}</span>
      `;
      tile.onclick = () => {
        window.LittleOmarSFX?.click();
        state.mode = "play";
        state.activeIdx = idx;
        state.placed.clear();
        state.selectedPiece = null;
        state.missCounts = {};
        state.hintPiece = null;
        renderPlay(mount, ctx);
      };
      grid.appendChild(tile);
    });
  }

  function renderPlay(mount, ctx) {
    clearIdle();
    const puzzles = window.LITTLE_OMAR_PUZZLES || [];
    const puzzle = puzzles[state.activeIdx] || puzzles[0];
    if (!puzzle) return;
    const lang = ctx.getLang();
    const art = window.LittleOmarPuzzleArt;
    const isComplete = state.placed.size === 4;
    const sceneMarkup = puzzle.renderScene();

    // Pips (0..4)
    const pipsHTML = [0, 1, 2, 3].map((i) =>
      i < state.placed.size
        ? `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 2.2l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.2z" fill="#F2C14E" stroke="#C89322" stroke-width="1.3"/></svg>`
        : `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="7" fill="rgba(59,35,20,0.16)"/></svg>`
    ).join("");

    // Compact P1-P6 switcher pills
    const pillsHTML = puzzles.map((pz, idx) => {
      const active = idx === state.activeIdx;
      const done = state.solved.has(pz.id);
      return `<button type="button" class="pz-switch-pill${active ? " active" : ""}${done ? " done" : ""}" data-idx="${idx}" dir="ltr" aria-label="${lang === "ar" ? pz.title_ar : pz.title_en}">${done && !active ? "✓" : `P${idx + 1}`}</button>`;
    }).join("");

    // Build recessed 4x4 grid + placed pieces + ghost hint layer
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

    const completeOverlay = isComplete
      ? `<g class="pz-full-reveal">${sceneMarkup}</g>`
      : "";

    // Order tray pieces consistently (shuffled visually once per puzzle via fixed order)
    const trayOrder = [2, 0, 3, 1];

    mount.innerHTML = `
      <div class="pz-play-shell">
        <div class="pz-top-bar">
          <button type="button" id="pzGalleryBackBtn" class="pz-chip-btn" aria-label="${lang === "ar" ? "كل الألغاز" : "All Puzzles"}">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
              <rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/>
              <rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>
            </svg>
          </button>
          <div class="pz-pills" role="tablist">${pillsHTML}</div>
          <button type="button" id="pzReplayIconBtn" class="pz-chip-btn" aria-label="${lang === "ar" ? "إعادة" : "Replay"}">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
          </button>
        </div>

        <div class="pz-status-row">
          <div class="pz-omar-slot" id="pzOmarSlot">${window.renderOmarMascot(isComplete ? "cheer" : "idle", 52)}</div>
          <div class="pz-title-wrap">
            <div class="pz-scene-title">${lang === "ar" ? puzzle.title_ar : puzzle.title_en}</div>
            <div class="pz-pips" dir="ltr">${pipsHTML}</div>
          </div>
        </div>

        <div class="pz-stage">
          <div class="pz-board-wrap${isComplete ? " complete" : ""}" id="pzBoardWrap">
            <svg id="pzBoardSvg" class="pz-board-svg" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${lang === "ar" ? puzzle.title_ar : puzzle.title_en}">
              <rect width="400" height="400" rx="28" fill="#D8C8AE" class="pz-board-frame"/>
              ${cellRects.join("")}
              ${hintLayer}
              ${placedLayers}
              ${hoverGhostLayer}
              ${completeOverlay}
            </svg>
          </div>

          ${isComplete ? `
            <div class="pz-complete-card">
              <div class="pz-complete-msg">${lang === "ar" ? puzzle.complete_ar : puzzle.complete_en}</div>
              <div class="pz-complete-actions">
                <button type="button" id="pzNextBtn" class="cta-btn cta-teal">
                  ${lang === "ar" ? "اللغز التالي" : "Next Puzzle"}
                </button>
                <button type="button" id="pzReplayBtn" class="cta-btn cta-saffron">
                  ${lang === "ar" ? "إعادة اللعب" : "Play Again"}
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
    mount.querySelector("#pzGalleryBackBtn").onclick = () => {
      window.LittleOmarSFX?.click();
      state.mode = "gallery";
      renderGallery(mount, ctx);
    };
    mount.querySelector("#pzReplayIconBtn").onclick = () => {
      window.LittleOmarSFX?.click();
      state.placed.clear();
      state.selectedPiece = null;
      state.missCounts = {};
      state.hintPiece = null;
      renderPlay(mount, ctx);
    };
    mount.querySelectorAll(".pz-switch-pill").forEach((btn) => {
      btn.onclick = () => {
        window.LittleOmarSFX?.click();
        state.activeIdx = parseInt(btn.dataset.idx, 10) || 0;
        state.placed.clear();
        state.selectedPiece = null;
        state.missCounts = {};
        state.hintPiece = null;
        renderPlay(mount, ctx);
      };
    });

    if (isComplete) {
      mount.querySelector("#pzNextBtn").onclick = () => {
        window.LittleOmarSFX?.click();
        state.activeIdx = (state.activeIdx + 1) % puzzles.length;
        state.placed.clear();
        state.selectedPiece = null;
        state.missCounts = {};
        state.hintPiece = null;
        renderPlay(mount, ctx);
      };
      mount.querySelector("#pzReplayBtn").onclick = () => {
        window.LittleOmarSFX?.click();
        state.placed.clear();
        state.selectedPiece = null;
        state.missCounts = {};
        state.hintPiece = null;
        renderPlay(mount, ctx);
      };
      return;
    }

    const boardSvg = mount.querySelector("#pzBoardSvg");
    const hoverGhost = mount.querySelector("#pzHoverGhost");
    const tray = mount.querySelector("#pzTray");

    function setOmarMood(mood) {
      const slot = mount.querySelector("#pzOmarSlot");
      if (slot && typeof window.renderOmarMascot === "function") {
        slot.innerHTML = window.renderOmarMascot(mood, 52);
      }
    }

    function placePiece(pieceIdx, clientX, clientY) {
      if (state.placed.has(pieceIdx)) return;
      state.placed.add(pieceIdx);
      state.selectedPiece = null;
      state.hintPiece = null;
      clearIdle();
      window.LittleOmarSFX?.success(lang);
      if (clientX && clientY) ctx.starBurstAt?.(clientX, clientY);

      if (state.placed.size === 4) {
        state.solved.add(puzzle.id);
        let earned = 0;
        if (!state.starred.has(puzzle.id)) {
          state.starred.add(puzzle.id);
          earned = 2;
          ctx.addStars?.(2);
        }
        savePuzzleState();
        window.LittleOmarSFX?.levelUp(lang);
        ctx.launchConfetti?.();
        ctx.showToast?.(
          earned > 0
            ? (lang === "ar" ? "يا سلام! +٢ نجمتان!" : "Hooray! +2 Stars!")
            : (lang === "ar" ? "رائع! أكملت الصورة!" : "Awesome! Picture complete!"),
          false
        );
      } else {
        savePuzzleState();
      }
      renderPlay(mount, ctx);
    }

    function handleMiss(pieceIdx) {
      state.missCounts[pieceIdx] = (state.missCounts[pieceIdx] || 0) + 1;
      window.LittleOmarSFX?.wrong(lang);
      setOmarMood("encourage");
      ctx.showToast?.(lang === "ar" ? "لنجرّب هذا المكان!" : "Let's try this one!", false);
      if (state.missCounts[pieceIdx] >= 2) {
        state.hintPiece = pieceIdx;
        renderPlay(mount, ctx);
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
        inside: clientX >= rect.left - 24 && clientX <= rect.right + 24 && clientY >= rect.top - 24 && clientY <= rect.bottom + 24,
        x: ((clientX - rect.left) / rect.width) * 400,
        y: ((clientY - rect.top) / rect.height) * 400
      };
    }

    // Tap-to-place directly on board when a piece is selected
    boardSvg.addEventListener("pointerdown", (e) => {
      if (state.selectedPiece === null || state.placed.has(state.selectedPiece)) return;
      const pt = clientToBoardSVG(e.clientX, e.clientY);
      if (!pt.inside) return;
      if (isNearHome(state.selectedPiece, pt.x, pt.y)) {
        placePiece(state.selectedPiece, e.clientX, e.clientY);
      } else {
        handleMiss(state.selectedPiece);
      }
    });

    // Populate tray with 4 chunky wooden pieces
    trayOrder.forEach((pieceIdx) => {
      const isPlaced = state.placed.has(pieceIdx);
      const slot = document.createElement("button");
      slot.type = "button";
      slot.className = "pz-tray-slot"
        + (isPlaced ? " placed" : "")
        + (state.selectedPiece === pieceIdx ? " selected" : "");
      slot.setAttribute("aria-label", `${lang === "ar" ? "قطعة" : "Piece"} ${pieceIdx + 1}`);
      if (isPlaced) {
        slot.disabled = true;
        slot.innerHTML = `<span class="pz-slot-check" aria-hidden="true">✓</span>`;
      } else {
        slot.innerHTML = renderPieceSVG(puzzle, pieceIdx, "tray", { width: 112, height: 100 });

        // Unified pointer drag + tap-to-select
        let dragging = false;
        let moved = false;
        let startX = 0;
        let startY = 0;
        let ghost = null;
        let pointerId = null;

        const clearGhost = () => {
          if (ghost) { ghost.remove(); ghost = null; }
          if (hoverGhost) {
            hoverGhost.innerHTML = "";
            hoverGhost.classList.add("hidden");
          }
          slot.classList.remove("dragging-source");
          dragging = false;
          pointerId = null;
        };

        slot.addEventListener("pointerdown", (e) => {
          if (e.button && e.button !== 0) return;
          pointerId = e.pointerId;
          startX = e.clientX;
          startY = e.clientY;
          moved = false;
          dragging = true;
          try { slot.setPointerCapture(pointerId); } catch (_) {}
        });

        slot.addEventListener("pointermove", (e) => {
          if (!dragging || e.pointerId !== pointerId) return;
          const dx = e.clientX - startX;
          const dy = e.clientY - startY;
          if (!moved && Math.hypot(dx, dy) > 7) {
            moved = true;
            window.LittleOmarSFX?.pickup();
            slot.classList.add("dragging-source");
            ghost = document.createElement("div");
            ghost.className = "pz-drag-ghost";
            ghost.innerHTML = renderPieceSVG(puzzle, pieceIdx, "drag", { width: 156, height: 156 });
            document.body.appendChild(ghost);
          }
          if (moved && ghost) {
            e.preventDefault();
            ghost.style.left = `${e.clientX}px`;
            ghost.style.top = `${e.clientY}px`;
            const pt = clientToBoardSVG(e.clientX, e.clientY);
            if (pt.inside && isNearHome(pieceIdx, pt.x, pt.y)) {
              hoverGhost.innerHTML = `<g fill="rgba(255,253,247,0.42)" stroke="#FFFDF7" stroke-width="5" stroke-dasharray="10 8">${art.pieceRectsSVG(puzzle.partition[pieceIdx], CELL, 4, 16)}</g>`;
              hoverGhost.classList.remove("hidden");
            } else {
              hoverGhost.innerHTML = "";
              hoverGhost.classList.add("hidden");
            }
          }
        });

        slot.addEventListener("pointerup", (e) => {
          if (!dragging || e.pointerId !== pointerId) return;
          try { slot.releasePointerCapture(pointerId); } catch (_) {}
          const didMove = moved;
          clearGhost();
          if (didMove) {
            const pt = clientToBoardSVG(e.clientX, e.clientY);
            if (pt.inside) {
              if (isNearHome(pieceIdx, pt.x, pt.y)) {
                placePiece(pieceIdx, e.clientX, e.clientY);
              } else {
                handleMiss(pieceIdx);
              }
            }
          } else {
            window.LittleOmarSFX?.click();
            state.selectedPiece = state.selectedPiece === pieceIdx ? null : pieceIdx;
            renderPlay(mount, ctx);
          }
        });

        slot.addEventListener("pointercancel", clearGhost);
      }
      tray.appendChild(slot);
    });

    scheduleIdleHint(puzzle, () => {
      if (state.mode === "play" && mount.isConnected) renderPlay(mount, ctx);
    });
  }

  window.LittleOmarPuzzleGame = {
    mount(container, ctx) {
      if (!container) return;
      if (state.mode === "play") renderPlay(container, ctx);
      else renderGallery(container, ctx);
    },
    openGallery(container, ctx) {
      state.mode = "gallery";
      renderGallery(container, ctx);
    },
    resetAll() {
      state.starred.clear();
      state.solved.clear();
      state.placed.clear();
      state.selectedPiece = null;
      state.hintPiece = null;
      state.missCounts = {};
      savePuzzleState();
    },
    destroy() {
      clearIdle();
    }
  };
})();

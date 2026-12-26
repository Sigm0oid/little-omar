// Joyful offline Web Audio Sound Engine for Little Omar (Ages 2-5).
// Zero external audio files required — works 100% offline on Web & Android APK!

(function () {
  const MUTE_KEY = "little_omar_muted_v1";
  let muted = localStorage.getItem(MUTE_KEY) === "true";
  let audioCtx = null;

  function getCtx() {
    if (muted) return null;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    } catch (_) {
      return null;
    }
  }

  function tone(freq, startOffset, dur, type = "sine", vol = 0.09, slideTo = null) {
    const ctx = getCtx();
    if (!ctx) return;
    const t0 = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  window.LittleOmarSFX = {
    isMuted: () => muted,
    toggleMute() {
      muted = !muted;
      localStorage.setItem(MUTE_KEY, String(muted));
      if (!muted) this.click();
      return muted;
    },
    click() {
      // Crisp playful button pop
      tone(520, 0, 0.075, "triangle", 0.08, 760);
    },
    pickup() {
      // Soft upward blip when picking a toy/book
      tone(440, 0, 0.09, "sine", 0.07, 660);
    },
    success() {
      // Sparkling rising chime when item lands correctly!
      tone(523.25, 0.00, 0.14, "triangle", 0.10);
      tone(659.25, 0.07, 0.16, "triangle", 0.10);
      tone(783.99, 0.14, 0.24, "sine", 0.11);
    },
    wrong() {
      // Gentle friendly try-again wobble (never scary for ages 2-5!)
      tone(290, 0.00, 0.12, "sine", 0.07, 235);
      tone(240, 0.10, 0.14, "sine", 0.06, 210);
    },
    levelUp() {
      // Cheerful fanfare when level completes & next level unlocks!
      tone(523.25, 0.00, 0.14, "triangle", 0.11);
      tone(659.25, 0.10, 0.14, "triangle", 0.11);
      tone(783.99, 0.20, 0.16, "triangle", 0.11);
      tone(1046.5, 0.32, 0.36, "sine", 0.13);
      tone(783.99, 0.44, 0.18, "triangle", 0.09);
      tone(1046.5, 0.56, 0.45, "sine", 0.14);
    }
  };
})();

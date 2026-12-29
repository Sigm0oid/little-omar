// Clip-first offline audio player for Little Omar (Ages 2-5).
// Android WebView often lacks Web Speech synthesis, so this module attempts to play
// bundled recorded clips at `audio/{lang}/{clipId}.mp3` (or `.wav`) first, falling
// back to Web Audio chimes + optional SpeechSynthesis only when a clip is absent.

(function () {
  const MUTE_KEY = "little_omar_muted_v1";
  let muted = localStorage.getItem(MUTE_KEY) === "true";
  let audioCtx = null;
  let currentClip = null;
  const missingClipCache = new Set();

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

  function tone(freq, startOffset, dur, type = "triangle", vol = 0.24, slideTo = null) {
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
    osc.stop(t0 + dur + 0.03);
  }

  function sparkleNoise(startOffset = 0, dur = 0.35, vol = 0.14) {
    const ctx = getCtx();
    if (!ctx) return;
    const bufSize = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.55));
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filt = ctx.createBiquadFilter();
    filt.type = "bandpass";
    filt.frequency.value = 1900;
    filt.Q.value = 1.2;
    const gain = ctx.createGain();
    gain.gain.value = vol;
    src.connect(filt);
    filt.connect(gain);
    gain.connect(ctx.destination);
    src.start(ctx.currentTime + startOffset);
  }

  function stopVoice() {
    if (currentClip) {
      try {
        currentClip.pause();
        currentClip.currentTime = 0;
      } catch (_) {}
      currentClip = null;
    }
    if (typeof window.speechSynthesis !== "undefined") {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  function speakFallback(text, lang = "en") {
    if (muted || !text || typeof window.speechSynthesis === "undefined") return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang === "ar" ? "ar-SA" : "en-US";
      u.rate = lang === "ar" ? 0.96 : 1.02;
      u.pitch = 1.18;
      u.volume = 1.0;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function playClip(clipId, lang = "en", fallbackText = "") {
    if (muted || !clipId) return;
    const key = `${lang}/${clipId}`;
    stopVoice();
    if (missingClipCache.has(key)) {
      speakFallback(fallbackText, lang);
      return;
    }
    const audio = new Audio(`audio/${key}.mp3`);
    audio.volume = 1.0;
    currentClip = audio;
    const onFail = () => {
      missingClipCache.add(key);
      if (currentClip === audio) currentClip = null;
      speakFallback(fallbackText, lang);
    };
    audio.addEventListener("error", onFail, { once: true });
    const p = audio.play();
    if (p && typeof p.catch === "function") {
      p.catch(onFail);
    }
  }

  const YAY_EN = [
    ["yay_1", "Yay!"],
    ["yay_2", "Awesome!"],
    ["yay_3", "Great job!"]
  ];
  const YAY_AR = [
    ["yay_1", "أحسنت!"],
    ["yay_2", "يا سلام!"],
    ["yay_3", "ممتاز!"]
  ];
  const TRY_EN = [
    ["try_1", "Let's try this one!"],
    ["try_2", "Almost! Try again!"]
  ];
  const TRY_AR = [
    ["try_1", "لنجرّب هذا المكان!"],
    ["try_2", "قريب جداً! حاول مجدداً!"]
  ];

  window.LittleOmarSFX = {
    isMuted: () => muted,
    toggleMute() {
      muted = !muted;
      localStorage.setItem(MUTE_KEY, String(muted));
      if (muted) stopVoice();
      if (!muted) this.click();
      return muted;
    },
    click() {
      tone(540, 0, 0.08, "triangle", 0.22, 820);
    },
    pickup() {
      tone(460, 0, 0.10, "sine", 0.20, 720);
    },
    success(lang = "en") {
      tone(523.25, 0.00, 0.16, "triangle", 0.26);
      tone(659.25, 0.07, 0.18, "triangle", 0.26);
      tone(783.99, 0.14, 0.26, "sine", 0.28);
      tone(1046.5, 0.20, 0.30, "sine", 0.24);
      sparkleNoise(0.10, 0.26, 0.12);
      const list = lang === "ar" ? YAY_AR : YAY_EN;
      const [id, text] = list[Math.floor(Math.random() * list.length)];
      playClip(id, lang, text);
    },
    wrong(lang = "en") {
      // Gentle curious upward bop (never a harsh buzzer)
      tone(330, 0.00, 0.14, "sine", 0.16, 392);
      const list = lang === "ar" ? TRY_AR : TRY_EN;
      const [id, text] = list[Math.floor(Math.random() * list.length)];
      playClip(id, lang, text);
    },
    levelUp(lang = "en") {
      tone(523.25, 0.00, 0.16, "triangle", 0.28);
      tone(659.25, 0.10, 0.16, "triangle", 0.28);
      tone(783.99, 0.20, 0.18, "triangle", 0.28);
      tone(1046.5, 0.32, 0.42, "sine", 0.32);
      tone(783.99, 0.46, 0.20, "triangle", 0.24);
      tone(1046.5, 0.60, 0.55, "sine", 0.32);
      sparkleNoise(0.32, 0.50, 0.18);
      sparkleNoise(0.62, 0.55, 0.16);
      playClip(
        "level_complete",
        lang,
        lang === "ar" ? "يا سلام! أنهيت المستوى!" : "Hooray! Level complete!"
      );
    },
    playClip,
    say(text, lang = "en", clipId = null) {
      if (clipId) {
        playClip(clipId, lang, text);
        return;
      }
      if (!text) return;
      speakFallback(text, lang);
    }
  };
})();

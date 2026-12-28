// Joyful, high-volume offline Web Audio SFX + Spoken Voice Reactions ("Yay!", "Oh no!") for Little Omar (Ages 2-5).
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
    // Soft celebration shimmer / applause-like burst using filtered white noise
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

  function speak(text, lang = "en") {
    if (muted || typeof window.speechSynthesis === "undefined") return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang === "ar" ? "ar-SA" : "en-US";
      u.rate = lang === "ar" ? 1.0 : 1.08;
      u.pitch = 1.28; // warm cheerful kid-friendly tone
      u.volume = 1.0;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  const YAY_EN = ["Yay!", "Awesome!", "Great job!", "Woohoo!", "Super!"];
  const YAY_AR = ["أحسنت!", "يا سلام!", "ممتاز!", "رائع!"];
  const OHNO_EN = ["Oh no! Try again!", "Oops! Try again!"];
  const OHNO_AR = ["أوه! حاول مجدداً!", "لا بأس، جرّب مرة أخرى!"];

  window.LittleOmarSFX = {
    isMuted: () => muted,
    toggleMute() {
      muted = !muted;
      localStorage.setItem(MUTE_KEY, String(muted));
      if (muted && typeof window.speechSynthesis !== "undefined") window.speechSynthesis.cancel();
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
      // Bright louder chime arpeggio + joyful voice "Yay!"
      tone(523.25, 0.00, 0.16, "triangle", 0.26);
      tone(659.25, 0.07, 0.18, "triangle", 0.26);
      tone(783.99, 0.14, 0.26, "sine", 0.28);
      tone(1046.5, 0.20, 0.30, "sine", 0.24);
      sparkleNoise(0.10, 0.26, 0.12);
      const list = lang === "ar" ? YAY_AR : YAY_EN;
      speak(list[Math.floor(Math.random() * list.length)], lang);
    },
    wrong(lang = "en") {
      // Gentle friendly boop + "Oh no! Try again!"
      tone(290, 0.00, 0.15, "sine", 0.22, 220);
      tone(220, 0.12, 0.18, "sine", 0.20, 185);
      const list = lang === "ar" ? OHNO_AR : OHNO_EN;
      speak(list[Math.floor(Math.random() * list.length)], lang);
    },
    levelUp(lang = "en") {
      // Big joyful celebration fanfare + shimmer applause + voice!
      tone(523.25, 0.00, 0.16, "triangle", 0.28);
      tone(659.25, 0.10, 0.16, "triangle", 0.28);
      tone(783.99, 0.20, 0.18, "triangle", 0.28);
      tone(1046.5, 0.32, 0.42, "sine", 0.32);
      tone(783.99, 0.46, 0.20, "triangle", 0.24);
      tone(1046.5, 0.60, 0.55, "sine", 0.32);
      sparkleNoise(0.32, 0.50, 0.18);
      sparkleNoise(0.62, 0.55, 0.16);
      speak(lang === "ar" ? "يا سلام! أنهيت المستوى وفتحت المستوى التالي!" : "Yay! Hooray! Level complete!", lang);
    },
    say(text, lang = "en") {
      if (!text) return;
      speak(text, lang);
    }
  };
})();

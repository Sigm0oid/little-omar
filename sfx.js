// Joyful crowd-style Web Audio sound engine for Little Omar (Ages 2-5).
// Synthesizes warm applause, cheering crowds, encouraging reactions, and tactile
// micro-sounds with master anti-clipping compression and mobile Safari/Chrome unlock.

(function () {
  const MUTE_KEY = "little_omar_muted_v1";
  const MASTER_VOLUME = 0.84;

  const THROTTLE_MS = {
    click: 60,
    pickup: 60,
    wrong: 280,
    success: 180,
    levelUp: 400
  };

  let muted = readMutedPref();
  let audioCtx = null;
  let compressor = null;
  let masterGain = null;
  let noiseBuffer = null;
  let unlocked = false;
  let activeWrongGroup = null;

  const lastTriggered = {
    click: 0,
    pickup: 0,
    wrong: 0,
    success: 0,
    levelUp: 0
  };

  function readMutedPref() {
    try {
      return window.localStorage.getItem(MUTE_KEY) === "true";
    } catch (_) {
      return false;
    }
  }

  function writeMutedPref(val) {
    try {
      window.localStorage.setItem(MUTE_KEY, String(val));
    } catch (_) {}
  }

  function nowMs() {
    return typeof performance !== "undefined" && typeof performance.now === "function"
      ? performance.now()
      : Date.now();
  }

  function canTrigger(kind) {
    const t = nowMs();
    const minGap = THROTTLE_MS[kind] || 0;
    if (t - lastTriggered[kind] < minGap) return false;
    lastTriggered[kind] = t;
    return true;
  }

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function ensureGraph() {
    if (audioCtx) return audioCtx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      audioCtx = new AudioCtx();
      compressor = audioCtx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-14, audioCtx.currentTime);
      compressor.knee.setValueAtTime(18, audioCtx.currentTime);
      compressor.ratio.setValueAtTime(10, audioCtx.currentTime);
      compressor.attack.setValueAtTime(0.004, audioCtx.currentTime);
      compressor.release.setValueAtTime(0.14, audioCtx.currentTime);

      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(muted ? 0 : MASTER_VOLUME, audioCtx.currentTime);

      compressor.connect(masterGain);
      masterGain.connect(audioCtx.destination);
      return audioCtx;
    } catch (_) {
      audioCtx = null;
      compressor = null;
      masterGain = null;
      return null;
    }
  }

  function getNoiseBuffer(ctx) {
    if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) return noiseBuffer;
    const length = Math.floor(ctx.sampleRate * 1.2);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    noiseBuffer = buffer;
    return noiseBuffer;
  }

  function getActiveCtx() {
    if (muted) return null;
    const ctx = ensureGraph();
    if (!ctx) return null;
    if (ctx.state === "suspended" || ctx.state === "interrupted") {
      try {
        const p = ctx.resume();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch (_) {}
    }
    return ctx;
  }

  function setMasterMute(isMuted) {
    if (!audioCtx || !masterGain) return;
    const t = audioCtx.currentTime;
    try {
      masterGain.gain.cancelScheduledValues(t);
      masterGain.gain.setValueAtTime(masterGain.gain.value, t);
      masterGain.gain.linearRampToValueAtTime(isMuted ? 0 : MASTER_VOLUME, t + 0.025);
    } catch (_) {
      masterGain.gain.value = isMuted ? 0 : MASTER_VOLUME;
    }
  }

  function unlock() {
    const ctx = ensureGraph();
    if (!ctx) return false;
    try {
      if (ctx.state === "suspended" || ctx.state === "interrupted") {
        const p = ctx.resume();
        if (p && typeof p.catch === "function") p.catch(() => {});
      }
      // 1-sample silent buffer immediately unlocks iOS Safari Web Audio on first touch
      const silent = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = silent;
      src.connect(masterGain || ctx.destination);
      src.start(0);
      unlocked = true;
      detachUnlockListeners();
      return true;
    } catch (_) {
      return false;
    }
  }

  function onFirstGesture() {
    unlock();
  }

  function attachUnlockListeners() {
    if (typeof window === "undefined") return;
    const opts = { capture: true, passive: true };
    window.addEventListener("pointerdown", onFirstGesture, opts);
    window.addEventListener("touchstart", onFirstGesture, opts);
    window.addEventListener("keydown", onFirstGesture, opts);
  }

  function detachUnlockListeners() {
    if (typeof window === "undefined") return;
    const opts = { capture: true, passive: true };
    window.removeEventListener("pointerdown", onFirstGesture, opts);
    window.removeEventListener("touchstart", onFirstGesture, opts);
    window.removeEventListener("keydown", onFirstGesture, opts);
  }

  attachUnlockListeners();

  function connectWithPan(ctx, node, panValue, dest) {
    const target = dest || compressor;
    if (typeof ctx.createStereoPanner === "function" && panValue !== 0) {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(Math.max(-1, Math.min(1, panValue)), ctx.currentTime);
      node.connect(panner);
      panner.connect(target);
      return panner;
    }
    node.connect(target);
    return null;
  }

  // Warm marimba/bell chime with gentle second-harmonic shimmer
  function scheduleBellNote(ctx, freq, startTime, dur, vol, pan = 0, dest = null) {
    const osc = ctx.createOscillator();
    const harm = ctx.createOscillator();
    const gain = ctx.createGain();
    const harmGain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, startTime);

    harm.type = "sine";
    harm.frequency.setValueAtTime(freq * 2, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(vol, startTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    harmGain.gain.setValueAtTime(0.0001, startTime);
    harmGain.gain.linearRampToValueAtTime(vol * 0.28, startTime + 0.008);
    harmGain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur * 0.65);

    osc.connect(gain);
    harm.connect(harmGain);
    harmGain.connect(gain);
    connectWithPan(ctx, gain, pan, dest);

    osc.start(startTime);
    harm.start(startTime);
    osc.stop(startTime + dur + 0.03);
    harm.stop(startTime + dur + 0.03);
  }

  // Organic single hand-clap burst (bandpass-filtered noise with stereo placement)
  function scheduleClap(ctx, startTime, dur, freq, vol, pan, dest = null) {
    const buf = getNoiseBuffer(ctx);
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(freq, startTime);
    filter.Q.setValueAtTime(rand(1.5, 2.7), startTime);

    const env = ctx.createGain();
    const attack = Math.min(0.004, dur * 0.15);
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(vol, startTime + attack);
    // Subtle palm-slap micro-bounce on longer claps
    if (dur > 0.028) {
      env.gain.exponentialRampToValueAtTime(vol * 0.32, startTime + dur * 0.35);
      env.gain.linearRampToValueAtTime(vol * 0.52, startTime + dur * 0.45);
    }
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    src.connect(filter);
    filter.connect(env);
    connectWithPan(ctx, env, pan, dest);

    const maxOffset = Math.max(0, buf.duration - dur - 0.02);
    const offset = rand(0, maxOffset);
    src.start(startTime, offset, dur + 0.015);
  }

  // Layered crowd applause generator
  function scheduleApplause(ctx, baseTime, count, totalDur, peakVol, crescendo = false) {
    for (let i = 0; i < count; i++) {
      // Spread organically across duration with slight random jitter
      const progress = i / Math.max(1, count - 1);
      const jitter = rand(-0.035, 0.035);
      const relTime = Math.max(0, Math.min(totalDur - 0.05, progress * (totalDur - 0.08) + jitter));
      const t = baseTime + relTime;

      const clapDur = rand(0.018, 0.045);
      const freq = rand(1100, 2400);
      const pan = rand(-0.78, 0.78);

      let envScale;
      if (crescendo) {
        // Energetic crescendo up to 55%, then gentle fade-out
        if (progress < 0.55) {
          envScale = 0.55 + (progress / 0.55) * 0.45;
        } else {
          envScale = 1.0 - ((progress - 0.55) / 0.45) * 0.65;
        }
      } else {
        // Quick lively burst tapering gently
        envScale = progress < 0.25 ? 0.75 + progress : 1.0 - ((progress - 0.25) / 0.75) * 0.55;
      }

      const vol = peakVol * envScale * rand(0.72, 1.12);
      scheduleClap(ctx, t, clapDur, freq, vol, pan);
    }
  }

  // Single warm vocal-formant cheer voice ("Yay!" / "Woo!")
  function scheduleCheerVoice(ctx, startTime, dur, basePitch, vol, pan, dest = null) {
    const oscSaw = ctx.createOscillator();
    const oscTri = ctx.createOscillator();
    const sawGain = ctx.createGain();
    const triGain = ctx.createGain();

    oscSaw.type = "sawtooth";
    oscTri.type = "triangle";

    const detune = rand(-16, 16);
    oscSaw.detune.setValueAtTime(detune, startTime);
    oscTri.detune.setValueAtTime(-detune * 0.5, startTime);

    // Enthusiastic upward vocal pitch contour ("yaaaay!")
    const startPitch = basePitch * rand(0.86, 0.92);
    const peakPitch = basePitch * rand(1.16, 1.26);
    const endPitch = basePitch * rand(1.06, 1.14);

    oscSaw.frequency.setValueAtTime(startPitch, startTime);
    oscSaw.frequency.exponentialRampToValueAtTime(peakPitch, startTime + dur * 0.34);
    oscSaw.frequency.exponentialRampToValueAtTime(endPitch, startTime + dur);

    oscTri.frequency.setValueAtTime(startPitch, startTime);
    oscTri.frequency.exponentialRampToValueAtTime(peakPitch, startTime + dur * 0.34);
    oscTri.frequency.exponentialRampToValueAtTime(endPitch, startTime + dur);

    // Gentle human vibrato
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = "sine";
    lfo.frequency.setValueAtTime(rand(5.2, 6.8), startTime);
    lfoGain.gain.setValueAtTime(basePitch * rand(0.012, 0.02), startTime);
    lfo.connect(lfoGain);
    lfoGain.connect(oscSaw.frequency);
    lfoGain.connect(oscTri.frequency);

    sawGain.gain.setValueAtTime(0.58, startTime);
    triGain.gain.setValueAtTime(0.42, startTime);

    const mix = ctx.createGain();
    oscSaw.connect(sawGain);
    oscTri.connect(triGain);
    sawGain.connect(mix);
    triGain.connect(mix);

    // Dual parallel vowel formant filters sweeping upward (~700/1900Hz -> ~950/2400Hz)
    const f1 = ctx.createBiquadFilter();
    f1.type = "bandpass";
    f1.frequency.setValueAtTime(700 * rand(0.92, 1.08), startTime);
    f1.frequency.exponentialRampToValueAtTime(950 * rand(0.92, 1.08), startTime + dur * 0.55);
    f1.Q.setValueAtTime(rand(3.8, 5.2), startTime);

    const f2 = ctx.createBiquadFilter();
    f2.type = "bandpass";
    f2.frequency.setValueAtTime(1900 * rand(0.92, 1.08), startTime);
    f2.frequency.exponentialRampToValueAtTime(2400 * rand(0.92, 1.08), startTime + dur * 0.55);
    f2.Q.setValueAtTime(rand(5.0, 7.0), startTime);

    const f1Gain = ctx.createGain();
    const f2Gain = ctx.createGain();
    f1Gain.gain.setValueAtTime(0.85, startTime);
    f2Gain.gain.setValueAtTime(0.5, startTime);

    // Silky warmth lowpass to prevent any shrillness
    const warmth = ctx.createBiquadFilter();
    warmth.type = "lowpass";
    warmth.frequency.setValueAtTime(3200, startTime);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(vol, startTime + dur * 0.16);
    env.gain.setValueAtTime(vol * 0.92, startTime + dur * 0.55);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    mix.connect(f1);
    mix.connect(f2);
    f1.connect(f1Gain);
    f2.connect(f2Gain);
    f1Gain.connect(warmth);
    f2Gain.connect(warmth);
    warmth.connect(env);
    connectWithPan(ctx, env, pan, dest);

    const stopAt = startTime + dur + 0.04;
    oscSaw.start(startTime);
    oscTri.start(startTime);
    lfo.start(startTime);
    oscSaw.stop(stopAt);
    oscTri.stop(stopAt);
    lfo.stop(stopAt);
  }

  function stopPreviousWrong(ctx) {
    if (!activeWrongGroup) return;
    const prev = activeWrongGroup;
    activeWrongGroup = null;
    const t = ctx.currentTime;
    try {
      prev.gain.gain.cancelScheduledValues(t);
      prev.gain.gain.setValueAtTime(Math.max(0.0001, prev.gain.gain.value), t);
      prev.gain.gain.linearRampToValueAtTime(0.0001, t + 0.02);
      for (const node of prev.nodes) {
        try {
          node.stop(t + 0.03);
        } catch (_) {}
      }
    } catch (_) {}
  }

  // Warm, friendly "ooooh / aww" formant voice for encouraging try-again
  function scheduleOohVoice(ctx, startTime, dur, pitchScale, vol, pan, dest, nodeList) {
    const oscSaw = ctx.createOscillator();
    const oscTri = ctx.createOscillator();
    const sawGain = ctx.createGain();
    const triGain = ctx.createGain();

    oscSaw.type = "sawtooth";
    oscTri.type = "triangle";

    const detune = rand(-10, 10);
    oscSaw.detune.setValueAtTime(detune, startTime);
    oscTri.detune.setValueAtTime(-detune * 0.5, startTime);

    // Friendly smile contour: 440 -> 370 -> 392 Hz (scaled per voice)
    const fStart = 440 * pitchScale;
    const fDip = 370 * pitchScale;
    const fSmile = 392 * pitchScale;

    oscSaw.frequency.setValueAtTime(fStart, startTime);
    oscSaw.frequency.exponentialRampToValueAtTime(fDip, startTime + dur * 0.58);
    oscSaw.frequency.exponentialRampToValueAtTime(fSmile, startTime + dur);

    oscTri.frequency.setValueAtTime(fStart, startTime);
    oscTri.frequency.exponentialRampToValueAtTime(fDip, startTime + dur * 0.58);
    oscTri.frequency.exponentialRampToValueAtTime(fSmile, startTime + dur);

    // Soft gentle vibrato
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = "sine";
    lfo.frequency.setValueAtTime(rand(4.5, 5.6), startTime);
    lfoGain.gain.setValueAtTime(fStart * 0.01, startTime);
    lfo.connect(lfoGain);
    lfoGain.connect(oscSaw.frequency);
    lfoGain.connect(oscTri.frequency);

    sawGain.gain.setValueAtTime(0.45, startTime);
    triGain.gain.setValueAtTime(0.55, startTime);

    const mix = ctx.createGain();
    oscSaw.connect(sawGain);
    oscTri.connect(triGain);
    sawGain.connect(mix);
    triGain.connect(mix);

    // Warm "ooh / aww" vowel formants (~550Hz & ~1150Hz)
    const f1 = ctx.createBiquadFilter();
    f1.type = "bandpass";
    f1.frequency.setValueAtTime(550 * rand(0.94, 1.06), startTime);
    f1.Q.setValueAtTime(3.6, startTime);

    const f2 = ctx.createBiquadFilter();
    f2.type = "bandpass";
    f2.frequency.setValueAtTime(1150 * rand(0.94, 1.06), startTime);
    f2.Q.setValueAtTime(4.8, startTime);

    const f1Gain = ctx.createGain();
    const f2Gain = ctx.createGain();
    f1Gain.gain.setValueAtTime(0.9, startTime);
    f2Gain.gain.setValueAtTime(0.42, startTime);

    const warmth = ctx.createBiquadFilter();
    warmth.type = "lowpass";
    warmth.frequency.setValueAtTime(2000, startTime);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(vol, startTime + 0.06);
    env.gain.setValueAtTime(vol * 0.88, startTime + dur * 0.6);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    mix.connect(f1);
    mix.connect(f2);
    f1.connect(f1Gain);
    f2.connect(f2Gain);
    f1Gain.connect(warmth);
    f2Gain.connect(warmth);
    warmth.connect(env);
    connectWithPan(ctx, env, pan, dest);

    const stopAt = startTime + dur + 0.04;
    oscSaw.start(startTime);
    oscTri.start(startTime);
    lfo.start(startTime);
    oscSaw.stop(stopAt);
    oscTri.stop(stopAt);
    lfo.stop(stopAt);

    nodeList.push(oscSaw, oscTri, lfo);
  }

  // Soft rubbery upward marimba/sine boop
  function scheduleBoop(ctx, freq, startTime, dur, vol, dest, nodeList) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq * 0.94, startTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.03, startTime + dur * 0.45);
    osc.frequency.exponentialRampToValueAtTime(freq, startTime + dur);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(vol, startTime + 0.009);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    osc.connect(gain);
    gain.connect(dest);

    osc.start(startTime);
    osc.stop(startTime + dur + 0.02);
    nodeList.push(osc);
  }

  const LittleOmarSFX = {
    unlock,

    isMuted() {
      return muted;
    },

    toggleMute() {
      muted = !muted;
      writeMutedPref(muted);
      ensureGraph();
      setMasterMute(muted);
      if (muted && audioCtx) {
        stopPreviousWrong(audioCtx);
      } else if (!muted) {
        unlock();
        lastTriggered.click = 0;
        this.click();
      }
      return muted;
    },

    // Crisp, bubbly wooden pop (560Hz -> 860Hz, 70ms)
    click() {
      if (!canTrigger("click")) return;
      const ctx = getActiveCtx();
      if (!ctx) return;

      const t0 = ctx.currentTime + 0.004;
      const dur = 0.07;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(560, t0);
      osc.frequency.exponentialRampToValueAtTime(860, t0 + dur);

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.24, t0 + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

      osc.connect(gain);
      gain.connect(compressor);

      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    },

    // Playful soft springy boing (420Hz -> 680Hz, 95ms)
    pickup() {
      if (!canTrigger("pickup")) return;
      const ctx = getActiveCtx();
      if (!ctx) return;

      const t0 = ctx.currentTime + 0.004;
      const dur = 0.095;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(420, t0);
      osc.frequency.exponentialRampToValueAtTime(520, t0 + dur * 0.35);
      osc.frequency.exponentialRampToValueAtTime(680, t0 + dur);

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.24, t0 + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

      osc.connect(gain);
      gain.connect(compressor);

      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    },

    // Joyful crowd-style cheering & applause + sparkle fanfare (~1.1s)
    success() {
      if (!canTrigger("success")) return;
      const ctx = getActiveCtx();
      if (!ctx) return;

      const t0 = ctx.currentTime + 0.005;

      // 1. Sparkle fanfare chime: C5 -> E5 -> G5 -> C6
      scheduleBellNote(ctx, 523.25, t0 + 0.00, 0.22, 0.24, -0.25);
      scheduleBellNote(ctx, 659.25, t0 + 0.08, 0.24, 0.24, -0.08);
      scheduleBellNote(ctx, 783.99, t0 + 0.16, 0.28, 0.26, 0.12);
      scheduleBellNote(ctx, 1046.5, t0 + 0.25, 0.42, 0.26, 0.28);

      // 2. Crowd applause: 18-24 staggered hand-clap bursts (~0.98s)
      const clapCount = Math.floor(rand(18, 25));
      scheduleApplause(ctx, t0 + 0.07, clapCount, 0.98, 0.18, false);

      // 3. Kids/crowd "Yay! / Woo!" vocal-formant cheer swell (5 layered voices)
      const cheerPitches = [310, 355, 395, 440, 495];
      const pans = [-0.62, -0.28, 0.02, 0.32, 0.64];
      cheerPitches.forEach((pitch, idx) => {
        const startOffset = 0.05 + idx * 0.032 + rand(0, 0.025);
        const voiceDur = rand(0.72, 0.88);
        scheduleCheerVoice(ctx, t0 + startOffset, voiceDur, pitch * rand(0.97, 1.03), 0.11, pans[idx]);
      });
    },

    // Bigger stadium/classroom celebration (~1.9s)
    levelUp() {
      if (!canTrigger("levelUp")) return;
      const ctx = getActiveCtx();
      if (!ctx) return;

      const t0 = ctx.currentTime + 0.005;

      // 1. Celebratory 5-note melody: C5 -> E5 -> G5 -> A5 -> C6
      scheduleBellNote(ctx, 523.25, t0 + 0.00, 0.22, 0.25, -0.35);
      scheduleBellNote(ctx, 659.25, t0 + 0.11, 0.22, 0.25, -0.18);
      scheduleBellNote(ctx, 783.99, t0 + 0.22, 0.24, 0.26, 0.0);
      scheduleBellNote(ctx, 880.0, t0 + 0.34, 0.26, 0.26, 0.18);
      scheduleBellNote(ctx, 1046.5, t0 + 0.47, 0.56, 0.30, 0.32);

      // Twinkling celebratory chimes on the climax
      scheduleBellNote(ctx, 1318.51, t0 + 0.72, 0.32, 0.16, -0.45);
      scheduleBellNote(ctx, 1567.98, t0 + 0.86, 0.36, 0.16, 0.45);
      scheduleBellNote(ctx, 2093.0, t0 + 1.02, 0.52, 0.14, 0.0);

      // 2. Big crowd applause: 38-48 staggered claps with crescendo & fade-out (~1.8s)
      const clapCount = Math.floor(rand(38, 49));
      scheduleApplause(ctx, t0 + 0.08, clapCount, 1.78, 0.19, true);

      // 3. 6-voice joyful crowd cheer swell ("Yaaay! Woo-hoo!")
      const cheerPitches = [295, 340, 385, 430, 475, 525];
      const pans = [-0.72, -0.44, -0.14, 0.16, 0.46, 0.74];
      cheerPitches.forEach((pitch, idx) => {
        const startOffset = 0.08 + idx * 0.045 + rand(0, 0.03);
        const voiceDur = rand(1.15, 1.45);
        scheduleCheerVoice(ctx, t0 + startOffset, voiceDur, pitch * rand(0.97, 1.03), 0.115, pans[idx]);
      });

      // Second enthusiastic "woo-hoo!" lift for extra celebration
      const liftPitches = [370, 440, 510];
      liftPitches.forEach((pitch, idx) => {
        const startOffset = 0.68 + idx * 0.055 + rand(0, 0.025);
        const voiceDur = rand(0.82, 0.98);
        scheduleCheerVoice(ctx, t0 + startOffset, voiceDur, pitch, 0.09, (idx - 1) * 0.5);
      });
    },

    // Warm, playful crowd-style encouraging try-again (~0.65s)
    wrong() {
      if (!canTrigger("wrong")) return;
      const ctx = getActiveCtx();
      if (!ctx) return;

      stopPreviousWrong(ctx);

      const t0 = ctx.currentTime + 0.005;
      const groupGain = ctx.createGain();
      groupGain.gain.setValueAtTime(1.0, t0);
      groupGain.connect(compressor);

      const nodes = [];
      activeWrongGroup = { gain: groupGain, nodes };

      // 1. Warm crowd "Aww / Ooh" swell (4 gentle formant voices gliding 440->370->392Hz)
      const voiceScales = [0.88, 0.98, 1.06, 1.14];
      const pans = [-0.52, -0.18, 0.18, 0.52];
      voiceScales.forEach((scale, idx) => {
        const startOffset = idx * 0.022 + rand(0, 0.015);
        const voiceDur = rand(0.38, 0.44);
        scheduleOohVoice(ctx, t0 + startOffset, voiceDur, scale, 0.095, pans[idx], groupGain, nodes);
      });

      // 2. Playful bouncy upward plucks (392Hz -> 440Hz) ending on a curious, encouraging note
      scheduleBoop(ctx, 392.0, t0 + 0.39, 0.12, 0.18, groupGain, nodes);
      scheduleBoop(ctx, 440.0, t0 + 0.50, 0.15, 0.21, groupGain, nodes);
    },

    say: () => {},
    playClip: () => {}
  };

  window.LittleOmarSFX = LittleOmarSFX;
})();

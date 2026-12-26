/* Dedicated clip engine: index once, Web Audio playback, TTS only as last resort. */
(function (g) {
  const CLIP_EXT = "mp3";
  const BASE = "audio/";
  let voice = null;
  let voicesReady = false;
  let unlocked = false;
  let ctx = null;
  let currentSource = null;
  let currentHtml = null;
  let playGen = 0;
  let lastSpeakAt = 0;
  let speakWatch = 0;
  let onSoundHint = null;
  const buffers = {};
  const loading = {};

  function muted() { return g.KKStore && g.KKStore.state().mute; }

  function ensureCtx() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) ctx = new AC();
    if (ctx.state === "suspended") ctx.resume().catch(function () {});
    return ctx;
  }

  function pickVoice() {
    if (!window.speechSynthesis) return null;
    const list = speechSynthesis.getVoices() || [];
    voice = list.find(v => /^ms(-|$)/i.test(v.lang))
      || list.find(v => /ms-MY/i.test(v.lang))
      || list.find(v => /^id(-|$)/i.test(v.lang))
      || list.find(v => /id-ID/i.test(v.lang))
      || null;
    voicesReady = list.length > 0;
    return voice;
  }

  if (window.speechSynthesis) {
    pickVoice();
    speechSynthesis.addEventListener("voiceschanged", pickVoice);
  }

  function normId(id) {
    return String(id || "").toLowerCase().trim();
  }

  function idForms(id) {
    const raw = normId(id);
    const hyphen = raw.replace(/\s+/g, "-");
    const spaced = raw.replace(/-/g, " ");
    const out = [];
    [raw, hyphen, spaced].forEach(f => {
      if (f && out.indexOf(f) < 0) out.push(f);
    });
    return out;
  }

  function relCandidates(kind, id) {
    const out = [];
    idForms(id).forEach(form => {
      const encoded = kind + "/" + encodeURIComponent(form) + "." + CLIP_EXT;
      const plain = kind + "/" + form + "." + CLIP_EXT;
      if (out.indexOf(encoded) < 0) out.push(encoded);
      if (out.indexOf(plain) < 0) out.push(plain);
    });
    return out;
  }

  function clipUrl(kind, id) {
    const hit = resolveRel(kind, id);
    return BASE + (hit || (kind + "/" + encodeURIComponent(normId(id)) + "." + CLIP_EXT));
  }

  let clipSet = null;
  let readyResolve;
  const ready = new Promise(resolve => { readyResolve = resolve; });

  function loadClipIndex() {
    if (clipSet) return Promise.resolve(clipSet);
    return fetch(BASE + "index.json").then(r => r.ok ? r.json() : []).then(list => {
      const arr = Array.isArray(list) ? list : [];
      clipSet = {};
      arr.forEach(rel => {
        const key = String(rel);
        clipSet[key] = true;
        try { clipSet[decodeURIComponent(key)] = true; } catch (e) {}
      });
      readyResolve(clipSet);
      return clipSet;
    }).catch(() => {
      clipSet = {};
      readyResolve(clipSet);
      return clipSet;
    });
  }

  function resolveRel(kind, id) {
    if (!clipSet) return null;
    const cands = relCandidates(kind, id);
    for (let i = 0; i < cands.length; i++) {
      if (clipSet[cands[i]]) return cands[i];
    }
    return null;
  }

  function stopPlayback() {
    playGen += 1;
    if (currentSource) {
      try { currentSource.stop(); } catch (e) {}
      try { currentSource.disconnect(); } catch (e) {}
      currentSource = null;
    }
    if (currentHtml) {
      try { currentHtml.pause(); } catch (e) {}
      currentHtml.src = "";
      currentHtml = null;
    }
    if (window.speechSynthesis) speechSynthesis.cancel();
  }

  function loadBuffer(rel) {
    if (buffers[rel]) return Promise.resolve(buffers[rel]);
    if (loading[rel]) return loading[rel];
    const c = ensureCtx();
    if (!c) return Promise.reject(new Error("noctx"));
    loading[rel] = fetch(BASE + rel).then(r => {
      if (!r.ok) throw new Error("missing");
      return r.arrayBuffer();
    }).then(buf => c.decodeAudioData(buf.slice(0))).then(decoded => {
      buffers[rel] = decoded;
      delete loading[rel];
      return decoded;
    }).catch(err => {
      delete loading[rel];
      throw err;
    });
    return loading[rel];
  }

  function playBuffer(decoded, gen) {
    return new Promise((resolve, reject) => {
      const c = ensureCtx();
      if (!c) { reject(new Error("noctx")); return; }
      const src = c.createBufferSource();
      src.buffer = decoded;
      src.connect(c.destination);
      currentSource = src;
      src.onended = () => {
        if (currentSource === src) currentSource = null;
        resolve(true);
      };
      try { src.start(0); lastSpeakAt = Date.now(); }
      catch (e) { reject(e); }
      if (gen !== playGen) {
        try { src.stop(); } catch (e2) {}
      }
    });
  }

  function playHtml(rel, gen) {
    return new Promise((resolve, reject) => {
      const a = new Audio(BASE + rel);
      a.preload = "auto";
      currentHtml = a;
      a.onended = () => { if (currentHtml === a) currentHtml = null; resolve(true); };
      a.onerror = () => reject(new Error("clip"));
      const p = a.play();
      if (p && p.catch) p.catch(reject);
      lastSpeakAt = Date.now();
      if (gen !== playGen) {
        try { a.pause(); } catch (e) {}
      }
    });
  }

  async function playClip(rel) {
    const gen = playGen;
    try {
      const decoded = await loadBuffer(rel);
      if (gen !== playGen) return false;
      await playBuffer(decoded, gen);
      return true;
    } catch (e) {
      if (gen !== playGen) return false;
      await playHtml(rel, gen);
      return true;
    }
  }

  function speakTTS(text, opts) {
    opts = opts || {};
    return new Promise(resolve => {
      if (!window.speechSynthesis) { resolve(false); return; }
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const v = voice || pickVoice();
      if (v) u.voice = v;
      u.lang = (v && v.lang) || "ms-MY";
      u.rate = opts.rate || 0.86;
      u.pitch = opts.pitch || 1.05;
      let finished = false;
      const end = () => { if (!finished) { finished = true; resolve(true); } };
      u.onend = end;
      u.onerror = end;
      speechSynthesis.speak(u);
      lastSpeakAt = Date.now();
      setTimeout(end, Math.max(900, text.length * 180));
    });
  }

  async function speak(text, opts) {
    opts = opts || {};
    if (muted() && !opts.force) return false;
    await ready;
    stopPlayback();
    const kind = opts.kind || (String(text).indexOf(" ") >= 0 ? "ayat" : (String(text).length <= 3 ? "suku" : "kata"));
    const id = opts.id || text;
    const rel = resolveRel(kind, id);
    if (rel) {
      try {
        await playClip(rel);
        return true;
      } catch (e) {}
    }
    if (window.speechSynthesis) {
      await speakTTS(text, opts);
      return true;
    }
    return false;
  }

  function tone(freq, dur, type, gain, when) {
    const c = ensureCtx();
    if (!c || muted()) return;
    const t0 = c.currentTime + (when || 0);
    const o = c.createOscillator();
    const gainN = c.createGain();
    o.type = type || "sine";
    o.frequency.value = freq;
    gainN.gain.setValueAtTime(0.0001, t0);
    gainN.gain.exponentialRampToValueAtTime(gain || 0.08, t0 + 0.02);
    gainN.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(gainN); gainN.connect(c.destination);
    o.start(t0); o.stop(t0 + dur + 0.02);
  }

  function chime() {
    tone(523.25, 0.16, "sine", 0.07, 0);
    tone(659.25, 0.18, "sine", 0.06, 0.09);
    tone(783.99, 0.22, "sine", 0.05, 0.18);
  }

  function cubaLagi() {
    tone(196, 0.22, "sine", 0.06, 0);
    tone(174.6, 0.28, "sine", 0.05, 0.12);
  }

  function tapTick() {
    tone(660, 0.06, "triangle", 0.04, 0);
  }

  function unlockSilent() {
    const c = ensureCtx();
    if (!c) return;
    try {
      const buf = c.createBuffer(1, 1, 22050);
      const src = c.createBufferSource();
      src.buffer = buf;
      src.connect(c.destination);
      src.start(0);
    } catch (e) {}
  }

  async function unlock() {
    ensureCtx();
    unlockSilent();
    if (window.speechSynthesis) {
      pickVoice();
      const u = new SpeechSynthesisUtterance(" ");
      u.volume = 0;
      u.lang = "ms-MY";
      speechSynthesis.speak(u);
    }
    if (unlocked) return;
    unlocked = true;
    try {
      await speak("kembara kata", { kind: "ui", id: "mula", force: true });
    } catch (e) {}
    watchSilence();
  }

  function watchSilence() {
    clearTimeout(speakWatch);
    speakWatch = setTimeout(() => {
      const noClipEngine = !window.AudioContext && !window.webkitAudioContext;
      const noEngine = !window.speechSynthesis;
      if (onSoundHint && noClipEngine && noEngine) onSoundHint();
    }, 1400);
  }

  function highlightWords(el, text, msPer) {
    const words = String(text).trim().split(/\s+/);
    el.innerHTML = words.map(w => '<button type="button" class="wrd">' + w.replace(/[.?]/g, "") + "</button>").join(" ");
    const btns = el.querySelectorAll(".wrd");
    btns.forEach(b => b.addEventListener("click", () => speak(b.textContent, { kind: "kata", id: b.textContent })));
    let i = 0;
    const step = msPer || 420;
    const timer = setInterval(() => {
      btns.forEach(b => b.classList.remove("on"));
      if (i < btns.length) btns[i++].classList.add("on");
      else clearInterval(timer);
    }, step);
    return timer;
  }

  loadClipIndex();

  g.KKAudio = {
    speak, unlock, chime, cubaLagi, tapTick, highlightWords,
    setHint(fn) { onSoundHint = fn; },
    isUnlocked: () => unlocked,
    ready: () => ready,
    resolveRel, clipUrl, CLIP_EXT, stopPlayback
  };
})(window);

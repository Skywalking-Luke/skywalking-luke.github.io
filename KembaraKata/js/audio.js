/* Clips first, then ms-MY / id-ID TTS. Unlock on first tap. */
(function (g) {
  const CLIP_EXT = "mp3";
  const BASE = "audio/";
  const clipKnown = {};
  let voice = null;
  let voicesReady = false;
  let unlocked = false;
  let ctx = null;
  let lastSpeakAt = 0;
  let speakWatch = 0;
  let onSoundHint = null;

  function muted() { return g.KKStore && g.KKStore.state().mute; }

  function ensureCtx() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) ctx = new AC();
    if (ctx.state === "suspended") ctx.resume().catch(function () {});
    return ctx;
  }

  function pickVoice() {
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

  function clipUrl(kind, id) {
    return BASE + kind + "/" + encodeURIComponent(String(id).toLowerCase()) + "." + CLIP_EXT;
  }

  let clipIndex = null;
  function loadClipIndex() {
    if (clipIndex) return Promise.resolve(clipIndex);
    return fetch(BASE + "index.json").then(r => r.ok ? r.json() : []).then(list => {
      clipIndex = Array.isArray(list) ? list : [];
      return clipIndex;
    }).catch(() => { clipIndex = []; return clipIndex; });
  }

  function probeClip(url) {
    if (clipKnown[url] === false) return Promise.resolve(false);
    if (clipKnown[url] === true) return Promise.resolve(true);
    const rel = url.replace(BASE, "");
    return loadClipIndex().then(list => {
      const ok = list.indexOf(rel) >= 0;
      clipKnown[url] = ok;
      return ok;
    });
  }

  function playClip(url) {
    return new Promise((resolve, reject) => {
      const a = new Audio(url);
      a.preload = "auto";
      const done = () => resolve(true);
      a.onended = done;
      a.onerror = () => reject(new Error("clip"));
      const p = a.play();
      if (p && p.catch) p.catch(reject);
      lastSpeakAt = Date.now();
    });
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
    const kind = opts.kind || (String(text).indexOf(" ") >= 0 ? "ayat" : (String(text).length <= 3 ? "suku" : "kata"));
    const id = opts.id || text;
    const url = clipUrl(kind, id);
    try {
      if (await probeClip(url)) {
        await playClip(url);
        return true;
      }
    } catch (e) {}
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

  async function unlock() {
    if (unlocked) return;
    unlocked = true;
    ensureCtx();
    if (window.speechSynthesis) {
      speechSynthesis.cancel();
      pickVoice();
      const u = new SpeechSynthesisUtterance(" ");
      u.volume = 0;
      u.lang = "ms-MY";
      speechSynthesis.speak(u);
    }
    try {
      await speak("kembara kata", { kind: "ui", id: "mula", force: true });
    } catch (e) {}
    watchSilence();
  }

  function watchSilence() {
    clearTimeout(speakWatch);
    speakWatch = setTimeout(() => {
      const noEngine = !window.speechSynthesis;
      const noVoice = window.speechSynthesis && voicesReady && !voice;
      if (onSoundHint && (noEngine || noVoice)) onSoundHint();
    }, 1400);
  }

  function highlightWords(el, text, msPer) {
    const words = String(text).trim().split(/\s+/);
    el.innerHTML = words.map(w => '<button type="button" class="wrd">' + w.replace(/[.]/g, "") + "</button>").join(" ");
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

  g.KKAudio = {
    speak, unlock, chime, cubaLagi, tapTick, highlightWords,
    setHint(fn) { onSoundHint = fn; },
    isUnlocked: () => unlocked,
    clipUrl, CLIP_EXT
  };
})(window);

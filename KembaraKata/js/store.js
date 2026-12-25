/* Local-only player state. Stars are never removed. */
(function (g) {
  const KEY = "kembara-kata-v1";

  function todayMY() {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kuala_Lumpur",
      year: "numeric", month: "2-digit", day: "2-digit"
    }).format(new Date());
  }

  function blank() {
    return {
      nama: "",
      mute: false,
      starsAll: 0,
      starsByDay: {},
      nod: {},
      kawan: {},
      cerita: {},
      leitner: { lazim: {}, hati: {}, tema: {} },
      ingatSaiz: 6,
      hariMain: [],
      lastPlay: "",
      homeNudge: false,
      sesiMula: 0,
      panggilan: { ibu: "ibu", ayah: "ayah", atuk: "atuk", nenek: "nenek" },
      setPick: { bunyikan: "", eja: "", ingat: "" }
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      const data = Object.assign(blank(), JSON.parse(raw));
      data.leitner = Object.assign({ lazim: {}, hati: {}, tema: {} }, data.leitner || {});
      data.panggilan = Object.assign({ ibu: "ibu", ayah: "ayah", atuk: "atuk", nenek: "nenek" }, data.panggilan || {});
      data.setPick = Object.assign({ bunyikan: "", eja: "", ingat: "" }, data.setPick || {});
      return data;
    } catch (e) {
      return blank();
    }
  }

  let state = load();

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  function starsToday() {
    return state.starsByDay[todayMY()] || 0;
  }

  function addStars(n) {
    n = Math.max(0, n | 0);
    if (!n) return;
    const d = todayMY();
    state.starsAll += n;
    state.starsByDay[d] = (state.starsByDay[d] || 0) + n;
    if (state.hariMain.indexOf(d) < 0) state.hariMain.push(d);
    state.lastPlay = d;
    save();
  }

  function setNodStars(id, stars) {
    const prev = state.nod[id] || 0;
    if (stars > prev) state.nod[id] = stars;
    save();
    return state.nod[id] || 0;
  }

  function nodStars(id) { return state.nod[id] || 0; }

  function unlockedIndex() {
    const nod = g.KK.NOD;
    let i = 0;
    for (; i < nod.length; i++) {
      if ((state.nod[nod[i].id] || 0) < 1) break;
    }
    return Math.min(i, nod.length - 1);
  }

  function isOpen(idx) {
    if (idx <= 0) return true;
    const prev = g.KK.NOD[idx - 1];
    return (state.nod[prev.id] || 0) >= 1;
  }

  function maxStage() {
    let st = 2;
    g.KK.NOD.forEach(n => {
      if ((state.nod[n.id] || 0) >= 1) st = Math.max(st, n.stage);
    });
    return st;
  }

  function leitnerGet(kind, word) {
    const box = state.leitner[kind][word];
    return box || { box: 1, seen: 0, miss: 0 };
  }

  function leitnerMark(kind, word, ok) {
    const cur = leitnerGet(kind, word);
    cur.seen += 1;
    if (ok) cur.box = Math.min(5, cur.box + 1);
    else { cur.box = 1; cur.miss += 1; }
    state.leitner[kind][word] = cur;
    save();
  }

  function leitnerNext(kind, list) {
    const scored = list.map(w => {
      const c = leitnerGet(kind, w);
      return { w, box: c.box, seen: c.seen };
    });
    scored.sort((a, b) => a.box - b.box || a.seen - b.seen);
    const pool = scored.filter(x => x.box === scored[0].box);
    return pool[Math.floor(Math.random() * pool.length)].w;
  }

  function resetAll() {
    const mute = state.mute;
    state = blank();
    state.mute = mute;
    save();
  }

  g.KKStore = {
    todayMY, state: () => state, save, starsToday, addStars,
    setNodStars, nodStars, unlockedIndex, isOpen, maxStage,
    leitnerGet, leitnerMark, leitnerNext, resetAll,
    setNama(n) { state.nama = String(n || "").slice(0, 16); save(); },
    setMute(v) { state.mute = !!v; save(); },
    setPanggilan(role, word) {
      if (!state.panggilan) state.panggilan = { ibu: "ibu", ayah: "ayah", atuk: "atuk", nenek: "nenek" };
      state.panggilan[role] = word;
      save();
    }
  };
})(window);

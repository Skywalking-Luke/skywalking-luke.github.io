/* Kembara Kata — Malay early reading, ages 4–7. */
(function () {
  const K = window.KK;
  const S = window.KKStore;
  const A = window.KKAudio;
  const Art = window.KKArt;
  const app = document.getElementById("app");
  let route = "mula";
  let lesson = null;
  let pointerLock = null;

  function el(html) {
    const d = document.createElement("div");
    d.innerHTML = html.trim();
    return d.firstElementChild;
  }
  function $(sel, root) { return (root || app).querySelector(sel); }
  function $all(sel, root) { return Array.from((root || app).querySelectorAll(sel)); }

  function starsBar() {
    const st = S.state();
    return '<div class="stars" id="starbox"><span>⭐</span><b>' + S.starsToday() +
      '</b><small>' + K.UI.bintangHari + '</small><span>🌟</span><b>' + st.starsAll +
      "</b><small>" + K.UI.bintangSemua + "</small></div>";
  }

  function topbar(title, back, opts) {
    opts = opts || {};
    return '<header class="topbar">' +
      (back ? '<button class="iconbtn" data-go="' + back + '" aria-label="balik">←</button>' : "") +
      '<h1 class="brand">' + title + "</h1>" + (opts.hideStars ? "" : starsBar()) +
      '<button class="iconbtn" id="mute" aria-label="bunyi">' + (S.state().mute ? "🔇" : "🔊") + "</button>" +
      '<button class="iconbtn hold" id="parent" aria-label="ibu bapa">👪</button></header>';
  }

  function bindChrome() {
    $all("[data-go]").forEach(b => b.onclick = () => go(b.dataset.go));
    const mute = $("#mute");
    if (mute) mute.onclick = () => { S.setMute(!S.state().mute); mute.textContent = S.state().mute ? "🔇" : "🔊"; };
    const parent = $("#parent");
    if (parent) bindHold(parent, openParent);
  }

  function bindHold(btn, fn) {
    let t = 0;
    const start = e => {
      e.preventDefault();
      btn.classList.add("holding");
      t = setTimeout(() => { btn.classList.remove("holding"); fn(); }, 3000);
    };
    const stop = () => { btn.classList.remove("holding"); clearTimeout(t); };
    btn.addEventListener("pointerdown", start);
    btn.addEventListener("pointerup", stop);
    btn.addEventListener("pointerleave", stop);
    btn.addEventListener("pointercancel", stop);
  }

  function go(r, extra) {
    route = r;
    location.hash = r === "hub" ? "" : r;
    render(extra);
  }

  function render(extra) {
    extra = extra || {};
    if (route === "mula") return screenMula();
    if (route === "hub") return screenHub();
    if (route === "bunyikan") return screenSetPick("bunyikan");
    if (route.indexOf("bunyikan-") === 0) return screenBunyikan(route.slice(9));
    if (route === "eja") return screenSetPick("eja");
    if (route.indexOf("eja-") === 0) return screenEja(route.slice(4));
    if (route === "sayanak") return screenSayaNak();
    if (route === "tema") return screenLeitner("tema", K.allTemaWords(S.state().panggilan), "ulang tema");
    if (route === "cerita") return screenCeritaList();
    if (route.indexOf("cerita-") === 0) return screenCerita(route.slice(7), extra.page || 0);
    if (route === "lazim") return screenLeitner("lazim", K.LAZIM, K.UI.lazim);
    if (route === "hati") return screenLeitner("hati", K.HATI, K.UI.hati);
    if (route === "peta") return screenPeta();
    if (route.indexOf("nod-") === 0) return startNod(route.slice(4));
    if (route === "main") return screenMain();
    if (route === "wordle") return screenWordle(false);
    if (route === "harian") return screenWordle(true);
    if (route === "cari") return screenCari();
    if (route === "ingat") return screenSetPick("ingat");
    if (route.indexOf("ingat-") === 0) return screenIngat(route.slice(6));
    screenHub();
  }

  function screenMula() {
    const nama = S.state().nama;
    app.innerHTML = '<section class="screen hero-start">' +
      Art.scene("kampung") +
      "<h1>kembara kata</h1>" +
      "<p>jom baca suku kata</p>" +
      (nama ? "<p>hai, " + escapeHtml(nama) + "</p>" : '<input class="namein" id="nama" maxlength="16" placeholder="nama kamu" autocomplete="off">') +
      '<button class="bigbtn" id="mula">' + K.UI.mula + "</button>" +
      '<p class="small">sentuh mula untuk hidupkan bunyi</p></section>';
    $("#mula").onclick = async () => {
      const inp = $("#nama");
      if (inp && inp.value.trim()) S.setNama(inp.value.trim());
      await A.unlock();
      maybePersist();
      go("hub");
    };
  }

  function screenHub() {
    app.innerHTML = topbar("kembara kata") + '<section class="screen"><div class="grid">' +
      modeBtn("sayanak", "💬", "saya nak", "sebut keperluan") +
      modeBtn("bunyikan", "🔊", K.UI.bunyikan, "dengar suku kata") +
      modeBtn("eja", "🔤", K.UI.eja, "susun kad") +
      modeBtn("cerita", "📖", K.UI.cerita, "enam muka surat") +
      modeBtn("lazim", "💛", K.UI.lazim, "perkataan selalu jumpa") +
      modeBtn("hati", "💗", K.UI.hati, "perkataan istimewa") +
      modeBtn("tema", "🧺", "ulang tema", "badan, makan, rumah") +
      modeBtn("peta", "🗺️", K.UI.peta, "kampung hingga bandar") +
      modeBtn("main", "🎲", K.UI.main, "teka, cari, ingat") +
      "</div>" +
      (S.state().nama ? '<p class="small">hai, ' + escapeHtml(S.state().nama) + "</p>" : "") +
      homeNudge() + "</section>";
    bindChrome();
    $all("[data-mode]").forEach(b => b.onclick = () => go(b.dataset.mode));
    afterHubBind();
  }

  function modeBtn(id, emo, title, sub) {
    return '<button class="mode" data-mode="' + id + '"><span class="emo">' + emo + "</span>" + title + "<small>" + sub + "</small></button>";
  }

  function homeNudge() {
    const standalone = window.navigator.standalone || window.matchMedia("(display-mode: standalone)").matches;
    if (standalone || S.state().homeNudge) return "";
    return '<p class="small" id="nudge">ibu bapa: tambah ke skrin utama supaya senang dibuka. <button class="iconbtn" id="nudgeok" style="min-width:auto;padding:0 12px">ok</button></p>';
  }

  function afterHubBind() {
    const ok = $("#nudgeok");
    if (ok) ok.onclick = () => { S.state().homeNudge = true; S.save(); $("#nudge").remove(); };
  }

  function unlockedWords() {
    const st = Math.max(2, S.maxStage());
    const pics = K.kataBergambar(st);
    return pics.length ? pics : ["bola", "buku", "batu", "mata", "kaki", "susu"];
  }

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function kataInfo(w) { return K.KATA[w] || { s: w.split(/\s+/).length > 1 ? w.split(/\s+/) : w.split(""), e: "⭐", pic: w, slug: K.slug ? K.slug(w) : w }; }

  function panggilan() { return S.state().panggilan || { ibu: "ibu", ayah: "ayah", atuk: "atuk", nenek: "nenek" }; }

  function wordsForSet(setId) {
    if (!setId || setId === "peta") return unlockedWords();
    const list = K.setWords(setId, panggilan());
    return list.length ? list : unlockedWords();
  }

  function screenSetPick(mode) {
    const title = mode === "bunyikan" ? K.UI.bunyikan : mode === "eja" ? K.UI.eja : K.UI.ingat;
    const back = mode === "ingat" ? "main" : "hub";
    app.innerHTML = topbar(title, back) + '<section class="screen"><p class="prompt">pilih set perkataan</p><div class="grid">' +
      '<button class="mode" data-set="peta"><span class="emo">🗺️</span>peta<small>kata yang sudah dibuka</small></button>' +
      K.SETS.map(s => '<button class="mode" data-set="' + s.id + '"><span class="emo">' + s.emoji + "</span>" + s.nama + "<small>mudah ke susah</small></button>").join("") +
      "</div></section>";
    bindChrome();
    $all("[data-set]").forEach(b => b.onclick = () => go(mode + "-" + b.dataset.set));
  }

  function artFor(word) {
    const info = kataInfo(word);
    return Art.slot(word, info.e, word, { set: info.set, slug: (K.artSlug ? K.artSlug(word) : info.slug), hideWord: false });
  }

  function screenBunyikan(setId) {
    const words = wordsForSet(setId);
    let idx = 0;
    let word = words[idx % words.length];
    let heard = {};
    function draw() {
      const info = kataInfo(word);
      app.innerHTML = topbar(K.UI.bunyikan, "bunyikan") + '<section class="screen">' +
        '<p class="prompt">sentuh suku kata, kemudian dengar perkataan</p>' +
        '<div id="pic"></div>' +
        '<div class="wordshow" id="wordbtn" role="button" tabindex="0">' + word + "</div>" +
        '<div class="row" id="suku"></div>' +
        '<div class="row" style="margin-top:16px">' +
        '<button class="bigbtn" id="cantum">cantum</button>' +
        '<button class="tile" id="lain">kata lain</button></div>' +
        '<p class="feedback" id="fb"></p></section>';
      bindChrome();
      $("#pic").appendChild(artFor(word));
      const speakWord = () => A.speak(info.say || word, { kind: word.indexOf(" ") >= 0 ? "ayat" : "kata", id: info.slug || word });
      $("#wordbtn").onclick = speakWord;
      $("#pic").onclick = speakWord;
      info.s.forEach(sy => {
        const b = document.createElement("button");
        b.className = "tile suku";
        b.textContent = sy;
        b.onclick = () => { heard[sy] = true; b.classList.add("on"); A.tapTick(); A.speak(sy, { kind: "suku", id: sy }); };
        $("#suku").appendChild(b);
      });
      $("#cantum").onclick = async () => {
        for (const sy of info.s) {
          await A.speak(sy, { kind: "suku", id: sy });
        }
        await speakWord();
        A.chime();
        $("#fb").textContent = K.UI.bagus;
        S.addStars(1);
        if (setId && setId !== "peta") S.leitnerMark("tema", word, true);
        flyStar();
      };
      $("#lain").onclick = () => { idx = (idx + 1) % words.length; word = words[idx]; heard = {}; draw(); A.speak(kataInfo(word).say || word, { kind: "kata", id: kataInfo(word).slug || word }); };
      speakWord();
    }
    draw();
  }

  function screenEja(setId) {
    const words = wordsForSet(setId).filter(w => kataInfo(w).s.length >= 1);
    let idx = 0;
    let word = words[idx % words.length];
    let miss = 0;
    let built = [];
    function draw() {
      const info = kataInfo(word);
      const tiles = shuffle(info.s.concat(extraSuku(info.s)));
      built = [];
      app.innerHTML = topbar(K.UI.eja, "eja") + '<section class="screen">' +
        '<p class="prompt">dengar, kemudian susun suku kata</p>' +
        '<div id="pic"></div>' +
        '<div class="drop" id="drop"></div>' +
        '<div class="row" id="tiles" style="margin-top:14px"></div>' +
        '<div class="row" style="margin-top:14px"><button class="tile" id="dengar">dengar</button>' +
        '<button class="tile" id="ulang">mula semula</button></div>' +
        '<p class="feedback" id="fb"></p></section>';
      bindChrome();
      $("#pic").appendChild(artFor(word));
      $("#pic").onclick = () => A.speak(info.say || word, { kind: "kata", id: info.slug || word });
      $("#dengar").onclick = () => A.speak(info.say || word, { kind: "kata", id: info.slug || word });
      $("#ulang").onclick = () => draw();
      tiles.forEach((sy, i) => {
        const b = document.createElement("button");
        b.className = "tile suku";
        b.textContent = sy;
        b.dataset.sy = sy;
        b.onclick = () => place(b, sy, info);
        $("#tiles").appendChild(b);
      });
      A.speak(info.say || word, { kind: "kata", id: info.slug || word });
    }
    function place(btn, sy, info) {
      if (btn.classList.contains("used")) return;
      built.push(sy);
      btn.classList.add("used");
      const chip = document.createElement("button");
      chip.className = "tile suku";
      chip.textContent = sy;
      $("#drop").appendChild(chip);
      A.speak(sy, { kind: "suku", id: sy });
      if (built.length === info.s.length) check(info);
    }
    function check(info) {
      const ok = built.join("") === info.s.join("");
      if (ok) {
        A.chime();
        $("#drop").classList.add("bounce");
        $("#fb").textContent = K.UI.bagus;
        A.speak(kataInfo(word).say || word, { kind: "kata", id: kataInfo(word).slug || word });
        S.addStars(miss === 0 ? 3 : miss === 1 ? 2 : 1);
        if (setId && setId !== "peta") S.leitnerMark("tema", word, miss === 0);
        flyStar();
        setTimeout(() => { idx = (idx + 1) % words.length; word = words[idx]; miss = 0; draw(); }, 1100);
      } else {
        miss++;
        A.cubaLagi();
        $("#drop").classList.add("wobble");
        $("#fb").textContent = K.UI.cuba;
        A.speak(kataInfo(word).say || word, { kind: "kata", id: kataInfo(word).slug || word });
        if (setId && setId !== "peta") S.leitnerMark("tema", word, false);
        setTimeout(() => {
          const drop = $("#drop");
          if (!drop) return;
          drop.classList.remove("wobble");
          if (miss >= 3) {
            $("#fb").textContent = info.s.join(" · ");
            S.addStars(1);
            setTimeout(() => { if ($("#drop")) { idx = (idx + 1) % words.length; word = words[idx]; miss = 0; draw(); } }, 1200);
          } else {
            if (miss >= 2 && $("#fb")) $("#fb").textContent = "cuba: " + info.s[0];
            draw();
          }
        }, 500);
      }
    }
    draw();
  }

  function extraSuku(need) {
    const pool = ["ma", "sa", "ba", "ta", "ka", "la", "pa", "na", "da", "su", "bu"];
    return shuffle(pool.filter(x => need.indexOf(x) < 0)).slice(0, Math.min(2, need.length));
  }

  function screenCeritaList() {
    const max = S.maxStage();
    app.innerHTML = topbar(K.UI.cerita, "hub") + '<section class="screen"><div class="grid">' +
      Object.keys(K.CERITA).map(id => {
        const c = K.CERITA[id];
        const open = max >= c.bukaStage || S.nodStars("n1") >= 0;
        const unlocked = id === "kampung" || max >= c.bukaStage;
        return '<button class="mode" data-c="' + id + '"' + (unlocked ? "" : " disabled") + ">" +
          '<span class="emo">📖</span>' + c.tajuk + "<small>" + (unlocked ? "buka" : "kunci") + "</small></button>";
      }).join("") + "</div></section>";
    bindChrome();
    $all("[data-c]").forEach(b => { if (!b.disabled) b.onclick = () => go("cerita-" + b.dataset.c); });
  }

  function screenCerita(id, page) {
    const c = K.CERITA[id];
    if (!c) return go("cerita");
    page = Math.max(0, Math.min(page, c.muka.length - 1));
    const m = c.muka[page];
    app.innerHTML = topbar(c.tajuk, "cerita") + '<section class="screen">' +
      '<div class="story-scene">' + Art.scene(id) + "</div>" +
      '<p class="prompt" id="ayat"></p>' +
      '<div id="pic"></div>' +
      '<p class="small">muka ' + (page + 1) + " / 6 · sentuh perkataan untuk dengar</p>" +
      '<div class="row"><button class="tile" id="prev">←</button>' +
      '<button class="bigbtn" id="dengar">dengar</button>' +
      '<button class="tile" id="next">→</button></div></section>';
    bindChrome();
    const info = kataInfo(m.pic);
    $("#pic").appendChild(Art.slot(m.pic, info.e, m.baru));
    const ayat = $("#ayat");
    const words = m.ayat.replace(/\./g, "").split(/\s+/);
    ayat.innerHTML = words.map(w => '<button type="button" class="wrd">' + w + "</button>").join(" ");
    $all(".wrd", ayat).forEach(b => b.onclick = () => A.speak(b.textContent, { kind: "kata", id: b.textContent }));
    const speakAyat = () => {
      A.speak(m.ayat, { kind: "ayat", id: id + "-" + (page + 1) });
      A.highlightWords(ayat, m.ayat, 480);
      $all(".wrd", ayat).forEach(b => b.onclick = () => A.speak(b.textContent, { kind: "kata", id: b.textContent }));
    };
    $("#dengar").onclick = speakAyat;
    $("#pic").onclick = speakAyat;
    $("#prev").onclick = () => screenCerita(id, page - 1);
    $("#next").onclick = () => {
      if (page >= 5) {
        S.addStars(2);
        S.state().cerita[id] = true;
        S.save();
        endCalm("cerita");
      } else screenCerita(id, page + 1);
    };
    speakAyat();
  }

  function screenLeitner(kind, list, title) {
    let word = S.leitnerNext(kind, list);
    let miss = 0;
    function draw() {
      const info = kataInfo(word);
      const choices = shuffle([word].concat(shuffle(list.filter(w => w !== word)).slice(0, 2)));
      app.innerHTML = topbar(title, "hub") + '<section class="screen">' +
        '<p class="prompt">dengar, kemudian pilih perkataan</p>' +
        '<div id="pic"></div>' +
        '<div class="wordshow" id="hear" aria-label="dengar">♪</div>' +
        '<div class="row" id="pilih"></div>' +
        '<p class="feedback" id="fb"></p></section>';
      bindChrome();
      $("#pic").appendChild(Art.slot(word, info.e, word, { hideWord: true, set: info.set, slug: (K.artSlug ? K.artSlug(word) : info.slug) }));
      const hear = () => A.speak(word, { kind: "kata", id: word });
      $("#hear").onclick = hear;
      $("#pic").onclick = hear;
      choices.forEach(c => {
        const b = document.createElement("button");
        b.className = "tile";
        b.textContent = c;
        b.onclick = () => jawab(c, b);
        $("#pilih").appendChild(b);
      });
      hear();
    }
    function jawab(c, btn) {
      if (c === word) {
        A.chime();
        btn.classList.add("bounce");
        $("#fb").textContent = K.UI.bagus;
        S.leitnerMark(kind, word, true);
        S.addStars(miss ? 1 : 2);
        flyStar();
        setTimeout(() => { word = S.leitnerNext(kind, list); miss = 0; draw(); }, 900);
      } else {
        miss++;
        A.cubaLagi();
        btn.classList.add("wobble");
        $("#fb").textContent = K.UI.cuba;
        A.speak(word, { kind: "kata", id: word });
        S.leitnerMark(kind, word, false);
        if (miss >= 2) $("#fb").textContent = "ini " + word;
        if (miss >= 3) {
          S.addStars(1);
          setTimeout(() => { word = S.leitnerNext(kind, list); miss = 0; draw(); }, 1000);
        }
      }
    }
    draw();
  }

  function screenPeta() {
    const html = K.WILAYAH.map(w => {
      const nods = K.NOD.map((n, i) => ({ n, i })).filter(x => x.n.w === w.id);
      return '<section class="wilayah" style="background:' + w.langit + '"><h2>' + w.nama +
        (S.state().kawan[w.id] ? " · kawan " + w.kawan : "") + "</h2>" +
        '<div class="nods">' + nods.map(({ n, i }) => {
          const open = S.isOpen(i);
          const st = S.nodStars(n.id);
          return '<button class="nod' + (open ? "" : " lock") + '" data-nod="' + n.id + '"' + (open ? "" : " disabled") + ">" +
            n.tajuk + '<div class="st">' + "★".repeat(st) + "☆".repeat(3 - st) + "</div></button>";
        }).join("") + "</div></section>";
    }).join("");
    app.innerHTML = topbar(K.UI.peta, "hub") + '<section class="screen map">' + html + "</section>";
    bindChrome();
    $all("[data-nod]").forEach(b => { if (!b.disabled) b.onclick = () => go("nod-" + b.dataset.nod); });
  }

  function startNod(id) {
    const idx = K.NOD.findIndex(n => n.id === id);
    const nod = K.NOD[idx];
    if (!nod || !S.isOpen(idx)) return go("peta");
    if (nod.type === "cerita") return go("cerita-" + nod.cerita);
    lesson = { nod, idx, i: 0, miss: 0, totalMiss: 0, items: buildItems(nod) };
    showLessonItem();
  }

  function buildItems(nod) {
    const items = [];
    const stage = nod.stage;
    if (nod.items === "vokal") {
      K.VOKAL.forEach(v => items.push({ t: "dengar-pilih", target: v, choices: sukuChoices(v, K.VOKAL), suku: true }));
      items.push({ t: "dengar-pilih", target: "a", choices: sukuChoices("a", K.VOKAL), suku: true });
      items.push({ t: "dengar-pilih", target: "o", choices: sukuChoices("o", K.VOKAL), suku: true });
    } else if (nod.items === "kv-awal-1") {
      ["ma", "sa", "ba", "ta", "su", "ka"].forEach(sy => items.push({ t: "dengar-pilih", target: sy, choices: sukuChoices(sy, ["ma", "sa", "ba", "ta", "su", "ka", "pa"]), suku: true }));
    } else if (nod.items === "kv-awal-2") {
      ["pa", "ka", "la", "na", "da", "li"].forEach(sy => items.push({ t: "dengar-pilih", target: sy, choices: sukuChoices(sy, ["pa", "ka", "la", "na", "da", "ma", "li"]), suku: true }));
    } else if (nod.items === "kv-kemudian-1") {
      ["ga", "ra", "ja", "ca", "gi", "ri"].forEach(sy => items.push({ t: "dengar-pilih", target: sy, choices: sukuChoices(sy, ["ga", "ra", "ja", "ca", "gi", "ri", "ha"]), suku: true }));
    } else if (nod.items === "kv-kemudian-2") {
      ["ha", "wa", "ya", "hu", "yi", "ca"].forEach(sy => items.push({ t: "dengar-pilih", target: sy, choices: sukuChoices(sy, ["ha", "wa", "ya", "hu", "yi", "ca", "ga", "ra"]), suku: true }));
    } else if (nod.items === "kvkv-awal") {
      ["bola", "buku", "batu", "mata", "kaki", "susu", "topi"].forEach(w => items.push({ t: "gambar", word: w }));
    } else if (nod.items === "kvkv") {
      ["baju", "lori", "roti", "gigi", "bola", "kuda", "labu"].forEach(w => items.push({ t: "eja", word: w }));
    } else if (nod.items === "vkv") {
      ["ibu", "ubi", "api", "ular", "ali", "ibu"].forEach(w => items.push({ t: "gambar", word: w }));
    } else if (nod.items === "kvk") {
      ["bas", "van", "bot", "beg", "jam", "tin"].forEach(w => items.push({ t: "gambar", word: w }));
    } else if (nod.items === "kvkvk") {
      ["makan", "sudah", "lampu", "kapal", "rumah", "ikan"].forEach(w => items.push({ t: "eja", word: w }));
    } else if (nod.items === "pepet") {
      ["emak", "besar", "enam", "empat", "nenek", "emak"].forEach(w => items.push({ t: "gambar", word: w, note: "e pepet" }));
    } else if (nod.items === "taling") {
      items.push({ t: "banding-e", a: "emak", b: "ekor" });
      items.push({ t: "banding-e", a: "besar", b: "meja" });
      items.push({ t: "banding-e", a: "enam", b: "teh" });
      ["ekor", "meja", "epal", "teh"].forEach(w => items.push({ t: "gambar", word: w, note: "e taling" }));
    } else if (nod.items === "e-kata") {
      ["emak", "besar", "enam", "meja", "ekor", "nenek"].forEach(w => items.push({ t: "eja", word: w }));
    } else if (nod.items === "digraf") {
      ["bunga", "sungai", "nyanyi", "wang", "syukur", "khas"].forEach(w => items.push({ t: "gambar", word: w }));
    } else if (nod.items === "diftong") {
      ["pandai", "pulau", "amboi", "sungai", "pandai", "pulau"].forEach(w => items.push({ t: "gambar", word: w }));
    } else if (nod.items === "tiga") {
      ["kereta", "basikal", "sekolah", "kelapa", "teksi", "kereta"].forEach(w => items.push({ t: "eja", word: w }));
    } else {
      const pool = K.kataBergambar(stage);
      shuffle(pool).slice(0, 7).forEach(w => items.push({ t: "gambar", word: w }));
    }
    while (items.length < 6) items.push(items[items.length % Math.max(1, items.length)] || { t: "gambar", word: "bola" });
    return items.slice(0, 8);
  }

  function sukuChoices(target, pool) {
    const others = shuffle((pool || []).filter(x => x && x !== target));
    const choices = [target].concat(others.slice(0, 2));
    if (choices.indexOf(target) < 0) choices[0] = target;
    return shuffle(choices);
  }

  function uniq3(target, pool) {
    return sukuChoices(target, pool);
  }

  function showLessonItem() {
    const L = lesson;
    if (L.i >= L.items.length) return finishLesson();
    const it = L.items[L.i];
    L.miss = 0;
    if (it.t === "dengar-pilih") return lessonDengar(it);
    if (it.t === "gambar") return lessonGambar(it);
    if (it.t === "eja") return lessonEja(it);
    if (it.t === "banding-e") return lessonBanding(it);
    lessonGambar({ word: "bola" });
  }

  function lessonShell(title, body) {
    app.innerHTML = topbar(title, "peta") + '<section class="screen">' + body +
      '<p class="small">soalan ' + (lesson.i + 1) + " / " + lesson.items.length + "</p>" +
      '<p class="feedback" id="fb"></p></section>';
    bindChrome();
  }

  function lessonDengar(it) {
    lessonShell(lesson.nod.tajuk, '<p class="prompt">dengar, kemudian sentuh</p><div class="row"><button class="bigbtn" id="dengar">dengar</button></div><div class="row" id="pilih" style="margin-top:16px"></div>');
    const play = () => A.speak(it.target, { kind: it.suku ? "suku" : "kata", id: it.target });
    $("#dengar").onclick = play;
    if (!it.choices || it.choices.indexOf(it.target) < 0) it.choices = sukuChoices(it.target, it.choices || []);
    it.choices.forEach(c => {
      const b = document.createElement("button");
      b.className = "tile suku";
      b.textContent = c;
      b.onclick = () => judge(c === it.target, b, it.target, it.suku);
      $("#pilih").appendChild(b);
    });
    play();
  }

  function lessonGambar(it) {
    const info = kataInfo(it.word);
    const pool = K.kataBergambar(Math.max(lesson.nod.stage, info.st || 2));
    const choices = shuffle([it.word].concat(shuffle(pool.filter(w => w !== it.word)).slice(0, 2)));
    lessonShell(lesson.nod.tajuk, (it.note ? '<p class="prompt">' + it.note + "</p>" : '<p class="prompt">dengar, pilih gambar</p>') +
      '<div class="wordshow" id="hear">' + it.word + '</div><div class="row" id="pilih"></div>');
    $("#hear").onclick = () => A.speak(it.word, { kind: "kata", id: it.word });
    choices.forEach(c => {
      const inf = kataInfo(c);
      const b = document.createElement("button");
      b.className = "tile";
      b.style.minWidth = "min(220px, 42vw)";
      b.style.minHeight = "180px";
      b.appendChild(Art.slot(inf.pic, inf.e, c));
      const lab = document.createElement("div");
      lab.textContent = c;
      b.appendChild(lab);
      b.onclick = () => judge(c === it.word, b, it.word, false);
      $("#pilih").appendChild(b);
    });
    A.speak(it.word, { kind: "kata", id: it.word });
  }

  function lessonEja(it) {
    const info = kataInfo(it.word);
    let built = [];
    lessonShell(lesson.nod.tajuk, '<p class="prompt">susun suku kata</p><div id="pic"></div><div class="drop" id="drop"></div><div class="row" id="tiles" style="margin-top:12px"></div>');
    $("#pic").appendChild(Art.slot(info.pic, info.e, it.word));
    $("#pic").onclick = () => A.speak(it.word, { kind: "kata", id: it.word });
    shuffle(info.s.slice()).forEach(sy => {
      const b = document.createElement("button");
      b.className = "tile suku";
      b.textContent = sy;
      b.onclick = () => {
        if (b.classList.contains("used")) return;
        built.push(sy); b.classList.add("used");
        const chip = document.createElement("span");
        chip.className = "tile suku"; chip.textContent = sy;
        $("#drop").appendChild(chip);
        A.speak(sy, { kind: "suku", id: sy });
        if (built.length === info.s.length) {
          const ok = built.join("") === info.s.join("");
          if (!ok) { built = []; $("#drop").innerHTML = ""; $all("#tiles .used").forEach(x => x.classList.remove("used")); }
          judge(ok, $("#drop"), it.word, false);
        }
      };
      $("#tiles").appendChild(b);
    });
    A.speak(it.word, { kind: "kata", id: it.word });
  }

  function lessonBanding(it) {
    lessonShell(lesson.nod.tajuk, '<p class="prompt">dengar bunyi e. pilih pepet atau taling</p>' +
      '<div class="row"><button class="tile" id="dA">' + it.a + '</button><button class="tile" id="dB">' + it.b + "</button></div>" +
      '<p class="small">e pepet seperti emak · e taling seperti ekor</p>' +
      '<div class="row" style="margin-top:12px"><button class="bigbtn" id="pepet">e pepet</button><button class="bigbtn" id="taling" style="background:#7cbc6a;box-shadow:0 5px 0 #5e9a58">e taling</button></div>');
    $("#dA").onclick = () => A.speak(it.a, { kind: "kata", id: it.a });
    $("#dB").onclick = () => A.speak(it.b, { kind: "kata", id: it.b });
    const target = kataInfo(it.a).eJenis === "pepet" ? "pepet" : "taling";
    A.speak(it.a, { kind: "kata", id: it.a });
    $("#pepet").onclick = () => judge(target === "pepet", $("#pepet"), it.a, false);
    $("#taling").onclick = () => judge(target === "taling", $("#taling"), it.a, false);
  }

  function judge(ok, node, speakId, suku) {
    if (ok) {
      A.chime();
      if (node) node.classList.add("bounce");
      $("#fb").textContent = K.UI.bagus;
      A.speak(speakId, { kind: suku ? "suku" : "kata", id: speakId });
      flyStar();
      setTimeout(() => { lesson.i++; showLessonItem(); }, 800);
    } else {
      lesson.miss++;
      lesson.totalMiss++;
      A.cubaLagi();
      if (node) { node.classList.add("wobble"); setTimeout(() => node.classList.remove("wobble"), 450); }
      $("#fb").textContent = K.UI.cuba;
      A.speak(speakId, { kind: suku ? "suku" : "kata", id: speakId });
      if (lesson.miss >= 2) $("#fb").textContent = "cuba: " + speakId;
      if (lesson.miss >= 3) {
        $("#fb").textContent = speakId;
        setTimeout(() => { lesson.i++; showLessonItem(); }, 1000);
      }
    }
  }

  function finishLesson() {
    const miss = lesson.totalMiss;
    const stars = miss <= 1 ? 3 : miss <= 3 ? 2 : 1;
    S.setNodStars(lesson.nod.id, stars);
    S.addStars(stars);
    const wilayah = lesson.nod.w;
    const last = K.NOD.filter(n => n.w === wilayah).pop();
    if (last && last.id === lesson.nod.id) S.state().kawan[wilayah] = true;
    S.save();
    confetti();
    endCalm("peta", stars);
  }

  function endCalm(back, stars) {
    app.innerHTML = topbar("kembara kata", back) + '<section class="screen hero-start">' +
      (stars ? '<p class="wordshow">' + "⭐".repeat(stars) + "</p>" : "") +
      "<h1>jumpa lagi!</h1><p>rehat sebentar. kamu sudah berusaha.</p>" +
      '<button class="bigbtn" data-go="' + back + '">balik</button></section>';
    bindChrome();
    A.speak("jumpa lagi", { kind: "ui", id: "jumpa-lagi" });
  }

  function screenMain() {
    app.innerHTML = topbar(K.UI.main, "hub") + '<section class="screen"><div class="grid">' +
      modeBtn("wordle", "🟩", K.UI.wordle, "tiga atau empat huruf") +
      modeBtn("cari", "🔎", K.UI.cariKata, "cari perkataan") +
      modeBtn("ingat", "🃏", K.UI.ingat, "gambar dan kata") +
      modeBtn("harian", "🌼", K.UI.harian, "satu teka setiap hari") +
      "</div><p class='small'>hari main: " + S.state().hariMain.length + "</p></section>";
    bindChrome();
    $all("[data-mode]").forEach(b => b.onclick = () => go(b.dataset.mode));
  }

  function rng(seed) {
    let x = seed >>> 0;
    return function () { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; };
  }
  function seedFrom(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  function screenWordle(daily) {
    const rand = daily ? rng(seedFrom("kk-" + S.todayMY())) : Math.random;
    const word = K.WORDLE[Math.floor(rand() * K.WORDLE.length)];
    const info = kataInfo(word);
    let guess = "";
    let rows = [];
    let hint = 0;
    function draw() {
      app.innerHTML = topbar(daily ? K.UI.harian : K.UI.wordle, "main") + '<section class="screen">' +
        '<p class="prompt">ada ' + info.s.length + " suku kata</p>" +
        '<div class="row" id="sukuBlocks">' + info.s.map(() => '<span class="tile suku">··</span>').join("") + "</div>" +
        '<div id="board"></div>' +
        '<div class="wd-row" id="cur"></div>' +
        '<div class="keys" id="keys"></div>' +
        '<div class="row"><button class="tile" id="padam">padam</button><button class="bigbtn" id="ok">ok</button>' +
        '<button class="tile" id="hint">petunjuk</button></div>' +
        '<p class="feedback" id="fb"></p>' +
        (daily ? '<p class="small">teka hari ini · tiada had cubaan</p>' : '<p class="small">cuba seberapa kali yang kamu mahu</p>') +
        "</section>";
      bindChrome();
      rows.forEach(r => $("#board").appendChild(rowEl(r, word)));
      "abcdefghijklmnoprstuvwy".split("").forEach(ch => {
        if ("qxz".indexOf(ch) >= 0) return;
        const b = document.createElement("button");
        b.textContent = ch;
        b.onclick = () => { if (guess.length < word.length) { guess += ch; paintGuess(); A.tapTick(); } };
        $("#keys").appendChild(b);
      });
      paintGuess();
      $("#padam").onclick = () => { guess = guess.slice(0, -1); paintGuess(); };
      $("#hint").onclick = () => {
        hint++;
        $("#fb").textContent = hint === 1 ? "mula dengan " + word[0] : info.s.join(" · ");
        if (hint >= 2) $("#sukuBlocks").innerHTML = info.s.map(sy => '<span class="tile suku">' + sy + "</span>").join("");
        A.speak(word, { kind: "kata", id: word });
      };
      $("#ok").onclick = submit;
    }
    function paintGuess() {
      const cur = $("#cur");
      if (!cur) return;
      cur.innerHTML = "";
      for (let i = 0; i < word.length; i++) {
        const c = document.createElement("div");
        c.className = "wd-cell";
        c.textContent = guess[i] || "";
        cur.appendChild(c);
      }
    }
    function rowEl(g, target) {
      const row = document.createElement("div");
      row.className = "wd-row";
      const marks = markGuess(g, target);
      g.split("").forEach((ch, i) => {
        const c = document.createElement("div");
        c.className = "wd-cell " + marks[i].cls;
        c.innerHTML = ch + '<span class="mark">' + marks[i].icon + "</span>";
        row.appendChild(c);
      });
      return row;
    }
    function markGuess(g, target) {
      const t = target.split("");
      const res = g.split("").map(ch => ({ ch, cls: "no", icon: "✕" }));
      const used = t.map(() => false);
      res.forEach((r, i) => { if (g[i] === t[i]) { r.cls = "ok"; r.icon = "●"; used[i] = true; } });
      res.forEach((r, i) => {
        if (r.cls === "ok") return;
        const j = t.findIndex((ch, k) => !used[k] && ch === g[i]);
        if (j >= 0) { r.cls = "mid"; r.icon = "▲"; used[j] = true; }
      });
      return res;
    }
    function submit() {
      if (guess.length !== word.length) { $("#fb").textContent = "isi " + word.length + " huruf"; return; }
      rows.push(guess);
      if (guess === word) {
        A.chime();
        A.speak(word, { kind: "kata", id: word });
        S.addStars(2);
        flyStar();
        confetti();
        draw();
        $("#fb").textContent = K.UI.bagus + " " + word;
      } else {
        A.cubaLagi();
        guess = "";
        draw();
        $("#fb").textContent = K.UI.cuba;
      }
    }
    draw();
    A.speak("teka perkataan", { kind: "ui", id: "teka" });
  }

  function screenCari() {
    const word = pick(K.CARI.filter(w => K.WORDLE.indexOf(w) >= 0 || true));
    const size = word.length >= 5 ? 5 : 4;
    const grid = makeGrid(word, size);
    let sel = [];
    app.innerHTML = topbar(K.UI.cariKata, "main") + '<section class="screen">' +
      '<div id="pic"></div><p class="prompt">cari: ' + word + "</p>" +
      '<div class="ws" id="ws" style="grid-template-columns:repeat(' + size + ',auto)"></div>' +
      '<p class="small">seret atau sentuh huruf pertama dan terakhir</p>' +
      '<p class="feedback" id="fb"></p></section>';
    bindChrome();
    const info = kataInfo(word);
    $("#pic").appendChild(Art.slot(info.pic, info.e, word));
    $("#pic").onclick = () => A.speak(word, { kind: "kata", id: word });
    grid.forEach((row, r) => row.forEach((ch, c) => {
      const b = document.createElement("button");
      b.textContent = ch;
      b.dataset.r = r; b.dataset.c = c;
      $("#ws").appendChild(b);
    }));
    bindSearch($("#ws"), grid, word, size);
    A.speak(word, { kind: "kata", id: word });
  }

  function makeGrid(word, size) {
    const g = Array.from({ length: size }, () => Array.from({ length: size }, () => ""));
    const horiz = Math.random() < 0.5;
    const r0 = Math.floor(Math.random() * (horiz ? size : size - word.length + 1));
    const c0 = Math.floor(Math.random() * (horiz ? size - word.length + 1 : size));
    for (let i = 0; i < word.length; i++) {
      if (horiz) g[r0][c0 + i] = word[i];
      else g[r0 + i][c0] = word[i];
    }
    const abc = "aiubklmnprst";
    for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) if (!g[r][c]) g[r][c] = abc[Math.floor(Math.random() * abc.length)];
    return g;
  }

  function bindSearch(root, grid, word, size) {
    let start = null;
    let tap1 = null;
    const cells = $all("button", root);
    function cellAt(r, c) { return cells.find(b => +b.dataset.r === r && +b.dataset.c === c); }
    function line(a, b) {
      const out = [];
      if (a.r === b.r) {
        const [c1, c2] = a.c < b.c ? [a.c, b.c] : [b.c, a.c];
        for (let c = c1; c <= c2; c++) out.push({ r: a.r, c });
      } else if (a.c === b.c) {
        const [r1, r2] = a.r < b.r ? [a.r, b.r] : [b.r, a.r];
        for (let r = r1; r <= r2; r++) out.push({ r, c: a.c });
      }
      return out;
    }
    function paint(path) {
      cells.forEach(b => b.classList.remove("sel"));
      path.forEach(p => cellAt(p.r, p.c).classList.add("sel"));
    }
    function check(path) {
      const text = path.map(p => grid[p.r][p.c]).join("");
      const rev = text.split("").reverse().join("");
      if (text === word || rev === word) {
        path.forEach(p => cellAt(p.r, p.c).classList.add("hit"));
        A.chime();
        A.speak(word, { kind: "kata", id: word });
        $("#fb").textContent = K.UI.bagus;
        S.addStars(2);
        flyStar();
      } else {
        A.cubaLagi();
        $("#fb").textContent = K.UI.cuba;
        A.speak(word, { kind: "kata", id: word });
      }
    }
    root.addEventListener("pointerdown", e => {
      const b = e.target.closest("button");
      if (!b) return;
      if (pointerLock && pointerLock !== e.pointerId) return;
      pointerLock = e.pointerId;
      b.setPointerCapture(e.pointerId);
      start = { r: +b.dataset.r, c: +b.dataset.c };
      paint([start]);
    });
    root.addEventListener("pointermove", e => {
      if (pointerLock !== e.pointerId || !start) return;
      const elp = document.elementFromPoint(e.clientX, e.clientY);
      const b = elp && elp.closest("#ws button");
      if (!b) return;
      paint(line(start, { r: +b.dataset.r, c: +b.dataset.c }));
    });
    root.addEventListener("pointerup", e => {
      if (pointerLock !== e.pointerId) return;
      pointerLock = null;
      const path = cells.filter(b => b.classList.contains("sel")).map(b => ({ r: +b.dataset.r, c: +b.dataset.c }));
      if (path.length >= 2) { check(path); start = null; tap1 = null; return; }
      if (!tap1) { tap1 = start; start = null; return; }
      const path2 = line(tap1, start);
      paint(path2);
      check(path2);
      tap1 = null; start = null;
    });
  }

  function screenIngat(setId) {
    let n = S.state().ingatSaiz || 6;
    if (n < 6) n = 6;
    if (n > 12) n = 12;
    const pool = setId && setId !== "peta" ? wordsForSet(setId) : K.INGAT;
    const words = (setId && setId !== "peta" ? pool : shuffle(pool)).slice(0, Math.min(n / 2, pool.length));
    const cards = shuffle(words.concat(words).map((w, i) => ({ w, i, kind: i < words.length ? "pic" : "word" })));
    // rebuild as pairs: picture + word
    const deck = shuffle(words.flatMap(w => [{ w, face: "pic" }, { w, face: "word" }]));
    let open = [];
    let lock = false;
    app.innerHTML = topbar(K.UI.ingat, "ingat") + '<section class="screen">' +
      '<p class="prompt">padankan gambar dengan perkataan</p>' +
      '<div class="mem" id="mem"></div>' +
      '<p class="feedback" id="fb"></p></section>';
    bindChrome();
    deck.forEach((card, idx) => {
      const b = document.createElement("button");
      b.dataset.i = idx;
      b.textContent = "❀";
      b.onclick = () => flip(idx, b, card);
      $("#mem").appendChild(b);
    });
    function flip(idx, b, card) {
      if (lock || b.classList.contains("done") || b.classList.contains("flip")) return;
      b.classList.add("flip");
      if (card.face === "pic") {
        const info = kataInfo(card.w);
        b.innerHTML = "";
        b.appendChild(Art.slot(card.w, info.e, card.w, { set: info.set, slug: (K.artSlug ? K.artSlug(card.w) : info.slug) }));
      } else b.textContent = card.w;
      A.speak(card.w, { kind: "kata", id: card.w });
      open.push({ idx, b, card });
      if (open.length === 2) {
        lock = true;
        const [a, c] = open;
        if (a.card.w === c.card.w && a.card.face !== c.card.face) {
          a.b.classList.add("done"); c.b.classList.add("done");
          A.chime();
          open = []; lock = false;
          if ($all("#mem .done").length === deck.length) {
            S.addStars(2);
            if (setId && setId !== "peta") words.forEach(w => S.leitnerMark("tema", w, true));
            if (S.state().ingatSaiz < 12) { S.state().ingatSaiz = Math.min(12, n + 2); S.save(); }
            flyStar();
            $("#fb").textContent = K.UI.bagus;
          }
        } else {
          A.cubaLagi();
          setTimeout(() => {
            [a, c].forEach(x => { x.b.classList.remove("flip"); x.b.textContent = "❀"; });
            open = []; lock = false;
          }, 800);
        }
      }
    }
  }

  function flyStar() {
    const box = $("#starbox");
    if (!box) return;
    const s = document.createElement("div");
    s.className = "starfly";
    s.textContent = "⭐";
    s.style.left = "50%"; s.style.top = "40%";
    document.body.appendChild(s);
    const r = box.getBoundingClientRect();
    requestAnimationFrame(() => {
      s.style.transform = "translate(" + (r.left - window.innerWidth / 2) + "px," + (r.top - window.innerHeight * 0.4) + "px) scale(.4)";
      s.style.opacity = "0.2";
    });
    setTimeout(() => s.remove(), 750);
    const b = box.querySelector("b");
    if (b) b.textContent = S.starsToday();
  }

  function confetti() {
    const c = document.createElement("div");
    c.className = "confetti";
    const colors = ["#e89a8a", "#f0c14a", "#7cbc6a", "#8ecae6", "#c3b1e1"];
    for (let i = 0; i < 24; i++) {
      const bit = document.createElement("i");
      bit.style.left = Math.random() * 100 + "%";
      bit.style.background = colors[i % colors.length];
      bit.style.animationDelay = Math.random() * 0.3 + "s";
      c.appendChild(bit);
    }
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 1800);
  }

  function openParent() {
    const p = panggilan();
    const d = document.createElement("div");
    d.className = "overlay";
    d.innerHTML = '<div class="dialog"><h2>untuk ibu bapa</h2>' +
      "<p>kemajuan disimpan pada peranti ini sahaja. tiada iklan, tiada akaun.</p>" +
      "<p class='small'>saya nak membantu anak menamakan keperluan. tiada markah.</p>" +
      "<p>panggilan keluarga</p>" +
      panggilRow("ibu", K.PANGGILAN.ibu, p.ibu) +
      panggilRow("ayah", K.PANGGILAN.ayah, p.ayah) +
      panggilRow("atuk", K.PANGGILAN.atuk, p.atuk) +
      panggilRow("nenek", K.PANGGILAN.nenek, p.nenek) +
      '<p><button class="bigbtn" id="padam">padam kemajuan</button></p>' +
      '<p><button class="tile" id="tutup">tutup</button></p></div>';
    document.body.appendChild(d);
    d.querySelector("#tutup").onclick = () => d.remove();
    d.querySelector("#padam").onclick = () => { S.resetAll(); d.remove(); go("mula"); };
    d.querySelectorAll("[data-role]").forEach(b => {
      b.onclick = () => {
        S.setPanggilan(b.dataset.role, b.dataset.word);
        d.remove();
        openParent();
      };
    });
  }

  function panggilRow(role, choices, current) {
    return '<div class="row" style="margin:8px 0">' + choices.map(w =>
      '<button class="tile' + (w === current ? " on" : "") + '" data-role="' + role + '" data-word="' + w + '">' + w + "</button>"
    ).join("") + "</div>";
  }

  function screenSayaNak() {
    app.innerHTML = topbar("saya nak", "hub", { hideStars: true }) + '<section class="screen">' +
      '<p class="prompt">sentuh kad untuk bercakap</p>' +
      '<div class="nak-grid" id="nak"></div>' +
      '<h2 class="prompt" style="margin-top:18px">bina ayat</h2>' +
      '<div class="row" id="binaJenis">' +
      '<button class="tile" data-bina="nak">saya nak</button>' +
      '<button class="tile" data-bina="tak">saya tak nak</button>' +
      '<button class="tile" data-bina="rasa">saya</button>' +
      '<button class="tile" data-bina="sakit">sakit</button></div>' +
      '<div class="nak-grid" id="binaPilih"></div>' +
      '<p class="wordshow" id="binaAyat"></p>' +
      '<p class="small">untuk ibu bapa: mod ini membantu anak menamakan keperluan.</p></section>';
    bindChrome();
    K.SAYA_NAK.forEach(card => {
      const b = document.createElement("button");
      b.className = "nak-card";
      b.appendChild(Art.slot(card.slug, card.emoji, card.ayat, { set: card.set, slug: card.slug, hideWord: true }));
      const lab = document.createElement("span");
      lab.textContent = card.ayat;
      b.appendChild(lab);
      b.onclick = () => A.speak(card.ayat, { kind: "ayat", id: card.id });
      $("#nak").appendChild(b);
    });
    let bina = "nak";
    function fillBina() {
      const box = $("#binaPilih");
      box.innerHTML = "";
      let items = [];
      if (bina === "nak" || bina === "tak") items = K.setWords("makanan", panggilan()).concat(K.setWords("rumah", panggilan()));
      else if (bina === "rasa") items = ["lapar", "dahaga", "penat", "sakit", "takut", "marah", "sedih", "gembira", "mengantuk", "sejuk", "panas"];
      else items = ["perut", "gigi", "kepala", "telinga", "kaki", "tangan", "mata", "tekak"];
      if (bina === "sakit" && !K.KATA.tekak) {
        K.KATA.tekak = { s: ["te", "kak"], e: "🙂", set: "badan", slug: "tekak", say: "tekak" };
      }
      items.forEach(w => {
        const info = kataInfo(w);
        const b = document.createElement("button");
        b.className = "nak-card";
        b.appendChild(Art.slot(w, info.e, w, { set: info.set || (bina === "sakit" ? "badan" : "perasaan"), slug: (K.artSlug ? K.artSlug(w) : (info.slug || w)), hideWord: true }));
        const lab = document.createElement("span");
        lab.textContent = w;
        b.appendChild(lab);
        b.onclick = () => {
          let ayat = "";
          if (bina === "nak") ayat = "Saya nak " + w + ".";
          else if (bina === "tak") ayat = "Saya tak nak " + w + ".";
          else if (bina === "rasa") ayat = "Saya " + w + ".";
          else ayat = "Sakit " + w + ".";
          $("#binaAyat").textContent = ayat;
          const binaSlug = ayat.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
          A.speak(ayat, { kind: "ayat", id: "bina-" + binaSlug });
        };
        box.appendChild(b);
      });
    }
    $all("[data-bina]").forEach(btn => btn.onclick = () => {
      bina = btn.dataset.bina;
      $all("[data-bina]").forEach(x => x.classList.toggle("on", x === btn));
      fillBina();
    });
    $("[data-bina='nak']").classList.add("on");
    fillBina();
  }

  function maybePersist() {
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function blockZoom() {
    document.addEventListener("gesturestart", e => e.preventDefault());
    document.addEventListener("touchmove", e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
  }

  A.setHint(() => {
    if (document.getElementById("soundhint")) return;
    const h = document.createElement("div");
    h.className = "hintbar";
    h.id = "soundhint";
    h.textContent = "bunyi hidup? semak suis senyap pada iPad.";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 5000);
  });

  blockZoom();
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(function () {});

  const hash = (location.hash || "").replace("#", "");
  if (hash) route = hash;
  if (route !== "mula" && !A.isUnlocked()) {
    /* still show start so iOS can unlock speech */
    if (!hash) route = "mula";
  }
  render();
  window.addEventListener("hashchange", () => {
    const h = (location.hash || "").replace("#", "") || "hub";
    route = h;
    render();
  });
  document.addEventListener("click", afterHubBind);
})();

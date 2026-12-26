/* Themed word sets, easy to hard. DBP spelling. */
(function (g) {
  const K = g.KK;

  function W(id, s, e, set, lvl, extra) {
    extra = extra || {};
    K.KATA[id] = Object.assign({
      s: s, st: extra.st || 4, e: e, pic: extra.slug || slug(id),
      set: set, slug: extra.slug || slug(id), lvl: lvl,
      say: extra.say || id, ePepet: !!extra.ePepet
    }, extra.more || {});
  }

  function slug(id) {
    return String(id).toLowerCase().replace(/\s+/g, "-");
  }

  /* lvl: 1 KV+KV, 2 V+KV, 3 KVK / closed, 4 e pepet, 5 ng/ny/sy, 6 3+ syllables */

  /* badan — visible everyday parts only */
  W("mata", ["ma","ta"], "👀", "badan", 1);
  W("kaki", ["ka","ki"], "🦶", "badan", 1);
  W("gigi", ["gi","gi"], "😁", "badan", 1);
  W("pipi", ["pi","pi"], "😊", "badan", 1);
  W("dagu", ["da","gu"], "🙂", "badan", 1);
  W("bahu", ["ba","hu"], "🧍", "badan", 1);
  W("dada", ["da","da"], "👕", "badan", 1);
  W("jari", ["ja","ri"], "👆", "badan", 1);
  W("kuku", ["ku","ku"], "💅", "badan", 1);
  W("siku", ["si","ku"], "💪", "badan", 1);
  W("mulut", ["mu","lut"], "👄", "badan", 3);
  W("lidah", ["li","dah"], "👅", "badan", 3);
  W("tangan", ["ta","ngan"], "✋", "badan", 5);
  W("hidung", ["hi","dung"], "👃", "badan", 5);
  W("rambut", ["ram","but"], "💇", "badan", 3);
  W("perut", ["pe","rut"], "🙂", "badan", 4, { ePepet: true });
  W("kepala", ["ke","pa","la"], "🙂", "badan", 6, { ePepet: true });
  W("telinga", ["te","li","nga"], "👂", "badan", 6, { ePepet: true });

  /* makanan — air is a-ir */
  W("susu", ["su","su"], "🥛", "makanan", 1);
  W("roti", ["ro","ti"], "🍞", "makanan", 1);
  W("nasi", ["na","si"], "🍚", "makanan", 1);
  W("air", ["a","ir"], "💧", "makanan", 2, { say: "air" });
  W("ayam", ["a","yam"], "🍗", "makanan", 2);
  W("ikan", ["i","kan"], "🐟", "makanan", 2);
  W("pisang", ["pi","sang"], "🍌", "makanan", 5);
  W("telur", ["te","lur"], "🥚", "makanan", 4, { ePepet: true });
  W("bubur", ["bu","bur"], "🥣", "makanan", 3);
  W("biskut", ["bis","kut"], "🍪", "makanan", 3);

  /* pakaian — stoking last */
  W("baju", ["ba","ju"], "👕", "pakaian", 1);
  W("topi", ["to","pi"], "🧢", "pakaian", 1);
  W("kasut", ["ka","sut"], "👟", "pakaian", 3);
  W("lampin", ["lam","pin"], "🧷", "pakaian", 3);
  W("seluar", ["se","lu","ar"], "👖", "pakaian", 6, { ePepet: true });
  W("stoking", ["sto","king"], "🧦", "pakaian", 6);

  /* rumah */
  W("meja", ["me","ja"], "🪑", "rumah", 4);
  W("sudu", ["su","du"], "🥄", "rumah", 1);
  W("pintu", ["pin","tu"], "🚪", "rumah", 3);
  W("lampu", ["lam","pu"], "💡", "rumah", 3);
  W("katil", ["ka","til"], "🛏️", "rumah", 3);
  W("bantal", ["ban","tal"], "🛌", "rumah", 3);
  W("cawan", ["ca","wan"], "🥤", "rumah", 3);
  W("pinggan", ["ping","gan"], "🍽️", "rumah", 5);
  W("kerusi", ["ke","ru","si"], "💺", "rumah", 6, { ePepet: true });
  W("selimut", ["se","li","mut"], "🧣", "rumah", 6, { ePepet: true });

  /* mandi & tandas */
  W("mandi", ["man","di"], "🛁", "mandi-tandas", 3);
  W("sabun", ["sa","bun"], "🧼", "mandi-tandas", 3);
  W("tuala", ["tu","a","la"], "🧺", "mandi-tandas", 6);
  W("tandas", ["tan","das"], "🚽", "mandi-tandas", 3);
  W("berus gigi", ["be","rus","gi","gi"], "🪥", "mandi-tandas", 6, { slug: "berus-gigi", ePepet: true });
  W("ubat gigi", ["u","bat","gi","gi"], "🦷", "mandi-tandas", 6, { slug: "ubat-gigi" });
  W("syampu", ["syam","pu"], "🧴", "mandi-tandas", 5);

  /* keluarga — atuk not datuk */
  W("bayi", ["ba","yi"], "👶", "keluarga", 1);
  W("ibu", ["i","bu"], "👩", "keluarga", 2);
  W("ayah", ["a","yah"], "👨", "keluarga", 3);
  W("adik", ["a","dik"], "🧒", "keluarga", 3);
  W("atuk", ["a","tuk"], "👴", "keluarga", 3);
  W("abang", ["a","bang"], "👦", "keluarga", 5);
  W("kakak", ["ka","kak"], "👧", "keluarga", 3);
  W("mama", ["ma","ma"], "👩", "keluarga", 1);
  W("papa", ["pa","pa"], "👨", "keluarga", 1);
  W("nenek", ["ne","nek"], "👵", "keluarga", 4, { ePepet: true });
  W("emak", ["e","mak"], "👩", "keluarga", 4, { ePepet: true });
  W("pak cik", ["pak","cik"], "👨", "keluarga", 6, { slug: "pak-cik" });
  W("mak cik", ["mak","cik"], "👩", "keluarga", 6, { slug: "mak-cik" });
  W("sepupu", ["se","pu","pu"], "🧒", "keluarga", 6, { ePepet: true });
  W("mak", ["mak"], "👩", "keluarga", 3);
  W("umi", ["u","mi"], "👩", "keluarga", 2);
  W("bonda", ["bon","da"], "👩", "keluarga", 3);
  W("abah", ["a","bah"], "👨", "keluarga", 3);
  W("tok", ["tok"], "👴", "keluarga", 3);
  W("opah", ["o","pah"], "👵", "keluarga", 3);

  /* perasaan — kind faces; marah/takut/sedih are normal feelings */
  W("lagi", ["la","gi"], "➕", "perasaan", 1);
  W("mahu", ["ma","hu"], "🤲", "perasaan", 1);
  W("suka", ["su","ka"], "💛", "perasaan", 1);
  W("habis", ["ha","bis"], "✅", "perasaan", 3);
  W("sakit", ["sa","kit"], "🤒", "perasaan", 3);
  W("takut", ["ta","kut"], "😟", "perasaan", 3);
  W("marah", ["ma","rah"], "😤", "perasaan", 3);
  W("lapar", ["la","par"], "😋", "perasaan", 3);
  W("panas", ["pa","nas"], "🥵", "perasaan", 3);
  W("tolong", ["to","long"], "🙋", "perasaan", 5);
  W("sejuk", ["se","juk"], "🥶", "perasaan", 4, { ePepet: true });
  W("sedih", ["se","dih"], "😢", "perasaan", 4, { ePepet: true });
  W("penat", ["pe","nat"], "😮‍💨", "perasaan", 4, { ePepet: true });
  W("peluk", ["pe","luk"], "🤗", "perasaan", 4, { ePepet: true });
  W("dahaga", ["da","ha","ga"], "💧", "perasaan", 6);
  W("gembira", ["gem","bi","ra"], "😄", "perasaan", 6);
  W("mengantuk", ["me","ngan","tuk"], "😴", "perasaan", 6, { ePepet: true });
  W("tidak mahu", ["ti","dak","ma","hu"], "🙅", "perasaan", 6, { slug: "tidak-mahu" });
  W("terima kasih", ["te","ri","ma","ka","sih"], "🙏", "perasaan", 6, { slug: "terima-kasih", ePepet: true });
  W("maaf", ["ma","af"], "💐", "perasaan", 2);

  K.SETS = [
    { id: "badan", nama: "badan", emoji: "🧒", words: ["mata","kaki","gigi","pipi","dagu","bahu","dada","jari","kuku","siku","mulut","lidah","rambut","tangan","hidung","perut","kepala","telinga"] },
    { id: "makanan", nama: "makanan", emoji: "🍚", words: ["susu","roti","nasi","air","ayam","ikan","bubur","biskut","telur","pisang"] },
    { id: "pakaian", nama: "pakaian", emoji: "👕", words: ["baju","topi","kasut","lampin","seluar","stoking"] },
    { id: "rumah", nama: "rumah", emoji: "🏠", words: ["sudu","meja","pintu","lampu","katil","bantal","cawan","pinggan","kerusi","selimut"] },
    { id: "mandi-tandas", nama: "mandi dan tandas", emoji: "🧼", words: ["mandi","sabun","tandas","syampu","tuala","berus gigi","ubat gigi"] },
    { id: "keluarga", nama: "keluarga", emoji: "👪", words: ["mama","papa","bayi","ibu","umi","bonda","ayah","abah","adik","atuk","tok","kakak","nenek","opah","emak","mak","abang","pak cik","mak cik","sepupu"] },
    { id: "perasaan", nama: "perasaan", emoji: "💛", words: ["lagi","mahu","suka","maaf","habis","sakit","takut","marah","lapar","panas","tolong","sejuk","sedih","penat","peluk","dahaga","gembira","mengantuk","tidak mahu","terima kasih"] }
  ];

  K.PANGGILAN = {
    ibu: ["ibu", "mak", "mama", "umi", "bonda"],
    ayah: ["ayah", "abah", "papa"],
    atuk: ["atuk", "tok"],
    nenek: ["nenek", "opah"]
  };

  K.SAYA_NAK = [
    { id: "lapar", ayat: "Saya lapar.", emoji: "😋", set: "perasaan", slug: "lapar" },
    { id: "air", ayat: "Saya nak air.", emoji: "💧", set: "makanan", slug: "air" },
    { id: "taknak", ayat: "Tak nak.", emoji: "🙅", set: "perasaan", slug: "tidak-mahu" },
    { id: "tolong", ayat: "Tolong.", emoji: "🙋", set: "perasaan", slug: "tolong" },
    { id: "peluk", ayat: "Peluk?", emoji: "🤗", set: "perasaan", slug: "peluk" },
    { id: "tandas", ayat: "Saya nak ke tandas.", emoji: "🚽", set: "mandi-tandas", slug: "tandas" },
    { id: "susu", ayat: "Saya nak susu.", emoji: "🥛", set: "makanan", slug: "susu" },
    { id: "penat", ayat: "Saya penat.", emoji: "😮‍💨", set: "perasaan", slug: "penat" },
    { id: "sakit", ayat: "Saya sakit.", emoji: "🤒", set: "perasaan", slug: "sakit" },
    { id: "dahaga", ayat: "Saya dahaga.", emoji: "💧", set: "perasaan", slug: "dahaga" },
    { id: "terima", ayat: "Terima kasih.", emoji: "🙏", set: "perasaan", slug: "terima-kasih" },
    { id: "maaf", ayat: "Maaf.", emoji: "💐", set: "perasaan", slug: "maaf" }
  ];

  K.slug = slug;

  /* Parent name choices reuse the matching family picture. */
  K.ART_ALIAS = { mak: "emak", umi: "ibu", bonda: "ibu", abah: "ayah", tok: "atuk", opah: "nenek" };

  K.artSlug = function (word) {
    const info = K.KATA[word] || {};
    const raw = info.slug || slug(word);
    return K.ART_ALIAS[word] || K.ART_ALIAS[raw] || raw;
  };

  K.setById = function (id) {
    return K.SETS.find(s => s.id === id);
  };

  K.displayWord = function (id, panggilan) {
    panggilan = panggilan || {};
    if (id === "ibu") return panggilan.ibu || "ibu";
    if (id === "ayah") return panggilan.ayah || "ayah";
    if (id === "atuk") return panggilan.atuk || "atuk";
    if (id === "nenek") return panggilan.nenek || "nenek";
    return id;
  };

  K.setWords = function (setId, panggilan) {
    const set = K.setById(setId);
    if (!set) return [];
    let words = set.words.slice();
    if (setId === "keluarga") {
      const chosen = [
        panggilan && panggilan.ibu || "ibu",
        panggilan && panggilan.ayah || "ayah",
        panggilan && panggilan.atuk || "atuk",
        panggilan && panggilan.nenek || "nenek"
      ];
      words = words.filter(w => {
        if (["ibu", "mak", "mama", "umi", "bonda"].indexOf(w) >= 0) return chosen.indexOf(w) >= 0 || w === (panggilan && panggilan.ibu || "ibu");
        if (["ayah", "abah", "papa"].indexOf(w) >= 0) return chosen.indexOf(w) >= 0 || w === (panggilan && panggilan.ayah || "ayah");
        if (["atuk", "tok"].indexOf(w) >= 0) return w === (panggilan && panggilan.atuk || "atuk");
        if (["nenek", "opah"].indexOf(w) >= 0) return w === (panggilan && panggilan.nenek || "nenek");
        return true;
      });
      /* keep default family list plus chosen labels, drop unused variants */
      const hide = [];
      ["mak", "umi", "bonda"].forEach(w => { if (w !== (panggilan && panggilan.ibu || "ibu")) hide.push(w); });
      ["abah"].forEach(w => { if (w !== (panggilan && panggilan.ayah || "ayah")) hide.push(w); });
      if ((panggilan && panggilan.atuk || "atuk") !== "tok") hide.push("tok");
      if ((panggilan && panggilan.nenek || "nenek") !== "opah") hide.push("opah");
      /* mama and papa stay in the keluarga list; they are also optional panggilan labels */
      words = set.words.filter(w => hide.indexOf(w) < 0).map(w => {
        if (w === "ibu" || w === "ayah" || w === "atuk" || w === "nenek") return K.displayWord(w, panggilan);
        return w;
      });
      /* unique preserve order */
      const seen = {};
      words = words.filter(w => { if (seen[w]) return false; seen[w] = 1; return true; });
    }
    return words;
  };

  K.allTemaWords = function (panggilan) {
    const out = [];
    K.SETS.forEach(s => K.setWords(s.id, panggilan).forEach(w => { if (out.indexOf(w) < 0) out.push(w); }));
    return out;
  };
})(window);

/* Kembara Kata content. DBP spelling. Lowercase reading text. */
(function (g) {
  const K = {};

  K.LAZIM = [
    "saya","ini","itu","dan","ada","di","ke","dia","kita","kami",
    "apa","mana","tidak","mahu","suka","pergi","main","makan",
    "besar","kecil","cantik","rumah","emak","ayah","adik","kakak"
  ];

  K.HATI = [
    "emak","besar","enam","empat","ekor","meja","teh","nenek",
    "bunga","sungai","nyanyi","wang","syukur","khas",
    "bas","teksi","televisyen","van","stesen"
  ];

  /* stage: 1 vowels, 2 early KV, 3 later KV, 4 KV+KV, 5 V+KV,
     6 KVK, 7 KV+KVK, 8 e pepet, 9 digraph/diphthong, 10 three-syllable */
  K.KATA = {
    a:{s:["a"],st:1,e:"🅰️",pic:"huruf"},
    i:{s:["i"],st:1,e:"ℹ️",pic:"huruf"},
    u:{s:["u"],st:1,e:"⛎",pic:"huruf"},
    o:{s:["o"],st:1,e:"⭕",pic:"huruf"},
    mama:{s:["ma","ma"],st:2,e:"👩",pic:"mama"},
    papa:{s:["pa","pa"],st:2,e:"👨",pic:"papa"},
    susu:{s:["su","su"],st:2,e:"🥛",pic:"susu"},
    nasi:{s:["na","si"],st:2,e:"🍚",pic:"nasi"},
    sapu:{s:["sa","pu"],st:2,e:"🧹",pic:"sapu"},
    tali:{s:["ta","li"],st:2,e:"🪢",pic:"tali"},
    kaki:{s:["ka","ki"],st:2,e:"🦶",pic:"kaki"},
    baju:{s:["ba","ju"],st:4,e:"👕",pic:"baju"},
    batu:{s:["ba","tu"],st:2,e:"🪨",pic:"batu"},
    buku:{s:["bu","ku"],st:2,e:"📘",pic:"buku"},
    bola:{s:["bo","la"],st:2,e:"⚽",pic:"bola"},
    mata:{s:["ma","ta"],st:2,e:"👀",pic:"mata"},
    topi:{s:["to","pi"],st:2,e:"🧢",pic:"topi"},
    kuda:{s:["ku","da"],st:2,e:"🐴",pic:"kuda"},
    lori:{s:["lo","ri"],st:4,e:"🚚",pic:"lori"},
    labu:{s:["la","bu"],st:2,e:"🎃",pic:"labu"},
    kopi:{s:["ko","pi"],st:2,e:"☕",pic:"kopi"},
    dadu:{s:["da","du"],st:2,e:"🎲",pic:"dadu"},
    roti:{s:["ro","ti"],st:4,e:"🍞",pic:"roti"},
    gigi:{s:["gi","gi"],st:4,e:"😁",pic:"gigi"},
    jari:{s:["ja","ri"],st:4,e:"👆",pic:"jari"},
    cari:{s:["ca","ri"],st:4,e:"🔎",pic:"cari"},
    hari:{s:["ha","ri"],st:4,e:"🌞",pic:"hari"},
    kayu:{s:["ka","yu"],st:4,e:"🪵",pic:"kayu"},
    ubi:{s:["u","bi"],st:5,e:"🍠",pic:"ubi"},
    ibu:{s:["i","bu"],st:5,e:"👩",pic:"ibu"},
    api:{s:["a","pi"],st:5,e:"🔥",pic:"api"},
    ular:{s:["u","lar"],st:5,e:"🐍",pic:"ular"},
    ali:{s:["a","li"],st:2,e:"🧒",pic:"ali"},
    itu:{s:["i","tu"],st:2,e:"👉",pic:"itu"},
    bas:{s:["bas"],st:6,e:"🚌",pic:"bas"},
    van:{s:["van"],st:6,e:"🚐",pic:"van"},
    bot:{s:["bot"],st:6,e:"🚤",pic:"bot"},
    beg:{s:["beg"],st:6,e:"👜",pic:"beg"},
    cat:{s:["cat"],st:6,e:"🐱",pic:"cat"},
    jam:{s:["jam"],st:6,e:"🕒",pic:"jam"},
    mop:{s:["mop"],st:6,e:"🧽",pic:"mop"},
    tin:{s:["tin"],st:6,e:"🥫",pic:"tin"},
    makan:{s:["ma","kan"],st:7,e:"🍽️",pic:"makan"},
    sudah:{s:["su","dah"],st:7,e:"✅",pic:"sudah"},
    lampu:{s:["lam","pu"],st:7,e:"💡",pic:"lampu"},
    kapal:{s:["ka","pal"],st:7,e:"🚢",pic:"kapal"},
    rumah:{s:["ru","mah"],st:7,e:"🏠",pic:"rumah"},
    ayam:{s:["a","yam"],st:7,e:"🐔",pic:"ayam"},
    ikan:{s:["i","kan"],st:7,e:"🐟",pic:"ikan"},
    pokok:{s:["po","kok"],st:7,e:"🌳",pic:"pokok"},
    pasir:{s:["pa","sir"],st:7,e:"🏖️",pic:"pasir"},
    emak:{s:["e","mak"],st:8,e:"👩",pic:"emak",eJenis:"pepet"},
    besar:{s:["be","sar"],st:8,e:"🐘",pic:"besar",eJenis:"pepet"},
    enam:{s:["e","nam"],st:8,e:"6️⃣",pic:"enam",eJenis:"pepet"},
    empat:{s:["em","pat"],st:8,e:"4️⃣",pic:"empat",eJenis:"pepet"},
    nenek:{s:["ne","nek"],st:8,e:"👵",pic:"nenek",eJenis:"pepet"},
    ekor:{s:["e","kor"],st:8,e:"🦎",pic:"ekor",eJenis:"taling"},
    meja:{s:["me","ja"],st:8,e:"🪑",pic:"meja",eJenis:"taling"},
    teh:{s:["teh"],st:8,e:"🍵",pic:"teh",eJenis:"taling"},
    epal:{s:["e","pal"],st:8,e:"🍎",pic:"epal",eJenis:"taling"},
    bunga:{s:["bu","nga"],st:9,e:"🌸",pic:"bunga"},
    sungai:{s:["su","ngai"],st:9,e:"🏞️",pic:"sungai"},
    nyanyi:{s:["nya","nyi"],st:9,e:"🎤",pic:"nyanyi"},
    wang:{s:["wang"],st:9,e:"💵",pic:"wang"},
    pandai:{s:["pan","dai"],st:9,e:"🌟",pic:"pandai"},
    pulau:{s:["pu","lau"],st:9,e:"🏝️",pic:"pulau"},
    amboi:{s:["am","boi"],st:9,e:"😮",pic:"amboi"},
    syukur:{s:["syu","kur"],st:9,e:"🤲",pic:"syukur"},
    khas:{s:["khas"],st:9,e:"⭐",pic:"khas"},
    kereta:{s:["ke","re","ta"],st:10,e:"🚗",pic:"kereta"},
    basikal:{s:["ba","si","kal"],st:10,e:"🚲",pic:"basikal"},
    sekolah:{s:["se","ko","lah"],st:10,e:"🏫",pic:"sekolah"},
    kelapa:{s:["ke","la","pa"],st:10,e:"🥥",pic:"kelapa"},
    keluarga:{s:["ke","lu","ar","ga"],st:10,e:"👪",pic:"keluarga"},
    selipar:{s:["se","li","par"],st:10,e:"🩴",pic:"selipar"},
    teksi:{s:["tek","si"],st:10,e:"🚕",pic:"teksi"},
    televisyen:{s:["te","le","vi","syen"],st:10,e:"📺",pic:"televisyen"},
    saya:{s:["sa","ya"],st:3,e:"🙋",pic:"saya"},
    dia:{s:["di","a"],st:5,e:"🧒",pic:"dia"},
    kita:{s:["ki","ta"],st:4,e:"👫",pic:"kita"},
    kami:{s:["ka","mi"],st:4,e:"👨‍👩‍👧",pic:"kami"},
    apa:{s:["a","pa"],st:5,e:"❓",pic:"apa"},
    mana:{s:["ma","na"],st:4,e:"❔",pic:"mana"},
    suka:{s:["su","ka"],st:4,e:"💛",pic:"suka"},
    ayah:{s:["a","yah"],st:7,e:"👨",pic:"ayah"},
    adik:{s:["a","dik"],st:7,e:"👶",pic:"adik"},
    kakak:{s:["ka","kak"],st:7,e:"👧",pic:"kakak"},
    kecil:{s:["ke","cil"],st:8,e:"🐭",pic:"kecil"},
    cantik:{s:["can","tik"],st:7,e:"🌺",pic:"cantik"},
    mahu:{s:["ma","hu"],st:4,e:"🤲",pic:"mahu"},
    main:{s:["main"],st:9,e:"🧸",pic:"main"},
    pergi:{s:["per","gi"],st:7,e:"🚶",pic:"pergi"},
    tidak:{s:["ti","dak"],st:7,e:"🙅",pic:"tidak"},
    dan:{s:["dan"],st:6,e:"➕",pic:"dan"},
    di:{s:["di"],st:2,e:"📍",pic:"di"},
    ke:{s:["ke"],st:8,e:"➡️",pic:"ke"},
    siti:{s:["si","ti"],st:2,e:"👧",pic:"siti"},
    ada:{s:["a","da"],st:2,e:"📦",pic:"ada"},
    ini:{s:["i","ni"],st:2,e:"👇",pic:"ini"},
    abu:{s:["a","bu"],st:5,e:"👦",pic:"abu"},
    kampung:{s:["kam","pung"],st:9,e:"🏡",pic:"kampung"},
    pasar:{s:["pa","sar"],st:7,e:"🏪",pic:"pasar"},
    pantai:{s:["pan","tai"],st:9,e:"🌊",pic:"pantai"},
    hutan:{s:["hu","tan"],st:7,e:"🌲",pic:"hutan"},
    bandar:{s:["ban","dar"],st:7,e:"🏙️",pic:"bandar"}
  };

  K.VOKAL = ["a","i","u","o"];
  K.KV_AWAL = ["m","s","b","t","p","k","l","n","d"];
  K.KV_KEMUDIAN = ["g","r","j","c","h","w","y"];
  K.DIGRAF = ["ng","ny","sy","kh"];

  K.sukuKV = function (konsonan, vokal) {
    const out = [];
    konsonan.forEach(k => (vokal || K.VOKAL).forEach(v => out.push(k + v)));
    return out;
  };

  K.kataPada = function (maxStage) {
    return Object.keys(K.KATA).filter(w => K.KATA[w].st <= maxStage && w.length > 1);
  };

  K.kataBergambar = function (maxStage) {
    return K.kataPada(maxStage).filter(w => {
      const p = K.KATA[w].pic;
      return p && p !== "huruf" && !["ini","itu","ada","apa","mana","suka","di","ke","dan","tidak","mahu","sudah","cari","hari","saya","dia","kita","kami","pandai","amboi","syukur","khas","main"].includes(w);
    });
  };

  K.WILAYAH = [
    { id:"kampung", nama:"kampung", kawan:"kucing", warna:"#f3c9a4", langit:"#fde8d0" },
    { id:"pasar", nama:"pasar", kawan:"ayam", warna:"#f0d56a", langit:"#fff3c4" },
    { id:"pantai", nama:"pantai", kawan:"penyu", warna:"#8ecae6", langit:"#d7f1fb" },
    { id:"hutan", nama:"hutan", kawan:"tupai", warna:"#95c48a", langit:"#def0d6" },
    { id:"bandar", nama:"bandar", kawan:"pipit", warna:"#c3b1e1", langit:"#ece4f8" }
  ];

  /* Linear map. type: lesson | ulang | cerita */
  K.NOD = [
    { id:"n1", w:"kampung", type:"lesson", tajuk:"vokal a i u o", stage:1, items:"vokal" },
    { id:"n2", w:"kampung", type:"lesson", tajuk:"suku kata ma sa ba ta", stage:2, items:"kv-awal-1" },
    { id:"n3", w:"kampung", type:"lesson", tajuk:"suku kata pa ka la na da", stage:2, items:"kv-awal-2" },
    { id:"n4", w:"kampung", type:"ulang", tajuk:"ulang kaji kampung", stage:2, items:"ulang-2" },
    { id:"n5", w:"kampung", type:"lesson", tajuk:"bola buku batu", stage:2, items:"kvkv-awal" },
    { id:"n5b", w:"kampung", type:"cerita", tajuk:"cerita kampung", stage:2, cerita:"kampung" },

    { id:"n6", w:"pasar", type:"lesson", tajuk:"suku kata ga ra ja ca", stage:3, items:"kv-kemudian-1" },
    { id:"n7", w:"pasar", type:"lesson", tajuk:"suku kata ha wa ya", stage:3, items:"kv-kemudian-2" },
    { id:"n8", w:"pasar", type:"ulang", tajuk:"ulang kaji suku kata", stage:3, items:"ulang-3" },
    { id:"n9", w:"pasar", type:"lesson", tajuk:"dua suku kata", stage:4, items:"kvkv" },
    { id:"n10", w:"pasar", type:"cerita", tajuk:"cerita pasar", stage:4, cerita:"pasar" },

    { id:"n11", w:"pantai", type:"lesson", tajuk:"ibu ubi api", stage:5, items:"vkv" },
    { id:"n12", w:"pantai", type:"ulang", tajuk:"ulang kaji pantai", stage:5, items:"ulang-5" },
    { id:"n13", w:"pantai", type:"lesson", tajuk:"bas van bot", stage:6, items:"kvk" },
    { id:"n14", w:"pantai", type:"lesson", tajuk:"makan lampu kapal", stage:7, items:"kvkvk" },
    { id:"n15", w:"pantai", type:"cerita", tajuk:"cerita pantai", stage:7, cerita:"pantai" },

    { id:"n16", w:"hutan", type:"ulang", tajuk:"ulang kaji hutan", stage:7, items:"ulang-7" },
    { id:"n17", w:"hutan", type:"lesson", tajuk:"e pepet", stage:8, items:"pepet" },
    { id:"n18", w:"hutan", type:"lesson", tajuk:"pepet dan taling", stage:8, items:"taling" },
    { id:"n19", w:"hutan", type:"lesson", tajuk:"emak besar enam", stage:8, items:"e-kata" },
    { id:"n20", w:"hutan", type:"cerita", tajuk:"cerita hutan", stage:8, cerita:"hutan" },

    { id:"n21", w:"bandar", type:"lesson", tajuk:"ng ny sy kh", stage:9, items:"digraf" },
    { id:"n22", w:"bandar", type:"lesson", tajuk:"ai au oi", stage:9, items:"diftong" },
    { id:"n23", w:"bandar", type:"lesson", tajuk:"tiga suku kata", stage:10, items:"tiga" },
    { id:"n24", w:"bandar", type:"ulang", tajuk:"ulang kaji bandar", stage:10, items:"ulang-10" },
    { id:"n25", w:"bandar", type:"cerita", tajuk:"cerita bandar", stage:10, cerita:"bandar" }
  ];

  K.CERITA = {
    kampung: {
      tajuk: "bola ali",
      bukaStage: 2,
      muka: [
        { ayat: "ini bola.", baru: "bola", pic: "bola" },
        { ayat: "ini buku.", baru: "buku", pic: "buku" },
        { ayat: "ali ada bola.", baru: "ali", pic: "ali" },
        { ayat: "siti ada topi.", baru: "siti", pic: "siti" },
        { ayat: "mama ada susu.", baru: "mama", pic: "mama" },
        { ayat: "papa ada kuda.", baru: "kuda", pic: "kuda" }
      ]
    },
    pasar: {
      tajuk: "baju dan roti",
      bukaStage: 4,
      muka: [
        { ayat: "ini roti.", baru: "roti", pic: "roti" },
        { ayat: "ini baju.", baru: "baju", pic: "baju" },
        { ayat: "ali ada lori.", baru: "lori", pic: "lori" },
        { ayat: "siti ada gigi.", baru: "gigi", pic: "gigi" },
        { ayat: "mama suka kopi.", baru: "suka", pic: "kopi" },
        { ayat: "kami ada roti.", baru: "kami", pic: "roti" }
      ]
    },
    pantai: {
      tajuk: "di tepi air",
      bukaStage: 7,
      muka: [
        { ayat: "ini ibu.", baru: "ibu", pic: "ibu" },
        { ayat: "ibu ada ubi.", baru: "ubi", pic: "ubi" },
        { ayat: "ada api.", baru: "api", pic: "api" },
        { ayat: "ada bot.", baru: "bot", pic: "bot" },
        { ayat: "ada bas.", baru: "bas", pic: "bas" },
        { ayat: "ada van dan kapal.", baru: "kapal", pic: "kapal" }
      ]
    },
    hutan: {
      tajuk: "di hutan",
      bukaStage: 8,
      muka: [
        { ayat: "ini hutan.", baru: "hutan", pic: "hutan" },
        { ayat: "ada pokok.", baru: "pokok", pic: "pokok" },
        { ayat: "emak ada ubi.", baru: "emak", pic: "emak" },
        { ayat: "ali makan nasi.", baru: "makan", pic: "makan" },
        { ayat: "lampu itu besar.", baru: "besar", pic: "besar" },
        { ayat: "nenek ada enam epal.", baru: "epal", pic: "epal" }
      ]
    },
    bandar: {
      tajuk: "di bandar",
      bukaStage: 10,
      muka: [
        { ayat: "ini bandar.", baru: "bandar", pic: "bandar" },
        { ayat: "ada kereta.", baru: "kereta", pic: "kereta" },
        { ayat: "ada basikal.", baru: "basikal", pic: "basikal" },
        { ayat: "ada bas.", baru: "bas", pic: "bas" },
        { ayat: "siti pergi sekolah.", baru: "sekolah", pic: "sekolah" },
        { ayat: "ali pandai. dia suka sekolah.", baru: "pandai", pic: "sekolah" }
      ]
    }
  };

  K.WORDLE = ["ibu","ubi","api","bola","baju","buku","batu","mata","kaki","susu","roti","topi","kuda","lori","mama","papa","nasi","sapu","gigi","labu","kopi","dadu","tali","ular"];

  K.CARI = ["bola","baju","buku","batu","mata","kaki","susu","roti","topi","kuda","lori","nasi","ibu","api","bas","van"];

  K.INGAT = ["bola","baju","buku","batu","mata","kaki","susu","roti","topi","kuda","lori","mama","nasi","sapu","gigi","labu","kopi","dadu","tali","ibu","ubi","api","bas","van"];

  K.UI = {
    tajuk: "kembara kata",
    mula: "mula",
    nama: "nama kamu",
    simpan: "jom",
    bintangHari: "hari ini",
    bintangSemua: "semua",
    bunyikan: "bunyikan",
    eja: "eja",
    cerita: "baca cerita",
    lazim: "perkataan lazim",
    hati: "perkataan hati",
    peta: "kembara peta",
    main: "permainan",
    balik: "balik",
    seterusnya: "seterusnya",
    dengar: "dengar",
    cuba: "cuba lagi",
    bagus: "bagus!",
    jumpa: "jumpa lagi!",
    petunjuk: "petunjuk",
    senyap: "bunyi",
    tetapan: "ibu bapa",
    padam: "padam kemajuan",
    rumah: "skrin utama",
    wordle: "teka kata",
    cariKata: "cari kata",
    ingat: "ingat",
    harian: "teka hari ini",
    kawan: "kawan baharu",
    ulang: "ulang kaji",
    pepet: "e pepet",
    taling: "e taling"
  };

  g.KK = K;
})(window);

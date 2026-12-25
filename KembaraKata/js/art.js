/* Art: /KembaraKata/art/<set>/<word-slug>.png when present, else emoji.
   Badan fallback is a cartoon child, never a photo. */
(function (g) {
  const cache = {};

  function slot(id, emoji, label, opts) {
    opts = opts || {};
    const wrap = document.createElement("div");
    wrap.className = "art-slot";
    wrap.dataset.art = id || "";
    const img = document.createElement("img");
    img.alt = "";
    img.decoding = "async";
    img.hidden = true;
    const fallback = document.createElement("div");
    fallback.className = "art-fallback";
    fallback.setAttribute("aria-hidden", "true");
    const info = (g.KK && g.KK.KATA && (g.KK.KATA[id] || g.KK.KATA[label])) || {};
    const setName = opts.set || info.set || "";
    const rawSlug = opts.slug || info.slug || (g.KK && g.KK.slug ? g.KK.slug(label || id) : id);
    const wordSlug = (g.KK && g.KK.artSlug) ? g.KK.artSlug(opts.slug || label || id) : rawSlug;
    if (setName === "badan") fallback.innerHTML = badanChild(wordSlug || id);
    else fallback.innerHTML = svgFor(id, emoji, !opts.hideWord);
    wrap.appendChild(img);
    wrap.appendChild(fallback);
    if (setName && wordSlug) {
      img.onload = () => { img.hidden = false; fallback.hidden = true; };
      img.onerror = () => { img.hidden = true; fallback.hidden = false; };
      img.src = "art/" + setName + "/" + wordSlug + ".png";
    } else if (id) {
      loadArtIndex().then(list => {
        const hit = list.indexOf(id + ".webp") >= 0 ? id + ".webp" : (list.indexOf(id + ".svg") >= 0 ? id + ".svg" : "");
        if (!hit) return;
        img.onload = () => { img.hidden = false; fallback.hidden = true; };
        img.src = "img/art/" + hit;
      });
    }
    if (label) wrap.setAttribute("aria-label", label);
    return wrap;
  }

  function svgFor(id, emoji, showWord) {
    const key = (id || "x") + (showWord ? ":w" : ":n");
    if (cache[key]) return cache[key];
    const hue = hash(id || "x") % 360;
    const bg = "hsl(" + hue + " 55% 88%)";
    const ink = "hsl(" + hue + " 35% 32%)";
    const svg = '<svg viewBox="0 0 120 120" class="art-svg" aria-hidden="true">'
      + '<rect x="6" y="6" width="108" height="108" rx="28" fill="' + bg + '"/>'
      + '<circle cx="60" cy="' + (showWord ? 54 : 60) + '" r="28" fill="#fff8ee" opacity=".9"/>'
      + '<text x="60" y="' + (showWord ? 66 : 72) + '" text-anchor="middle" font-size="36">' + (emoji || "⭐") + "</text>"
      + (showWord ? '<text x="60" y="102" text-anchor="middle" font-size="11" fill="' + ink + '" font-family="Andika, sans-serif">' + (id || "") + "</text>" : "")
      + "</svg>";
    cache[key] = svg;
    return svg;
  }

  function badanChild(part) {
    const marks = {
      kepala: [60, 28], rambut: [60, 18], mata: [60, 30], hidung: [60, 34],
      telinga: [42, 32], pipi: [50, 36], mulut: [60, 40], lidah: [60, 42],
      dagu: [60, 46], gigi: [60, 40], leher: [60, 50], bahu: [40, 56],
      dada: [60, 64], perut: [60, 76], tangan: [32, 78], jari: [28, 90],
      kuku: [28, 92], siku: [36, 70], kaki: [52, 108],
    };
    const m = marks[part] || [60, 60];
    return '<svg viewBox="0 0 120 120" class="art-svg" aria-hidden="true">'
      + '<rect x="6" y="6" width="108" height="108" rx="28" fill="#fde8d0"/>'
      + '<circle cx="60" cy="32" r="16" fill="#f3c7a4"/>'
      + '<path d="M44 30c4-14 28-14 32 0" fill="#5a4636"/>'
      + '<circle cx="54" cy="32" r="1.8" fill="#3a4638"/><circle cx="66" cy="32" r="1.8" fill="#3a4638"/>'
      + '<path d="M55 39c3 3 7 3 10 0" stroke="#c27f8b" fill="none" stroke-width="1.6"/>'
      + '<rect x="50" y="48" width="20" height="28" rx="8" fill="#8ecae6"/>'
      + '<rect x="36" y="52" width="12" height="26" rx="6" fill="#f3c7a4"/>'
      + '<rect x="72" y="52" width="12" height="26" rx="6" fill="#f3c7a4"/>'
      + '<rect x="50" y="76" width="8" height="26" rx="4" fill="#f3c7a4"/>'
      + '<rect x="62" y="76" width="8" height="26" rx="4" fill="#f3c7a4"/>'
      + '<circle cx="' + m[0] + '" cy="' + m[1] + '" r="7" fill="none" stroke="#e07a6a" stroke-width="3"/>'
      + "</svg>";
  }

  let artIndexPromise = null;
  function loadArtIndex() {
    if (!artIndexPromise) {
      artIndexPromise = fetch("img/art/index.json").then(r => r.ok ? r.json() : []).catch(() => []);
    }
    return artIndexPromise;
  }

  function hash(s) {
    let h = 0;
    for (let i = 0; i < String(s).length; i++) h = (h * 31 + String(s).charCodeAt(i)) | 0;
    return Math.abs(h);
  }

  function scene(kind) {
    const scenes = {
      kampung: sceneKampung(),
      pasar: scenePasar(),
      pantai: scenePantai(),
      hutan: sceneHutan(),
      bandar: sceneBandar()
    };
    return scenes[kind] || scenes.kampung;
  }

  function sceneKampung() {
    return '<svg viewBox="0 0 320 180" class="scene" aria-hidden="true"><rect width="320" height="180" fill="#fde8d0"/><ellipse cx="160" cy="168" rx="180" ry="28" fill="#cfe3a8"/><rect x="40" y="78" width="90" height="62" rx="6" fill="#e8b089"/><polygon points="36,80 85,42 134,80" fill="#d4785a"/><rect x="72" y="104" width="22" height="36" fill="#8a5a3a"/><circle cx="230" cy="70" r="22" fill="#f6d36a"/><rect x="200" y="108" width="70" height="28" rx="8" fill="#e07a6a"/><circle cx="214" cy="138" r="8" fill="#3d4a3a"/><circle cx="256" cy="138" r="8" fill="#3d4a3a"/></svg>';
  }
  function scenePasar() {
    return '<svg viewBox="0 0 320 180" class="scene" aria-hidden="true"><rect width="320" height="180" fill="#fff3c4"/><rect x="30" y="70" width="260" height="80" rx="10" fill="#f0d56a"/><rect x="50" y="88" width="50" height="40" rx="6" fill="#fff8ee"/><rect x="120" y="88" width="50" height="40" rx="6" fill="#fff8ee"/><rect x="190" y="88" width="50" height="40" rx="6" fill="#fff8ee"/><circle cx="75" cy="108" r="12" fill="#e07a6a"/><circle cx="145" cy="108" r="12" fill="#7cbc6a"/><circle cx="215" cy="108" r="12" fill="#e8b089"/></svg>';
  }
  function scenePantai() {
    return '<svg viewBox="0 0 320 180" class="scene" aria-hidden="true"><rect width="320" height="180" fill="#d7f1fb"/><rect y="110" width="320" height="70" fill="#8ecae6"/><ellipse cx="160" cy="150" rx="200" ry="24" fill="#f3e0b0"/><circle cx="250" cy="48" r="20" fill="#f6d36a"/><rect x="70" y="96" width="70" height="22" rx="8" fill="#e07a6a"/><polygon points="140,96 168,78 168,118" fill="#fff8ee"/></svg>';
  }
  function sceneHutan() {
    return '<svg viewBox="0 0 320 180" class="scene" aria-hidden="true"><rect width="320" height="180" fill="#def0d6"/><ellipse cx="160" cy="168" rx="180" ry="26" fill="#95c48a"/><polygon points="70,140 100,60 130,140" fill="#5e9a58"/><polygon points="130,140 170,48 210,140" fill="#4d8a4a"/><polygon points="200,140 236,70 272,140" fill="#5e9a58"/><rect x="94" y="132" width="12" height="22" fill="#8a5a3a"/><rect x="164" y="128" width="12" height="26" fill="#8a5a3a"/></svg>';
  }
  function sceneBandar() {
    return '<svg viewBox="0 0 320 180" class="scene" aria-hidden="true"><rect width="320" height="180" fill="#ece4f8"/><rect x="40" y="70" width="50" height="90" fill="#c3b1e1"/><rect x="100" y="48" width="60" height="112" fill="#a894d4"/><rect x="174" y="80" width="46" height="80" fill="#c3b1e1"/><rect x="232" y="60" width="50" height="100" fill="#b7a3dc"/><rect x="20" y="150" width="280" height="16" fill="#8d8aa3"/><rect x="70" y="128" width="54" height="22" rx="6" fill="#e07a6a"/></svg>';
  }

  g.KKArt = { slot, scene, svgFor, badanChild };
})(window);

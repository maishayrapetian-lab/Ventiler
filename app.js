"use strict";

const PDFJS_WORKER = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

const $ = (id) => document.getElementById(id);
const vyGalleri = $("vy-galleri");
const vyVisare = $("vy-visare");

let ventiler = [];
let kv = {}; // { <id>: { granskad, kalla, notering, tabeller: [...] } }
let kategori = "alla"; // vald flik, behålls när man går tillbaka från visaren
let marke = "alla"; // vald märkesflik, behålls på samma sätt som kategori
let farg = "alla"; // vald hattfärg, behålls på samma sätt som märke
let hattfarg = {}; // { <id>: { farger: [...], sakerhet, kalla, kommentar } }
let sok = ""; // söktext, sparas i sessionStorage som filtren
let sokindex = {}; // { <id>: { prim: [...], sek: [...] } } normaliserade söktexter, byggs vid start
let galleriScroll = 0;
let franGalleri = false; // true om vi navigerade till visaren från galleriet inne i appen
let meddelande = ""; // engångsmeddelande överst i galleriet (t.ex. okänt ventil-id)

// ---- Sparat filter (sessionStorage – gäller bara tills fliken stängs) ----

const KATEGORIER = ["alla", "radiator", "regler", "tryckoberoende"];

// Hattfärger: ordning = ordningen i färgraden. Namnet visas alltid bredvid pricken.
const FARGER = {
  vit: "#ffffff",
  grå: "#9a9aa0",
  svart: "#1d1d1f",
  röd: "#d1242f",
  orange: "#f08c00",
  gul: "#ffd43b",
  grön: "#2f9e44",
  blå: "#1f6feb",
  brun: "#8b5a2b",
};

function sparaTillstand() {
  try {
    sessionStorage.setItem("ventiler.kategori", kategori);
    sessionStorage.setItem("ventiler.marke", marke);
    sessionStorage.setItem("ventiler.farg", farg);
    sessionStorage.setItem("ventiler.sok", sok);
    sessionStorage.setItem("ventiler.scroll", String(Math.round(galleriScroll)));
  } catch (err) { /* sessionStorage kan vara avstängt */ }
}

function lasTillstand() {
  try {
    const k = sessionStorage.getItem("ventiler.kategori");
    if (KATEGORIER.includes(k)) kategori = k;
    const m = sessionStorage.getItem("ventiler.marke");
    if (m) marke = m; // ogiltigt märke faller tillbaka till "alla" i ritaMarken()
    const f = sessionStorage.getItem("ventiler.farg");
    if (f) farg = f; // ogiltig färg faller tillbaka till "alla" i ritaFarger()
    const t = sessionStorage.getItem("ventiler.sok");
    if (t) sok = t;
    const s = Number(sessionStorage.getItem("ventiler.scroll"));
    if (Number.isFinite(s) && s > 0) galleriScroll = s;
  } catch (err) { /* sessionStorage kan vara avstängt */ }
}

// Spara galleriets scrollposition när sidan lämnas (bara om galleriet är synligt).
window.addEventListener("pagehide", () => {
  if (!vyGalleri.hidden) galleriScroll = window.scrollY;
  sparaTillstand();
});

function el(tag, klass, text) {
  const e = document.createElement(tag);
  if (klass) e.className = klass;
  if (text !== undefined) e.textContent = text;
  return e;
}

// ---- Galleri ----

function titel(v) {
  return `${v.fabrikat} – ${v.modell}`;
}

// Märkesgrupp av fabrikat – all mappning på ett ställe; nya märken fungerar automatiskt.
function markesgrupp(fabrikat) {
  const f = String(fabrikat || "").trim();
  if (/^IMI/i.test(f)) return "IMI";
  if (/MMA|Purmo/i.test(f)) return "MMA/Purmo";
  return f;
}

function ritaMarken() {
  const iKategori = ventiler.filter((v) => kategori === "alla" || v.kategori === kategori);
  const grupper = [...new Set(iKategori.map((v) => markesgrupp(v.fabrikat)))]
    .sort((a, b) => a.localeCompare(b, "sv"));
  if (marke !== "alla" && !grupper.includes(marke)) marke = "alla";
  const nav = $("marken");
  nav.replaceChildren();
  for (const g of ["alla", ...grupper]) {
    const knapp = el("button", "", g === "alla" ? "Alla märken" : g);
    knapp.type = "button";
    knapp.dataset.marke = g;
    knapp.setAttribute("aria-pressed", String(g === marke));
    nav.append(knapp);
  }
}

// Kända hattfärger för en ventil (bara färgord vi har en kod för); tom lista = okänd.
function hattfarger(v) {
  const d = hattfarg[v.id];
  if (!d || !Array.isArray(d.farger)) return [];
  return d.farger.filter((f) => Object.prototype.hasOwnProperty.call(FARGER, f));
}

function versal(ord) {
  return ord.charAt(0).toUpperCase() + ord.slice(1);
}

// Prick + namn; färgen är aldrig enda informationsbäraren.
function fargEtikett(f) {
  const e = el("span", "hatt-farg");
  const prick = el("span", `prick${f === "vit" || f === "svart" ? " stark" : ""}`);
  prick.style.background = FARGER[f];
  prick.setAttribute("aria-hidden", "true");
  e.append(prick, versal(f));
  return e;
}

function urval() {
  return ventiler.filter((v) =>
    (kategori === "alla" || v.kategori === kategori) &&
    (marke === "alla" || markesgrupp(v.fabrikat) === marke));
}

function ritaFarger() {
  const forekommer = new Set(urval().flatMap(hattfarger));
  if (farg !== "alla" && !forekommer.has(farg)) {
    farg = "alla";
    sparaTillstand();
  }
  const nav = $("farger");
  nav.replaceChildren();
  nav.hidden = forekommer.size === 0;
  if (nav.hidden) return;
  for (const f of ["alla", ...Object.keys(FARGER).filter((k) => forekommer.has(k))]) {
    const knapp = el("button");
    knapp.type = "button";
    knapp.dataset.farg = f;
    knapp.setAttribute("aria-pressed", String(f === farg));
    if (f === "alla") knapp.textContent = "Alla färger";
    else knapp.append(fargEtikett(f));
    nav.append(knapp);
  }
}

// ---- Sök (B-57) ----

// Gemener och bara bokstäver/siffror kvar (å, ä, ö behålls): "RA-N" blir "ran", "V-exact" blir "vexact".
function normalisera(text) {
  return String(text === undefined || text === null ? "" : text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "");
}

// Primärtext = fabrikat + modell (+ id). Sekundärtext = källa/notering/rubriker i kv.json och hattfarg.json.
function byggSokindex() {
  sokindex = {};
  for (const v of ventiler) {
    const sek = [];
    const celler = [];
    const k = kv[v.id];
    if (k) {
      sek.push(k.kalla, k.notering);
      for (const t of Array.isArray(k.tabeller) ? k.tabeller : []) {
        sek.push(t.rubrik);
        if (Array.isArray(t.kolumner)) sek.push(...t.kolumner);
        // Celler räknas bara för långa sökord (regel b, t.ex. RSK-nummer) så korta tal inte ger brus.
        for (const r of Array.isArray(t.rader) ? t.rader : []) {
          if (Array.isArray(r)) celler.push(...r);
        }
      }
    }
    const h = hattfarg[v.id];
    if (h) sek.push(h.kalla, h.kommentar);
    // Sekundärtext: ord delas på blanksteg och , ; : ( ) / ' " ” (inte på - eller .) och normaliseras;
    // hela fälten sparas också normaliserade för långa sökord (t.ex. RSK-nummer skrivna med mellanslag).
    const sekOrd = [];
    const sekHela = [];
    for (const t of sek) {
      if (!t) continue;
      for (const o of String(t).split(/[\s,;:()\/'"”]+/)) {
        const n = normalisera(o);
        if (n) sekOrd.push(n);
      }
      const h = normalisera(t);
      if (h) sekHela.push(h);
    }
    for (const c of celler) {
      const h = normalisera(c);
      if (h) sekHela.push(h);
    }
    sokindex[v.id] = {
      prim: [normalisera(`${v.fabrikat} ${v.modell}`), normalisera(v.id)],
      sekOrd,
      sekHela,
    };
  }
}

// Söktexten som lista av normaliserade ord; tom lista = ingen sökning.
function sokord() {
  return sok.split(/\s+/).map(normalisera).filter(Boolean);
}

// 0 = ingen träff, 1 = primärträff (fabrikat/modell), 2 = noteringsträff.
function traffTyp(v, ord) {
  const idx = sokindex[v.id];
  if (!idx) return 0;
  const iPrim = (o) => idx.prim.some((t) => t.includes(o));
  if (ord.every(iPrim)) return 1;
  const iSek = (o) => idx.sekOrd.some((w) => w.startsWith(o)) ||
    (o.length >= 6 && idx.sekHela.some((t) => t.includes(o)));
  const iNagon = (o) => iPrim(o) || iSek(o);
  return ord.every(iNagon) ? 2 : 0;
}

function skapaKort(v, notering) {
  const kort = el("button", "kort");
  kort.type = "button";
  const forsta = v.bilder && v.bilder[0];
  if (forsta) {
    const bild = el("img");
    bild.src = forsta;
    bild.alt = titel(v);
    bild.loading = "lazy";
    kort.append(bild);
  } else {
    kort.append(el("div", "bildplats", "Bild saknas"));
  }
  kort.append(el("span", "", titel(v)));
  const farger = hattfarger(v);
  if (farger.length) {
    const rad = el("div", "hatt-rad");
    for (const f of farger) rad.append(fargEtikett(f));
    kort.append(rad);
  }
  if (notering) kort.append(el("div", "liten traff", "Träff i notering"));
  kort.addEventListener("click", () => {
    galleriScroll = window.scrollY;
    franGalleri = true;
    meddelande = "";
    sparaTillstand();
    location.hash = `#ventil/${encodeURIComponent(v.id)}`;
  });
  return kort;
}

function ritaGalleri() {
  ritaMarken();
  ritaFarger();
  const ord = sokord();
  const traff = {};
  let lista = urval();
  if (ord.length) {
    lista = lista.filter((v) => {
      traff[v.id] = traffTyp(v, ord);
      return traff[v.id] > 0;
    });
  }
  // Primärträffar före noteringsträffar; övrig ordning = ventiler.json.
  const sortera = (arr) => (ord.length
    ? arr.filter((v) => traff[v.id] === 1).concat(arr.filter((v) => traff[v.id] === 2))
    : arr);
  let kanda = lista;
  let okanda = [];
  if (farg !== "alla") {
    kanda = lista.filter((v) => hattfarger(v).includes(farg));
    okanda = lista.filter((v) => hattfarger(v).length === 0);
  }
  kanda = sortera(kanda);
  okanda = sortera(okanda);
  const galleri = $("galleri");
  galleri.replaceChildren();
  for (const v of kanda) galleri.append(skapaKort(v, traff[v.id] === 2));
  if (okanda.length) {
    galleri.append(el("h2", "galleri-rubrik", "Färg okänd – kan också vara rätt"));
    for (const v of okanda) galleri.append(skapaKort(v, traff[v.id] === 2));
  }
  const antal = kanda.length + okanda.length;
  const status = $("status");
  status.hidden = !meddelande && antal > 0;
  if (meddelande) status.textContent = meddelande;
  else if (!antal && ord.length) {
    const iAlla = ventiler.filter((v) => traffTyp(v, ord) > 0).length;
    if (iAlla) {
      status.textContent = "Inga träffar med valda filter.";
      const knapp = el("button", "", `Visa ${iAlla} ${iAlla === 1 ? "träff" : "träffar"} i alla`);
      knapp.type = "button";
      knapp.addEventListener("click", () => {
        kategori = "alla";
        marke = "alla";
        farg = "alla";
        galleriScroll = 0;
        sparaTillstand();
        ritaGalleri();
        skrollaTillGalleri();
      });
      status.append(knapp);
    } else {
      status.textContent = `Inga ventiler matchar ”${sok.trim()}”.`;
    }
  } else if (!antal) status.textContent = "Inga ventiler i den här kategorin.";
  for (const knapp of document.querySelectorAll("#flikar button")) {
    knapp.setAttribute("aria-pressed", String(knapp.dataset.kategori === kategori));
  }
  uppdateraFilterknapp();
}

// ---- Sökfält och fast huvud (B-58) ----

const sokFalt = $("sok");
const filterKnapp = $("filterknapp");
const filterPanel = $("filterpanel");
const filterBlock = $("filterblock");
let panelOppen = false;

// Antal filter (kategori/märke/färg) som inte är "alla".
function uppdateraFilterknapp() {
  const n = [kategori, marke, farg].filter((x) => x !== "alla").length;
  filterKnapp.textContent = n ? `Filter (${n})` : "Filter";
  $("sok-rensa").hidden = sok === "";
}

// Flyttar de tre flikraderna mellan sin vanliga plats och panelen; sidscrollen i raderna bevaras.
function flyttaRader(till) {
  const rader = [$("flikar"), $("marken"), $("farger")];
  const scroll = rader.map((r) => r.scrollLeft);
  till.append(...rader);
  rader.forEach((r, i) => { r.scrollLeft = scroll[i]; });
}

function oppnaPanel() {
  if (panelOppen) return;
  panelOppen = true;
  filterBlock.style.minHeight = `${filterBlock.offsetHeight}px`; // håller platsen så att sidan inte hoppar
  flyttaRader(filterPanel);
  filterPanel.hidden = false;
  filterKnapp.setAttribute("aria-expanded", "true");
}

function stangPanel() {
  if (!panelOppen) return;
  panelOppen = false;
  flyttaRader(filterBlock);
  filterBlock.style.minHeight = "";
  filterPanel.hidden = true;
  filterKnapp.setAttribute("aria-expanded", "false");
}

filterKnapp.addEventListener("click", () => {
  if (panelOppen) stangPanel();
  else oppnaPanel();
});

document.addEventListener("click", (e) => {
  if (!panelOppen) return;
  if (e.target.closest && e.target.closest("#filterpanel, #filterknapp")) return;
  stangPanel();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && panelOppen) {
    stangPanel();
    filterKnapp.focus();
  }
});

// Visa knappen "Filter" först när flikraderna har scrollat ut under den fasta raden.
let filterObs = null;
function observeraFilterblock() {
  if (!("IntersectionObserver" in window)) {
    filterKnapp.hidden = false; // utan IntersectionObserver: knappen alltid synlig
    return;
  }
  if (filterObs) filterObs.disconnect();
  const hojd = $("sokrad").offsetHeight;
  filterObs = new IntersectionObserver((poster) => {
    const synlig = poster[poster.length - 1].isIntersecting;
    filterKnapp.hidden = synlig;
    if (synlig) stangPanel(); // tillbaka vid toppen: raderna visas på sin vanliga plats
  }, { rootMargin: `-${hojd}px 0px 0px 0px` });
  filterObs.observe(filterBlock);
}
window.addEventListener("resize", observeraFilterblock);

// Lätt skugga/kantlinje när den fasta raden har "fastnat".
window.addEventListener("scroll", () => {
  $("fast").classList.toggle("fastnat", !vyGalleri.hidden && $("fast").getBoundingClientRect().top < 1);
}, { passive: true });

// Om galleriet är nedscrollat förbi sin början: scrolla så att träfflistan börjar precis under fasta raden.
function skrollaTillGalleri() {
  const mal = document.querySelector("#vy-galleri main").getBoundingClientRect().top + window.scrollY - $("sokrad").offsetHeight;
  if (window.scrollY > mal) window.scrollTo(0, Math.max(0, mal));
}

function andraSok(text) {
  sok = text;
  meddelande = "";
  galleriScroll = 0;
  sparaTillstand();
  ritaGalleri();
  skrollaTillGalleri();
}

sokFalt.addEventListener("input", () => {
  stangPanel();
  andraSok(sokFalt.value);
});
sokFalt.addEventListener("focus", stangPanel);
sokFalt.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && sokFalt.value) {
    sokFalt.value = "";
    andraSok("");
  } else if (e.key === "Enter") {
    sokFalt.blur(); // stänger tangentbordet
  }
});
$("sok-rensa").addEventListener("click", () => {
  sokFalt.value = "";
  andraSok("");
  sokFalt.focus();
});

$("flikar").addEventListener("click", (e) => {
  const knapp = e.target.closest("button[data-kategori]");
  if (!knapp) return;
  kategori = knapp.dataset.kategori;
  meddelande = "";
  galleriScroll = 0;
  sparaTillstand();
  stangPanel();
  ritaGalleri();
  window.scrollTo(0, 0);
});

$("marken").addEventListener("click", (e) => {
  const knapp = e.target.closest("button[data-marke]");
  if (!knapp) return;
  marke = knapp.dataset.marke;
  meddelande = "";
  galleriScroll = 0;
  sparaTillstand();
  const radScroll = $("marken").scrollLeft; // märkesraden behåller sin sidscroll
  const fargScroll = $("farger").scrollLeft;
  stangPanel();
  ritaGalleri();
  $("marken").scrollLeft = radScroll;
  $("farger").scrollLeft = fargScroll;
  window.scrollTo(0, 0);
});

$("farger").addEventListener("click", (e) => {
  const knapp = e.target.closest("button[data-farg]");
  if (!knapp) return;
  farg = knapp.dataset.farg;
  meddelande = "";
  galleriScroll = 0;
  sparaTillstand();
  const radScroll = $("marken").scrollLeft;
  const fargScroll = $("farger").scrollLeft; // färgraden behåller sin sidscroll
  stangPanel();
  ritaGalleri();
  $("marken").scrollLeft = radScroll;
  $("farger").scrollLeft = fargScroll;
  window.scrollTo(0, 0);
});

// ---- Hattfärg i ventilvyn ----

function ritaHatt(v) {
  const sek = $("hatt-sektion");
  sek.replaceChildren();
  const farger = hattfarger(v);
  if (!farger.length) return;
  const rad = el("p", "hatt-vy", "Skyddshatt: ");
  for (const f of farger) rad.append(fargEtikett(f));
  sek.append(rad);
  const d = hattfarg[v.id];
  if (d.kalla) sek.append(el("p", "liten", `Källa: ${d.kalla}`));
  if (d.kommentar) sek.append(el("p", "liten", d.kommentar));
}

// ---- kv-sektion ----

// Textkolumn: kolumn (utom första) där minst hälften av de ifyllda cellerna är längre än 14 tecken.
const TEXT_MINLANGD = 14;
function arTextkolumn(rader, i) {
  const celler = rader.map((r) => r[i]).filter((c) => typeof c === "string" && c.trim() !== "");
  if (!celler.length) return false;
  return celler.filter((c) => c.length > TEXT_MINLANGD).length * 2 >= celler.length;
}

// Flödeskolumner (B-72/B-73): rubrik med l/h eller m³/h men utan "kv" visas som "l/s / l/h".
// Datan behåller bladets enhet; omräkningen sker bara vid visning.
function flodeEnhet(rubrik) {
  if (typeof rubrik !== "string" || /kv/i.test(rubrik)) return null;
  if (/\(l\/h\)/.test(rubrik)) return "l/h";
  if (/\(m(³|3)\/h\)/.test(rubrik)) return "m3/h";
  if (/l\/h|m(³|3)\/h/.test(rubrik)) return rubrik.includes("l/h") ? "l/h" : "m3/h";
  return null;
}

function flodeRubrik(rubrik, enhet) {
  const re = enhet === "l/h" ? /l\/h/ : /m(³|3)\/h/;
  return rubrik.replace(re, "l/s / l/h");
}

function fmtLs(lh) {
  const tusen = Math.round((lh * 1000) / 3600);
  return `${Math.floor(tusen / 1000)},${String(tusen % 1000).padStart(3, "0")}`;
}

function fmtLh(lh) {
  const tiondel = Math.round(lh * 10);
  const heltal = Math.floor(tiondel / 10);
  return tiondel % 10 === 0 ? String(heltal) : `${heltal},${tiondel % 10}`;
}

// Returnerar den omvandlade cellen, eller cellen oförändrad om den inte säkert kan tolkas.
function omvandlaFlodescell(cell, enhet) {
  if (typeof cell !== "string") return cell;
  const m = /^([±<>≈~]?)\s*(\d+(?:,\d+)?)(?:\s*[–-]\s*(\d+(?:,\d+)?))?$/.exec(cell.trim());
  if (!m) return cell;
  const delar = [m[2], m[3]].filter((x) => x !== undefined);
  const lh = delar.map((x) => {
    const v = Number(x.replace(",", "."));
    return enhet === "m3/h" ? Math.round(v * 1000 * 1000) / 1000 : v;
  });
  const sep = m[3] !== undefined ? "–" : "";
  const ls = lh.map(fmtLs).join(sep);
  const lhTxt = enhet === "l/h" ? delar.join(sep) : lh.map(fmtLh).join(sep);
  return `${m[1]}${ls} / ${m[1]}${lhTxt}`;
}

function vaxlaRad(tr) {
  const tbody = tr.parentElement;
  const redanVald = tr.classList.contains("vald");
  for (const r of tbody.querySelectorAll("tr.vald")) r.classList.remove("vald");
  if (!redanVald) tr.classList.add("vald");
}

function ritaKv(v) {
  const sek = $("kv-sektion");
  sek.replaceChildren();
  const data = kv[v.id];
  const tabeller = data && Array.isArray(data.tabeller) ? data.tabeller : [];
  if (!tabeller.length) {
    sek.append(el("p", "kv-saknas", "kv-tabell saknas – läs av i produktbladet nedan."));
    return;
  }
  if (data.granskad !== true) {
    const b = el("div", "varning", "Ej granskad – kontrollera mot produktbladet");
    b.setAttribute("role", "alert");
    sek.append(b);
  }
  for (const t of tabeller) {
    const block = el("div", "kv-block");
    if (t.rubrik) block.append(el("h3", "", t.rubrik));
    const ram = el("div", "tabell-ram");
    const tabell = el("table", "kv-tabell");
    const rader = Array.isArray(t.rader) ? t.rader.filter(Array.isArray) : [];
    const textkol = new Set();
    const antalKol = Math.max(0, ...rader.map((r) => r.length), Array.isArray(t.kolumner) ? t.kolumner.length : 0);
    const flode = new Map();
    if (Array.isArray(t.kolumner)) {
      t.kolumner.forEach((k, i) => {
        const e = flodeEnhet(k);
        if (e) flode.set(i, e);
      });
    }
    for (let i = 1; i < antalKol; i++) if (!flode.has(i) && arTextkolumn(rader, i)) textkol.add(i);
    if (Array.isArray(t.kolumner) && t.kolumner.length) {
      const thead = el("thead");
      const tr = el("tr");
      t.kolumner.forEach((k, i) => {
        const th = el("th", textkol.has(i) ? "text" : "", flode.has(i) ? flodeRubrik(k, flode.get(i)) : k);
        th.scope = "col";
        tr.append(th);
      });
      thead.append(tr);
      tabell.append(thead);
    }
    const tbody = el("tbody");
    for (const rad of rader) {
      const tr = el("tr");
      tr.tabIndex = 0;
      rad.forEach((cell, i) => {
        if (i === 0) {
          const th = el("th", "", flode.has(0) ? omvandlaFlodescell(cell, flode.get(0)) : cell);
          th.scope = "row";
          tr.append(th);
        } else {
          tr.append(el("td", textkol.has(i) ? "text" : "", flode.has(i) ? omvandlaFlodescell(cell, flode.get(i)) : cell));
        }
      });
      tbody.append(tr);
    }
    tbody.addEventListener("click", (e) => {
      const tr = e.target.closest("tr");
      if (tr && tbody.contains(tr)) vaxlaRad(tr);
    });
    tbody.addEventListener("keydown", (e) => {
      if ((e.key !== "Enter" && e.key !== " ") || e.target.tagName !== "TR") return;
      e.preventDefault();
      vaxlaRad(e.target);
    });
    tabell.append(tbody);
    ram.append(tabell);
    block.append(ram);
    sek.append(block);
  }
  if (data.kalla) sek.append(el("p", "liten", `Källa: ${data.kalla}`));
  if (data.notering) sek.append(el("p", "liten", data.notering));
}

// ---- Foton ----

function ritaFoton(v) {
  const sek = $("foton");
  sek.replaceChildren();
  const bilder = v.bilder || [];
  sek.hidden = bilder.length < 2;
  if (bilder.length < 2) return;
  const remsa = el("div", "fotoremsa");
  bilder.forEach((src, i) => {
    const img = el("img");
    img.src = src;
    img.alt = `${titel(v)} (bild ${i + 1})`;
    img.loading = "lazy";
    remsa.append(img);
  });
  sek.append(remsa);
}

// ---- PDF-visare (lazy, sekventiell rendering) ----

let pdfState = null; // { pdf, gen, sidor: [{ruta, n, klar}], obs, bredd, kö, task }

function stoppPdf() {
  if (!pdfState) return;
  const s = pdfState;
  pdfState = null;
  s.gen++;
  if (s.obs) s.obs.disconnect();
  if (s.task) { try { s.task.cancel(); } catch (e) { /* redan klar */ } }
  if (s.pdf) s.pdf.destroy().catch(() => {});
}

async function ritaSida(s, sida) {
  if (pdfState !== s || sida.klar) return;
  const gen = s.gen;
  const page = await s.pdf.getPage(sida.n);
  if (pdfState !== s || gen !== s.gen) return;
  const bredd = $("sidor").clientWidth;
  if (!bredd) return;
  const skala = bredd / page.getViewport({ scale: 1 }).width;
  const vp = page.getViewport({ scale: skala * (window.devicePixelRatio || 1) });
  const canvas = document.createElement("canvas");
  canvas.width = Math.floor(vp.width);
  canvas.height = Math.floor(vp.height);
  const task = page.render({ canvasContext: canvas.getContext("2d"), viewport: vp });
  s.task = task;
  try {
    await task.promise;
  } catch (err) {
    if (err && err.name === "RenderingCancelledException") return;
    throw err;
  } finally {
    if (s.task === task) s.task = null;
  }
  if (pdfState !== s || gen !== s.gen) return;
  sida.ruta.style.aspectRatio = `${canvas.width} / ${canvas.height}`;
  sida.ruta.replaceChildren(canvas);
  sida.klar = true;
}

function observera(s) {
  if (s.obs) s.obs.disconnect();
  s.obs = new IntersectionObserver((poster) => {
    for (const p of poster) {
      if (!p.isIntersecting) continue;
      const sida = s.sidor.find((x) => x.ruta === p.target);
      s.obs.unobserve(p.target);
      if (!sida || sida.klar) continue;
      const gen = s.gen;
      s.kö = s.kö
        .then(() => (gen === s.gen ? ritaSida(s, sida) : undefined))
        .catch((err) => console.error(err));
    }
  }, { rootMargin: "800px 0px" });
  for (const sida of s.sidor) if (!sida.klar) s.obs.observe(sida.ruta);
}

function omRitaPdf() {
  const s = pdfState;
  if (!s || vyVisare.hidden) return;
  const bredd = $("sidor").clientWidth;
  if (!bredd || bredd === s.bredd) return;
  s.bredd = bredd;
  s.gen++; // gör köade renderingar inaktuella
  if (s.task) { try { s.task.cancel(); } catch (e) { /* redan klar */ } }
  for (const sida of s.sidor) {
    sida.klar = false;
    sida.ruta.replaceChildren();
    sida.ruta.style.aspectRatio = s.forhall;
  }
  s.kö = Promise.resolve();
  observera(s);
}

let resizeTimer = 0;
function vidResize() {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(omRitaPdf, 250);
}
window.addEventListener("resize", vidResize);
window.addEventListener("orientationchange", vidResize);

// Giltiga extra dokument för ett kort (B-69): poster med titel och fil som strängar.
function extraDokument(v) {
  if (!Array.isArray(v.dokument)) return [];
  return v.dokument.filter((d) => d && typeof d.titel === "string" && d.titel && typeof d.fil === "string" && d.fil);
}

function ritaDokumentvaljare(v) {
  const val = $("dok-valjare");
  val.replaceChildren();
  const extra = extraDokument(v);
  val.hidden = extra.length === 0;
  if (!extra.length) return;
  const poster = [{ titel: "Produktblad", fil: v.produktblad, namn: "produktbladet" }]
    .concat(extra.map((d) => ({ titel: d.titel, fil: d.fil, namn: d.titel.charAt(0).toLowerCase() + d.titel.slice(1) })));
  const knappar = poster.map((p, i) => {
    const b = el("button", "", p.titel);
    b.type = "button";
    b.setAttribute("aria-pressed", String(i === 0));
    b.addEventListener("click", () => {
      knappar.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      visaPdf(p.fil, p.namn);
    });
    return b;
  });
  val.append(...knappar);
}

async function visaPdf(fil, namn) {
  stoppPdf();
  const sidor = $("sidor");
  const status = $("visare-status");
  sidor.replaceChildren();
  status.className = "";
  if (!fil) {
    status.textContent = "Produktblad saknas";
    status.className = "saknas";
    status.hidden = false;
    $("pdf-lank").parentElement.hidden = true;
    return;
  }
  $("pdf-lank").href = fil;
  $("pdf-lank").parentElement.hidden = false;
  status.textContent = `Laddar ${namn}…`;
  status.hidden = false;

  const s = { pdf: null, gen: 0, sidor: [], obs: null, bredd: sidor.clientWidth, kö: Promise.resolve(), task: null, forhall: "1 / 1.414" };
  pdfState = s;
  try {
    if (!window.pdfjsLib) throw new Error("PDF.js kunde inte laddas");
    pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
    const pdf = await pdfjsLib.getDocument(fil).promise;
    if (pdfState !== s) { pdf.destroy().catch(() => {}); return; }
    s.pdf = pdf;
    const f = await pdf.getPage(1);
    if (pdfState !== s) return;
    const vp = f.getViewport({ scale: 1 });
    s.forhall = `${vp.width} / ${vp.height}`;
    for (let n = 1; n <= pdf.numPages; n++) {
      const ruta = el("div", "pdf-sida");
      ruta.style.aspectRatio = s.forhall;
      sidor.append(ruta);
      s.sidor.push({ ruta, n, klar: false });
    }
    status.hidden = true;
    observera(s);
  } catch (err) {
    if (pdfState !== s) return;
    console.error(err);
    status.className = "fel";
    status.textContent = `Det gick inte att visa ${namn}. Försök igen eller öppna PDF:en i en ny flik.`;
    status.hidden = false;
  }
}

function visaVentil(v) {
  $("visare-titel").textContent = titel(v);
  ritaHatt(v);
  ritaKv(v);
  ritaFoton(v);
  ritaDokumentvaljare(v);
  visaPdf(v.produktblad, "produktbladet");
}

// ---- Routing via URL-hash ----

function route() {
  const m = location.hash.match(/^#ventil\/(.+)$/);
  const v = m && ventiler.find((x) => x.id === decodeURIComponent(m[1]));
  if (v) {
    meddelande = "";
    stangPanel();
    vyGalleri.hidden = true;
    vyVisare.hidden = false;
    window.scrollTo(0, 0);
    visaVentil(v);
  } else {
    stoppPdf();
    franGalleri = false;
    if (m) {
      // Okänt ventil-id: visa galleriet med förklaring och ta bort den ogiltiga hashen.
      meddelande = "Ventilen hittades inte.";
      history.replaceState(null, "", location.pathname + location.search);
      ritaGalleri();
    }
    vyVisare.hidden = true;
    vyGalleri.hidden = false;
    window.scrollTo(0, galleriScroll);
  }
}

$("tillbaka").addEventListener("click", () => {
  // Bara om vi kom från galleriet inne i appen går vi bak i historiken; annars (direktlänk/omladdning)
  // ersätter vi historikposten så att bakåtgesten inte hamnar på ventilen igen.
  if (franGalleri) history.back();
  else {
    history.replaceState(null, "", location.pathname + location.search);
    route(); // replaceState utlöser inte hashchange
  }
});

window.addEventListener("hashchange", route);

async function hamtaJson(url, krav) {
  try {
    const svar = await fetch(url);
    if (!svar.ok) throw new Error(`${url}: ${svar.status}`);
    return await svar.json();
  } catch (err) {
    if (krav) throw err;
    console.warn(err);
    return null;
  }
}

async function start() {
  try {
    const [lista, kvData, hattData] = await Promise.all([
      hamtaJson("data/ventiler.json", true),
      hamtaJson("data/kv.json", false),
      hamtaJson("data/hattfarg.json", false),
    ]);
    ventiler = lista;
    kv = kvData && typeof kvData === "object" ? kvData : {};
    hattfarg = hattData && typeof hattData === "object" ? hattData : {};
  } catch (err) {
    console.error(err);
    $("status").className = "fel";
    $("status").textContent = "Kunde inte läsa in ventillistan.";
    return;
  }
  lasTillstand();
  byggSokindex();
  sokFalt.value = sok;
  ritaGalleri();
  observeraFilterblock();
  route();
}

start();

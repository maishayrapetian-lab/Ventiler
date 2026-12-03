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
let galleriScroll = 0;
let franGalleri = false; // true om vi navigerade till visaren från galleriet inne i appen
let meddelande = ""; // engångsmeddelande överst i galleriet (t.ex. okänt ventil-id)

// ---- Sparat filter (sessionStorage – gäller bara tills fliken stängs) ----

const KATEGORIER = ["alla", "radiator", "regler"];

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

function skapaKort(v) {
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
  const lista = urval();
  let kanda = lista;
  let okanda = [];
  if (farg !== "alla") {
    kanda = lista.filter((v) => hattfarger(v).includes(farg));
    okanda = lista.filter((v) => hattfarger(v).length === 0);
  }
  const galleri = $("galleri");
  galleri.replaceChildren();
  for (const v of kanda) galleri.append(skapaKort(v));
  if (okanda.length) {
    galleri.append(el("h2", "galleri-rubrik", "Färg okänd – kan också vara rätt"));
    for (const v of okanda) galleri.append(skapaKort(v));
  }
  const antal = kanda.length + okanda.length;
  $("status").hidden = !meddelande && antal > 0;
  if (meddelande) $("status").textContent = meddelande;
  else if (!antal) $("status").textContent = "Inga ventiler i den här kategorin.";
  for (const knapp of document.querySelectorAll("#flikar button")) {
    knapp.setAttribute("aria-pressed", String(knapp.dataset.kategori === kategori));
  }
}

$("flikar").addEventListener("click", (e) => {
  const knapp = e.target.closest("button[data-kategori]");
  if (!knapp) return;
  kategori = knapp.dataset.kategori;
  meddelande = "";
  galleriScroll = 0;
  sparaTillstand();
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
    for (let i = 1; i < antalKol; i++) if (arTextkolumn(rader, i)) textkol.add(i);
    if (Array.isArray(t.kolumner) && t.kolumner.length) {
      const thead = el("thead");
      const tr = el("tr");
      t.kolumner.forEach((k, i) => {
        const th = el("th", textkol.has(i) ? "text" : "", k);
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
          const th = el("th", "", cell);
          th.scope = "row";
          tr.append(th);
        } else {
          tr.append(el("td", textkol.has(i) ? "text" : "", cell));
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

async function visaPdf(v) {
  stoppPdf();
  const sidor = $("sidor");
  const status = $("visare-status");
  sidor.replaceChildren();
  status.className = "";
  if (!v.produktblad) {
    status.textContent = "Produktblad saknas";
    status.className = "saknas";
    status.hidden = false;
    $("pdf-lank").parentElement.hidden = true;
    return;
  }
  $("pdf-lank").href = v.produktblad;
  $("pdf-lank").parentElement.hidden = false;
  status.textContent = "Laddar produktblad…";
  status.hidden = false;

  const s = { pdf: null, gen: 0, sidor: [], obs: null, bredd: sidor.clientWidth, kö: Promise.resolve(), task: null, forhall: "1 / 1.414" };
  pdfState = s;
  try {
    if (!window.pdfjsLib) throw new Error("PDF.js kunde inte laddas");
    pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
    const pdf = await pdfjsLib.getDocument(v.produktblad).promise;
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
    status.textContent = "Det gick inte att visa produktbladet. Försök igen eller öppna PDF:en i en ny flik.";
    status.hidden = false;
  }
}

function visaVentil(v) {
  $("visare-titel").textContent = titel(v);
  ritaHatt(v);
  ritaKv(v);
  ritaFoton(v);
  visaPdf(v);
}

// ---- Routing via URL-hash ----

function route() {
  const m = location.hash.match(/^#ventil\/(.+)$/);
  const v = m && ventiler.find((x) => x.id === decodeURIComponent(m[1]));
  if (v) {
    meddelande = "";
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
  ritaGalleri();
  route();
}

start();

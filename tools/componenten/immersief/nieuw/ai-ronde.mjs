// Sectie AI-ronde (bestaand onderdeel zonder eigen sectie): de geschiedenis van de AI-rondes uit
// apps/web/src/paginas/AiRondesKaart.tsx (opdracht operator 18-11-2026), gebruikt in AiWerkvoorraadPagina.tsx.
// Eén ronde is één handeling (bijvoorbeeld een aantal klaargezette bankboekingen); per actie een status en de
// beoordeling, en terugdraaien per stuk, als zelfgekozen groep of in één keer. Een open actie wordt afgewezen (er was
// niets geboekt, AI-UITVOER-8); een geboekte actie krijgt een tegenboeking via de gewone bankroute (I4); nooit wordt
// een post verwijderd. De teksten komen uit apps/web/src/i18n/nl-ai-werkvoorraad.ts (sleutels aiRonde.*). De bedragen
// zijn die van de bankmutaties uit de rekenkern, niet van het model; de AI noemt geen bedrag en niets boekt zonder
// klik van een mens (CLAUDE.md §0.6 I5, I6). Alle voorbeeldgegevens (relaties, rekeningen, nummers, tijden) zijn verzonnen.
import { variant, staat } from "../runtime.mjs";

const N = "nw-ai-ronde-";
const X = "im-x-ai-ronde-";
let teller = 0;
const uid = (p = N) => `${p}${++teller}`;

// Pictogrammen in de vorm van lucide (History, RotateCcw, Sparkles, ChevronDown, X).
const P = {
  hist: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
  terug: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  ai: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 16v4M17 18h4"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
};
const ic = (k) =>
  `<svg class="${N}ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[k]}</svg>`;

const STANDAARD_REDEN = "Teruggedraaid vanuit de AI-geschiedenis";
// Statuslabel zoals de kaart: geboekt = succes, hulp nodig = aandacht, de rest = info.
const STATUS = { klaar: "Klaar", hulp_nodig: "Hulp nodig", concept: "Concept", geboekt: "Geboekt", afgewezen: "Afgewezen", ingetrokken: "Ingetrokken" };
const TOON = (s) => (s === "geboekt" ? "succes" : s === "hulp_nodig" ? "aandacht" : "info");
const badge = (s) => `<span class="badge badge-${TOON(s)}">${STATUS[s]}</span>`;
const OPEN = ["klaar", "hulp_nodig", "concept"];
const MODEL = "ollama_lokaal · gemma4:e4b";
const geld = (t) => t.replace(/^-/, "&minus;&nbsp;").replace("€ ", "€&nbsp;");

// Verzonnen acties van één ronde. De bedragen zijn die van de bankmutatie (rekenkern), niet van het model.
const A = {
  eneco: { id: "a1", wie: "Eneco", datum: "03-11-2026", bedrag: "-€ 184,20", status: "klaar", rek: "4300", reden: "Maandelijkse termijn, dezelfde rekening als in oktober" },
  kpn: { id: "a2", wie: "KPN", datum: "04-11-2026", bedrag: "-€ 45,99", status: "geboekt", beoordeling: "goedgekeurd", rek: "4310", boeking: "1077", reden: "Vast abonnement" },
  veldhuis: { id: "a3", wie: "Drukkerij Veldhuis", datum: "05-11-2026", bedrag: "-€ 412,00", status: "hulp_nodig", reden: "Twee rekeningen passen; kies zelf" },
  koren: { id: "a4", wie: "Bakkerij De Korenschoof", datum: "06-11-2026", bedrag: "€ 1.234,56", status: "concept", beoordeling: "gewijzigd", rek: "1300", reden: "Betaling van verkoopfactuur 2026-0142" },
  onbekend: { id: "a5", wie: "Onbekende tegenpartij", datum: "07-11-2026", bedrag: "-€ 12,50", status: "afgewezen", beoordeling: "afgewezen", reden: "Geen passende regel gevonden" },
  bol: { id: "a6", wie: "Bol.com", datum: "10-11-2026", bedrag: "-€ 89,95", status: "geboekt", beoordeling: "goedgekeurd", rek: "4500", boeking: "1081", reden: "Kantoorartikelen, zelfde leverancier als eerder" },
};
const RIJEN = [A.eneco, A.kpn, A.veldhuis, A.koren, A.onbekend];
const kanTerug = (a) => !a.terug && (OPEN.includes(a.status) || a.status === "geboekt");

// Eén actie: datum, tegenpartij, bedrag; daaronder status, beoordeling, rekening, model, boeking, reden.
// o.kies = selectievakje tonen (magBoeken en meer dan één terug te draaien), o.knop = knop Terugdraaien tonen (magBoeken).
const rij = (a, o = {}) => {
  const kan = kanTerug(a);
  const kies = o.kies && kan
    ? `<label class="${N}kies"><input type="checkbox" data-ar-kies${o.gekozen?.includes(a.id) ? " checked" : ""} aria-label="Vink ${a.wie} van ${a.datum} voor ${geld(a.bedrag)} aan"></label>`
    : `<span class="${N}kies ${N}kies-leeg" aria-hidden="true"></span>`;
  const knop = o.knop && kan
    ? `<button type="button" class="btn btn-secondary ${N}een" data-ar-een aria-label="Terugdraaien: ${a.wie}">${ic("terug")}Terugdraaien</button>`
    : o.knop ? `<span class="${N}een-leeg"></span>` : "";
  const tb = a.terug ? `teruggedraaid met boeking ${a.terug}` : "";
  return `<li class="${N}rij ${o.klasse || ""}" data-ar-rij data-status="${a.status}" data-wie="${a.wie}" data-bedrag="${a.bedrag}"${kan ? " data-kan" : ""}${a.terug ? " data-terug" : ""}>
${kies}<div class="${N}hoofd"><p class="${N}r1"><span class="${N}datum">${a.datum}</span> · <span class="${N}wie">${a.wie}</span></p>
<p class="${N}meta"><span class="${N}st" data-ar-st>${badge(a.status)}</span>${a.beoordeling ? `<span data-ar-beo>${a.beoordeling}</span>` : ""}${a.rek ? `<span class="mono">${a.rek}</span>` : ""}<span>${MODEL}</span>${a.boeking ? `<span>boeking ${a.boeking}</span>` : ""}<span class="${N}tb" data-ar-tb${a.terug ? "" : " hidden"}>${tb}</span></p>
<p class="${N}reden">${a.reden}</p><p class="${N}stil" data-ar-bundel${a.bundel ? "" : " hidden"}>${a.bundel ? `Onderdeel van één terugdraaiing van ${a.bundel} acties.` : ""}</p>${o.na ? o.na(a) : ""}</div>
<span class="${N}bedrag">${geld(a.bedrag)}</span>${knop}</li>`;
};

const stand = (rs) => {
  // Dezelfde regels als de opslag (ai_actie.rs): open = klaar, hulp nodig of concept; geboekt = geboekt zonder
  // tegenboeking; teruggedraaid = alleen acties met een tegenboeking. Een afgewezen actie telt nergens.
  const open = rs.filter((a) => OPEN.includes(a.status)).length;
  const geb = rs.filter((a) => a.status === "geboekt" && !a.terug).length;
  const t = rs.filter((a) => a.terug).length;
  return `${open} open · ${geb} geboekt · ${t} teruggedraaid`;
};

const bevTekst = (soort, n) =>
  soort === "sel"
    ? n === 1 ? "Dit draait één geselecteerde actie terug. Er wordt niets verwijderd: een open actie wordt afgewezen en een boeking krijgt een tegenboeking." : `Dit draait ${n} geselecteerde acties terug. Er wordt niets verwijderd: open acties worden afgewezen en boekingen krijgen een tegenboeking.`
    : n === 1 ? "Dit draait één actie terug. Er wordt niets verwijderd: een open actie wordt afgewezen en een boeking krijgt een tegenboeking." : `Dit draait ${n} acties terug. Er wordt niets verwijderd: open acties worden afgewezen en boekingen krijgen een tegenboeking.`;

// Het vak met de reden, de bevestiging en de knoppen (alleen bij magBoeken en iets terug te draaien).
const vak = (rs, o = {}) => {
  const id = uid();
  const kan = rs.filter(kanTerug);
  const gek = kan.filter((a) => o.gekozen?.includes(a.id));
  const bev = o.bevestig;
  const n = bev === "sel" ? gek.length : kan.length;
  const namen = gek.map((a) => a.wie).join(", ");
  const lijst = o.bevLijst
    ? `<ul class="${X}bevlijst" data-ar-bevlijst>${(bev === "sel" ? gek : kan).map((a) => `<li><strong>${a.wie}</strong> ${geld(a.bedrag)}: ${a.status === "geboekt" ? `krijgt een tegenboeking; boeking ${a.boeking} blijft staan.` : "wordt afgewezen; er was niets geboekt."}</li>`).join("")}</ul>`
    : "";
  return `<div class="${N}vak" data-ar-vak>
<div class="field"><label class="label" for="${id}">Reden</label><input class="input" id="${id}" type="text" value="${STANDAARD_REDEN}" data-ar-reden></div>
<div class="${N}bev ${o.bevKlasse || ""}" tabindex="-1" role="group" aria-label="Bevestiging" data-ar-bev${bev ? ` data-soort="${bev}"` : " hidden"}>
<p data-ar-bevtekst>${bev ? bevTekst(bev, n) : ""}</p><p class="${N}stil" data-ar-namen${bev === "sel" && gek.length ? "" : " hidden"}>${bev === "sel" ? `Het gaat om: ${namen}.` : ""}</p>${lijst}
<div class="${N}knoppen"><button type="button" class="btn btn-primary" data-ar-ja>${ic("terug")}<span data-ar-jatekst>${bev === "sel" ? "Ja, geselecteerde terugdraaien" : "Ja, alles terugdraaien"}</span></button><button type="button" class="btn btn-secondary" data-ar-nee>Annuleren</button></div></div>
<div class="${N}knoppen" data-ar-knoppen${bev ? " hidden" : ""}>
<button type="button" class="btn btn-primary" data-ar-sel${gek.length ? "" : " hidden"}>${ic("terug")}<span>Terugdraaien (<span data-ar-n>${gek.length}</span>)</span></button>
<button type="button" class="btn ${gek.length ? "btn-secondary" : "btn-primary"}" data-ar-alles>${ic("terug")}<span>Alles terugdraaien (<span data-ar-m>${kan.length}</span>)</span></button>
<span class="${N}stil">Eén handeling: elk open item wordt afgewezen en elk geboekt item krijgt een tegenboeking.</span>
<span class="${N}stil" role="status" aria-live="polite" data-ar-tel>${gek.length === 1 ? "1 actie geselecteerd" : gek.length ? `${gek.length} geselecteerd` : ""}</span></div></div>`;
};

// Het venster "Geschiedenis van de ronde" (in de app een Dialoog; hier in de figuur afgebeeld).
const paneel = (rs, o = {}) => {
  const k = uid();
  const mag = o.mag !== false;
  const teDoen = rs.filter(kanTerug).length;
  const kies = mag && teDoen > 1;
  const melding = o.melding ? `<div class="alert alert-${o.melding[0]}"><strong>${o.melding[1]}</strong></div>` : "";
  return `<div class="${N}w ${o.klasse || ""}" data-ar-w data-volgend="${o.volgend || 1093}">
<section class="${N}venster" aria-labelledby="${k}" data-ar-open>
<div class="${N}vkop"><h4 id="${k}">${ic("hist")}Geschiedenis van de ronde</h4>${o.sluit === false ? "" : `<button type="button" class="${N}x" data-ar-sluit aria-label="Sluiten">${ic("x")}</button>`}</div>
${o.voor || ""}<p class="${N}stil">25-11-2026 09:12 · <span data-ar-stand>${stand(rs)}</span></p>
<div class="${N}melding" tabindex="-1" data-ar-melding>${melding}</div>
${o.uitleg === false ? "" : `<div class="alert alert-info"><strong>Zo werkt terugdraaien</strong><p>De acties van deze ronde horen bij elkaar; u kunt ze per stuk, als zelfgekozen groep of allemaal terugdraaien. Er wordt niets verwijderd: een open actie wordt afgewezen en een geboekte post krijgt een tegenboeking.</p></div>`}
${kies ? `<p class="${N}stil" data-ar-vink>Vink de acties aan die u samen in één handeling wilt terugdraaien.</p>` : ""}
<div class="${N}kopregel" aria-hidden="true"><span></span><span>Actie</span><span>Bedrag</span><span></span></div>
<ul class="${N}acties" aria-label="Acties om terug te draaien">${rs.map((a) => rij(a, { kies, knop: mag, gekozen: o.gekozen, klasse: o.rijKlasse ? o.rijKlasse(a) : "", na: o.na })).join("")}</ul>
${mag && teDoen > 0 && o.vak !== false ? vak(rs, o) : ""}
${o.sluit === false ? "" : `<div class="${N}voet"><button type="button" class="btn btn-secondary" data-ar-sluit>Sluiten</button></div>`}
</section>
<div class="${N}dicht" data-ar-dicht hidden><p class="${N}stil">Het venster is gesloten.</p><button type="button" class="btn btn-secondary" data-ar-heropen>${ic("hist")}Geschiedenis</button></div></div>`;
};

const RONDES = [
  { tijd: "25-11-2026 09:12", soort: "Automatisch", aantal: 5, open: 3, geboekt: 1, terug: 0 },
  { tijd: "24-11-2026 16:40", soort: "Door u gestart", aantal: 2, open: 0, geboekt: 2, terug: 0 },
  { tijd: "21-11-2026 08:05", soort: "Automatisch", aantal: 3, open: 0, geboekt: 2, terug: 1 },
];
// Rondes waarvan de getoonde acties precies de samenvatting vormen (varianten met een deel van de acties).
const R3 = { tijd: "25-11-2026 09:12", soort: "Automatisch", aantal: 3, open: 2, geboekt: 1, terug: 0 };
const R2 = RONDES[1];
const R1 = { tijd: "21-11-2026 08:05", soort: "Automatisch", aantal: 2, open: 0, geboekt: 1, terug: 1 };
const sam = (r) => `${r.aantal} acties · ${r.open} open · ${r.geboekt} geboekt · ${r.terug} teruggedraaid`;
// o.naar = de knop springt naar het venster van de volgende toestand; o.lade = id van de lade die de knop opent.
const rondeRij = (r, o = {}) => `<li class="${N}ronde"><div class="${N}hoofd"><p class="${N}r1">${r.tijd} · ${r.soort}</p><p class="${N}stil">${sam(r)}</p>${r.open ? `<span class="badge badge-info">${r.open} nog open</span>` : ""}</div>
<button type="button" class="btn btn-secondary ${N}gknop"${o.lade ? ` data-ar-lade-open aria-controls="${o.lade}" aria-expanded="${o.open ? "true" : "false"}"` : " data-ar-naar"}>${ic("hist")}Geschiedenis</button></li>`;
const kaart = (inhoud) => `<div class="card compact ${N}kaart"><div class="card-head"><h4>${ic("hist")}Rondes en geschiedenis</h4></div>${inhoud}</div>`;
const UITLEG = `<p class="${N}stil">Elke ronde hoort bij elkaar: de autopilot zet een aantal boekingen klaar en u draait ze per stuk, als zelfgekozen groep of in één keer terug. Een open actie wordt afgewezen; er was niets geboekt. Een geboekte actie krijgt een tegenboeking en wordt nooit verwijderd.</p>`;
const tel = (label, html) => `<div class="${N}tel" role="group" aria-label="${label}"><div class="${N}telbalk" aria-hidden="true"><span>09:41</span><span>AI-werkvoorraad</span></div><div class="${N}telin">${html}</div></div>`;

// ---------- Gedrag (event delegation, alleen binnen de eigen wortel) ----------
function gedrag(X) {
  const Q = (r, s) => r.querySelector(s);
  const QA = (r, s) => Array.from(r.querySelectorAll(s));
  const rijen = (w) => QA(w, "[data-ar-rij]");
  const kan = (w) => rijen(w).filter((r) => r.hasAttribute("data-kan"));
  const gekozen = (w) => kan(w).filter((r) => { const c = Q(r, "[data-ar-kies]"); return c && c.checked; });
  const geld = (t) => t.replace(/^-/, "− ").replace("€ ", "€ ");
  const namen = (l) => { const n = l.map((r) => r.dataset.wie); return n.length > 5 ? `${n.slice(0, 5).join(", ")} en ${n.length - 5} andere` : n.join(", "); };
  const OPEN = ["klaar", "hulp_nodig", "concept"];
  const tekst = (soort, n) => soort === "sel"
    ? (n === 1 ? "Dit draait één geselecteerde actie terug. Er wordt niets verwijderd: een open actie wordt afgewezen en een boeking krijgt een tegenboeking." : `Dit draait ${n} geselecteerde acties terug. Er wordt niets verwijderd: open acties worden afgewezen en boekingen krijgen een tegenboeking.`)
    : (n === 1 ? "Dit draait één actie terug. Er wordt niets verwijderd: een open actie wordt afgewezen en een boeking krijgt een tegenboeking." : `Dit draait ${n} acties terug. Er wordt niets verwijderd: open acties worden afgewezen en boekingen krijgen een tegenboeking.`);
  function stand(w) {
    const s = Q(w, "[data-ar-stand]"); if (!s) return;
    const R = rijen(w);
    // Zoals de opslag: data-terug staat alleen op een geboekte actie met een tegenboeking; afgewezen telt nergens.
    s.textContent = `${R.filter((r) => OPEN.includes(r.dataset.status)).length} open · ${R.filter((r) => r.dataset.status === "geboekt" && !r.hasAttribute("data-terug")).length} geboekt · ${R.filter((r) => r.hasAttribute("data-terug")).length} teruggedraaid`;
  }
  function bij(w) {
    const n = gekozen(w).length, m = kan(w).length;
    const reden = Q(w, "[data-ar-reden]"), leeg = reden ? reden.value.trim() === "" : false;
    const sel = Q(w, "[data-ar-sel]"), al = Q(w, "[data-ar-alles]"), t = Q(w, "[data-ar-tel]");
    if (sel) { sel.hidden = n === 0; Q(sel, "[data-ar-n]").textContent = n; sel.disabled = leeg; }
    if (al) { al.classList.toggle("btn-primary", n === 0); al.classList.toggle("btn-secondary", n > 0); Q(al, "[data-ar-m]").textContent = m; al.disabled = leeg; }
    if (t) t.textContent = n === 1 ? "1 actie geselecteerd" : n ? `${n} geselecteerd` : "";
    const ja = Q(w, "[data-ar-ja]"); if (ja) ja.disabled = leeg;
    if (m <= 1) { QA(w, "[data-ar-kies]").forEach((c) => { c.checked = false; c.closest("label").hidden = true; }); const v = Q(w, "[data-ar-vink]"); if (v) v.hidden = true; }
    const vak = Q(w, "[data-ar-vak]"); if (vak && m === 0) vak.hidden = true;
  }
  function bevestig(w, soort) {
    const bev = Q(w, "[data-ar-bev]"); if (!bev) return;
    const lijst = soort === "sel" ? gekozen(w) : kan(w);
    bev.dataset.soort = soort;
    Q(bev, "[data-ar-bevtekst]").textContent = tekst(soort, lijst.length);
    const nm = Q(bev, "[data-ar-namen]"); nm.hidden = soort !== "sel"; nm.textContent = soort === "sel" ? `Het gaat om: ${namen(lijst)}.` : "";
    Q(bev, "[data-ar-jatekst]").textContent = soort === "sel" ? "Ja, geselecteerde terugdraaien" : "Ja, alles terugdraaien";
    const bl = Q(bev, "[data-ar-bevlijst]");
    if (bl) bl.innerHTML = lijst.map((r) => `<li><strong>${r.dataset.wie}</strong> ${geld(r.dataset.bedrag)}: ${r.dataset.status === "geboekt" ? "krijgt een tegenboeking; de boeking blijft staan." : "wordt afgewezen; er was niets geboekt."}</li>`).join("");
    Q(w, "[data-ar-knoppen]").hidden = true; bev.hidden = false;
    bev.classList.remove(X + "in"); void bev.offsetWidth; bev.classList.add(X + "in");
    bev.focus();
  }
  function sluitBev(w) { const bev = Q(w, "[data-ar-bev]"); if (bev) bev.hidden = true; const k = Q(w, "[data-ar-knoppen]"); if (k) k.hidden = false; }
  function wissel(r, s) {
    const st = Q(r, "[data-ar-st]"), oud = st.firstElementChild, nieuw = document.createElement("span");
    nieuw.className = "badge badge-info"; nieuw.textContent = s;
    r.dataset.status = "afgewezen";
    // Afwijzen zet de beoordeling op afgewezen als er nog geen was (coalesce in ai_actie.rs).
    if (!Q(r, "[data-ar-beo]")) { const b = document.createElement("span"); b.setAttribute("data-ar-beo", ""); b.textContent = "afgewezen"; st.insertAdjacentElement("afterend", b); }
    const w = r.closest("[data-ar-w]");
    if (w.classList.contains(X + "vloei") && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nieuw.classList.add(X + "nieuw"); oud.classList.add(X + "oud"); st.append(nieuw); setTimeout(() => oud.remove(), 220);
    } else oud.replaceWith(nieuw);
  }
  function terug(w, r, bundel) {
    r.removeAttribute("data-kan");
    const c = Q(r, "[data-ar-kies]"); if (c) { c.checked = false; c.closest("label").hidden = true; }
    const b = Q(r, "[data-ar-een]"); if (b) b.hidden = true;
    if (r.dataset.status === "geboekt") {
      r.setAttribute("data-terug", "");
      const nr = Number(w.dataset.volgend || 1093); w.dataset.volgend = String(nr + 1);
      const t = Q(r, "[data-ar-tb]"); t.textContent = `teruggedraaid met boeking ${nr}`; t.hidden = false;
      const tg = Q(r, "[data-ar-tegen]"); if (tg) { Q(tg, "[data-ar-tnr]").textContent = nr; tg.hidden = false; }
    } else wissel(r, "Afgewezen");
    if (bundel > 1) { const p = Q(r, "[data-ar-bundel]"); p.textContent = `Onderdeel van één terugdraaiing van ${bundel} acties.`; p.hidden = false; }
  }
  function meld(w, toon, t) {
    const m = Q(w, "[data-ar-melding]"); if (!m) return;
    m.innerHTML = ""; const d = document.createElement("div"); d.className = `alert alert-${toon}`;
    const s = document.createElement("strong"); s.textContent = t; d.append(s); m.append(d); m.focus();
  }
  function plaats(g) {
    const k = Q(g, "[data-ar-ronde][aria-current]"), mk = Q(g, "[data-ar-mk]");
    if (k && mk) { mk.style.transform = `translateY(${k.offsetTop}px)`; mk.style.height = `${k.offsetHeight}px`; }
  }
  function sluitLade(l) {
    l.hidden = true;
    const o = l.closest("[data-ar-tel]")?.querySelector(`[aria-controls="${l.id}"]`); if (o) { o.setAttribute("aria-expanded", "false"); o.focus(); }
  }
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const l = e.target.closest && e.target.closest("[data-ar-lade]"); if (l && !l.hidden) { e.preventDefault(); sluitLade(l); }
  });
  // De tijdlijn bouwt zich eenmaal op: na het laatste item staat zij stil, ook als de figuur opnieuw in beeld komt.
  document.addEventListener("animationend", (e) => {
    const ol = e.target.parentElement; if (ol && ol.classList.contains(X + "bouw") && e.target === ol.lastElementChild) ol.classList.add(X + "klaar");
  });
  document.addEventListener("change", (e) => { const w = e.target.closest("[data-ar-w]"); if (w && e.target.matches("[data-ar-kies]")) { bij(w); if (!gekozen(w).length && Q(w, "[data-ar-bev]")?.dataset.soort === "sel") sluitBev(w); } });
  document.addEventListener("input", (e) => { const w = e.target.closest("[data-ar-w]"); if (w && e.target.matches("[data-ar-reden]")) bij(w); });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const w = b.closest("[data-ar-w]");
    if (b.matches("[data-ar-ronde]")) {
      const g = b.closest("[data-ar-groep]");
      QA(g, "[data-ar-ronde]").forEach((x) => x.removeAttribute("aria-current"));
      b.setAttribute("aria-current", "true");
      QA(g, "[data-ar-rpaneel]").forEach((p) => { p.hidden = p.id !== b.getAttribute("aria-controls"); });
      plaats(g); return;
    }
    if (b.matches("[data-ar-klap]")) {
      const p = document.getElementById(b.getAttribute("aria-controls")); const open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", String(open)); p.toggleAttribute("data-open", open); return;
    }
    if (b.matches("[data-ar-lade-open]")) {
      const sch = b.closest("[data-ar-tel]"), l = document.getElementById(b.getAttribute("aria-controls"));
      QA(sch, "[data-ar-lade]").forEach((x) => { if (x !== l) x.hidden = true; });
      QA(sch, "[data-ar-lade-open]").forEach((x) => x.setAttribute("aria-expanded", String(x === b)));
      l.hidden = false; Q(l, "h4").focus(); return;
    }
    if (b.matches("[data-ar-lade-dicht]")) return sluitLade(b.closest("[data-ar-lade]"));
    if (b.matches("[data-ar-naar]")) {
      // Toestand 1: naar het venster van de volgende toestand in hetzelfde blok (in de app opent de dialoog).
      const st = b.closest(".state"); let n = st && st.nextElementSibling, doel = null;
      while (n && !doel) { doel = n.querySelector("[data-ar-open]:not([hidden]) h4"); n = n.nextElementSibling; }
      if (doel) { doel.setAttribute("tabindex", "-1"); doel.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); doel.focus({ preventScroll: true }); }
      return;
    }
    if (!w) return;
    if (b.matches("[data-ar-sluit]")) { Q(w, "[data-ar-open]").hidden = true; Q(w, "[data-ar-dicht]").hidden = false; Q(w, "[data-ar-heropen]").focus(); return; }
    if (b.matches("[data-ar-heropen]")) { Q(w, "[data-ar-dicht]").hidden = true; const o = Q(w, "[data-ar-open]"); o.hidden = false; Q(o, "h4").setAttribute("tabindex", "-1"); Q(o, "h4").focus(); return; }
    if (b.matches("[data-ar-sel]")) return bevestig(w, "sel");
    if (b.matches("[data-ar-alles]")) return bevestig(w, "alles");
    if (b.matches("[data-ar-nee]")) { const soort = Q(w, "[data-ar-bev]").dataset.soort; sluitBev(w); Q(w, soort === "sel" ? "[data-ar-sel]" : "[data-ar-alles]")?.focus(); return; }
    if (b.matches("[data-ar-ja]")) {
      const soort = Q(w, "[data-ar-bev]").dataset.soort, lijst = soort === "sel" ? gekozen(w) : kan(w);
      lijst.forEach((r) => terug(w, r, lijst.length));
      sluitBev(w); stand(w); bij(w);
      meld(w, "succes", `${lijst.length} van ${lijst.length} teruggedraaid.`); return;
    }
    if (b.matches("[data-ar-een]")) {
      const r = b.closest("[data-ar-rij]"); terug(w, r, 1); stand(w); bij(w);
      meld(w, "succes", `Teruggedraaid: ${r.dataset.wie}.`);
    }
  });
  const groepen = Array.from(document.querySelectorAll("[data-ar-groep]"));
  groepen.forEach(plaats);
  if (groepen.length && "ResizeObserver" in window) { const ro = new ResizeObserver((l) => l.forEach((x) => plaats(x.target))); groepen.forEach((g) => ro.observe(g)); }
}
export const js = `(() => { (${gedrag.toString()})(${JSON.stringify(X)}); })();`;

export const css = `
.${N}w, .${N}tel, .${N}kaart { container-type: inline-size; min-width: 0; width: 100%; font-size: .9rem; color: var(--on-surface); text-align: left; }
.${N}w [hidden], .${N}tel [hidden], .${N}kaart [hidden] { display: none !important; }
.states > .state:has(.${N}breed), .im-grid > .im-state:has(.${N}breed) { grid-column: 1 / -1; }
.${N}ic { width: 16px; height: 16px; flex: none; }
.${N}stil { margin: 2px 0 0; color: var(--on-surface-variant); font-size: .82rem; overflow-wrap: break-word; }
.${N}venster { display: grid; gap: 10px; padding: 16px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); min-width: 0; }
.${N}vkop { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.${N}vkop h4, .${N}kaart h4 { margin: 0; display: flex; align-items: center; gap: 8px; font-size: 1rem; }
.${N}vkop h4:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; border-radius: 4px; }
.${N}x { flex: none; width: 44px; height: 44px; display: grid; place-items: center; border: 0; border-radius: 8px; background: none; color: var(--on-surface-variant); cursor: pointer; }
.${N}x:hover { background: var(--surface-low); }
.${N}w button:focus-visible, .${N}tel button:focus-visible, .${N}kaart button:focus-visible, .${N}kies input:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${N}melding:focus { outline: none; }
.${N}melding:empty { display: none; }
.${N}acties, .${N}rondes { list-style: none; margin: 0; padding: 0; min-width: 0; }
.${N}rij { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; grid-template-areas: "kies hoofd bedrag" "knop knop knop"; gap: 4px 8px; align-items: start; padding: 10px 0; border-top: 1px solid var(--outline-variant); min-width: 0; }
.${N}rij:first-child { border-top: 0; }
.${N}kies { grid-area: kies; width: 44px; height: 44px; margin: -10px 0 0 -10px; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; }
.${N}kies input { width: 20px; height: 20px; accent-color: var(--primary); cursor: pointer; }
.${N}kies-leeg { display: none; }
.${N}hoofd { grid-area: hoofd; min-width: 0; display: grid; gap: 3px; }
.${N}r1 { margin: 0; font-weight: 600; overflow-wrap: break-word; }
.${N}datum { font-variant-numeric: tabular-nums; font-weight: 400; color: var(--on-surface-variant); }
.${N}meta { margin: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; color: var(--on-surface-variant); font-size: .8rem; }
.${N}st { display: inline-grid; }
.${N}st > * { grid-area: 1 / 1; }
.${N}tb { color: var(--aandacht-tekst); font-weight: 600; }
.${N}reden { margin: 0; color: var(--on-surface-variant); font-size: .82rem; overflow-wrap: break-word; }
.${N}bedrag { grid-area: bedrag; justify-self: end; font-variant-numeric: tabular-nums; font-weight: 600; white-space: nowrap; }
.${N}een, .${N}een-leeg { grid-area: knop; }
.${N}een { width: 100%; }
.${N}kopregel { display: none; }
@container (max-width: 429.98px) {
  .${N}hoofd { display: contents; }
  .${N}kies { grid-area: auto; grid-column: 1; grid-row: 1 / span 3; }
  .${N}hoofd > * { grid-column: 2 / -1; }
  .${N}hoofd > .${N}r1 { grid-column: 2; grid-row: 1; }
  .${N}bedrag { grid-area: auto; grid-column: 3; grid-row: 1; }
  .${N}een, .${N}een-leeg { grid-area: auto; grid-column: 1 / -1; }
  .${N}rij:has(.${N}kies-leeg), .${N}rij:has(.${N}kies[hidden]) { column-gap: 0; }
  .${N}rij:has(.${N}kies-leeg) .${N}bedrag, .${N}rij:has(.${N}kies[hidden]) .${N}bedrag { padding-left: 8px; }
}
.${N}vak { display: grid; gap: 10px; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 8px; min-width: 0; }
.${N}bev { display: grid; gap: 8px; }
.${N}bev:focus { outline: none; }
.${N}bev p { margin: 0; }
.${N}knoppen { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.${N}knoppen > .btn { flex: 1 1 100%; }
.${N}voet { display: flex; justify-content: flex-end; }
.${N}voet .btn { flex: 1 1 100%; }
.${N}dicht { display: grid; gap: 8px; justify-items: start; padding: 16px; border: 1px dashed var(--outline-variant); border-radius: 12px; }
@container (max-width: 299.98px) {
  .${N}hoofd > .${N}r1 { grid-column: 2 / -1; }
  .${N}bedrag { grid-column: 2 / -1; grid-row: 2; justify-self: start; padding-left: 0 !important; }
  .${N}hoofd > :not(.${N}r1) { order: 1; }
  .${N}een, .${N}een-leeg { order: 2; }
}
@container (min-width: 430px) {
  .${N}rij { grid-template-areas: "kies hoofd bedrag" "kies hoofd knop"; }
  .${N}een { width: auto; justify-self: end; }
  .${N}knoppen > .btn, .${N}voet .btn { flex: 0 0 auto; }
}
@container (min-width: 640px) {
  .${N}kopregel { display: grid; grid-template-columns: 44px minmax(0, 1fr) 8.5em 10.5em; gap: 8px; padding: 0 0 6px; border-bottom: 1px solid var(--outline-variant); color: var(--on-surface-variant); font-size: .76rem; font-weight: 600; text-transform: uppercase; letter-spacing: .04em; }
  .${N}kopregel span:nth-child(3) { text-align: right; }
  .${N}rij { grid-template-columns: 44px minmax(0, 1fr) 8.5em 10.5em; grid-template-areas: "kies hoofd bedrag knop"; align-items: center; }
  .${N}rij:first-child { border-top: 0; }
  .${N}kies { margin: 0; }
  .${N}kies-leeg { display: block; }
  .${N}bedrag { align-self: start; padding-top: 2px; }
  .${N}een { justify-self: end; }
}
.${N}kaart { display: grid; gap: 8px; }
.${N}kaart .card-head { margin-bottom: 0; }
.${N}ronde { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 8px 12px; padding: 10px 0; border-top: 1px solid var(--outline-variant); }
.${N}ronde:first-child { border-top: 0; }
.${N}ronde .badge { justify-self: start; margin-top: 2px; }
.${N}gknop { flex: 1 1 100%; }
@container (min-width: 430px) { .${N}gknop { flex: 0 0 auto; } }
.${N}leeg { display: grid; justify-items: center; gap: 6px; padding: 20px 12px; text-align: center; border: 1px dashed var(--outline-variant); border-radius: 10px; }
.${N}leeg h5 { margin: 0; font-size: .95rem; }
.${N}leeg p { margin: 0; color: var(--on-surface-variant); font-size: .85rem; }
.${N}leegic { width: 40px; height: 40px; display: grid; place-items: center; border-radius: 50%; background: var(--surface-low); color: var(--primary); }
.${N}tel { max-width: 360px; margin: 0 auto; border: 1px solid var(--outline); border-radius: 22px; background: var(--surface); padding: 8px; position: relative; overflow: hidden; }
.${N}telbalk { display: flex; justify-content: space-between; padding: 2px 10px 6px; color: var(--on-surface-variant); font-size: .72rem; }
.${N}telin { display: grid; gap: 8px; min-width: 0; }
.${N}tel .${N}venster, .${N}tel .${N}kaart { padding: 12px; }
.${N}rooster { container-type: inline-size; min-width: 0; width: 100%; }
.${N}twee { display: grid; gap: 12px; min-width: 0; align-items: start; }
@container (min-width: 700px) { .${N}twee { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
/* ---------- varianten ---------- */
.${X}hk { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 2px 8px; border: 1px dashed color-mix(in srgb, #7c3aed 45%, var(--outline-variant)); border-radius: 999px; color: var(--on-surface-variant); font-size: .78rem; }
.${X}hk .${N}ic { color: #6d28d9; width: 14px; height: 14px; }
.${X}open { padding-left: 10px; border-left: 2px dashed color-mix(in srgb, #7c3aed 55%, var(--outline-variant)); }
.${X}geboekt { padding-left: 10px; border-left: 2px solid var(--primary); }
.${X}rust { padding-left: 10px; border-left: 2px solid transparent; }
.${X}rij[data-status="afgewezen"] { border-left-color: transparent; border-left-style: solid; }
.${X}rij[data-terug] { border-left-color: var(--aandacht-rand); border-left-style: solid; }
.${X}legenda { display: flex; flex-wrap: wrap; gap: 4px 14px; margin: 0; color: var(--on-surface-variant); font-size: .78rem; }
.${X}legenda span::before { content: ""; display: inline-block; width: 14px; height: 0; margin-right: 6px; vertical-align: middle; border-top: 2px dashed color-mix(in srgb, #7c3aed 55%, var(--outline-variant)); }
.${X}legenda span + span::before { border-top-style: solid; border-top-color: var(--primary); }
.${X}bev { padding: 12px; border: 1px solid var(--aandacht-rand); border-radius: 8px; background: color-mix(in srgb, var(--aandacht-vlak) 55%, var(--surface-lowest)); }
.${X}in { animation: ${X}val .2s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}val { from { opacity: 0; transform: translateY(-4px); } }
.${X}bevlijst { margin: 0; padding-left: 18px; display: grid; gap: 4px; font-size: .84rem; }
.${X}groep { display: grid; gap: 12px; min-width: 0; }
.${X}rwrap { position: relative; min-width: 0; }
.${X}rlijst { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
.${X}rlijst button { width: 100%; min-height: 44px; display: grid; gap: 2px; padding: 8px 12px 8px 16px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; text-align: left; cursor: pointer; }
.${X}rlijst button:hover { background: var(--surface-low); }
.${X}rlijst button[aria-current] { background: var(--surface-low); border-color: var(--outline); }
.${X}rlijst button span { color: var(--on-surface-variant); font-size: .8rem; }
.${X}mk { position: absolute; left: 0; top: 0; width: 3px; height: 44px; border-radius: 3px; background: var(--primary); transition: transform .2s cubic-bezier(.2,.8,.2,1), height .2s cubic-bezier(.2,.8,.2,1); pointer-events: none; z-index: 1; }
@container (min-width: 640px) { .${X}groep { grid-template-columns: minmax(190px, 15em) minmax(0, 1fr); align-items: start; } }
.${X}klapkop { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 10px; padding: 10px 0; border-top: 1px solid var(--outline-variant); }
.${X}klapkop:first-child { border-top: 0; }
.${X}klap { flex: 1 1 100%; justify-content: space-between; }
.${X}klap .${X}pijl { transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${X}klap[aria-expanded="true"] .${X}pijl { transform: rotate(180deg); }
.${X}klapin { display: grid; grid-template-rows: 0fr; opacity: 0; visibility: hidden; transition: grid-template-rows .25s cubic-bezier(.2,.8,.2,1), opacity .25s, visibility 0s .25s; }
.${X}klapin[data-open] { grid-template-rows: 1fr; opacity: 1; visibility: visible; transition-delay: 0s; }
.${X}klapin > div { overflow: hidden; min-height: 0; }
.${X}tegen { margin-top: 4px; padding: 6px 10px; border-left: 2px solid var(--aandacht-rand); border-radius: 0 6px 6px 0; background: color-mix(in srgb, var(--aandacht-vlak) 50%, var(--surface-lowest)); font-size: .82rem; display: flex; flex-wrap: wrap; gap: 2px 10px; }
.${X}tegen:not([hidden]) { animation: ${X}schuif .2s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}schuif { from { opacity: 0; transform: translateY(-6px); } }
.${X}tegen strong { font-weight: 600; }
.${X}oud { transition: opacity .18s ease; opacity: 0; }
.${X}nieuw { animation: ${X}vloei .18s ease both; }
@keyframes ${X}vloei { from { opacity: 0; } }
.${X}scherm { position: relative; min-height: 560px; }
.${X}vast .${N}vak { padding: 0; border: 0; gap: 6px; }
.${X}vast [data-ar-knoppen] > .${N}stil:not([data-ar-tel]) { display: none; }
.${X}plat .${N}venster { border: 0; padding: 0 0 8px; }
.${X}scherm:not(:has([data-ar-lade]:not([hidden]))) .${X}sluier { display: none; }
.${X}sluier { position: absolute; inset: 0; background: color-mix(in srgb, var(--color-overlay) 22%, transparent); border-radius: 14px; }
.${X}lade { position: absolute; left: 0; right: 0; bottom: 0; max-height: 92%; overflow: auto; display: grid; gap: 8px; padding: 6px 12px 12px; border: 1px solid var(--outline-variant); border-radius: 16px 16px 12px 12px; background: var(--surface-lowest); box-shadow: 0 -6px 18px rgba(15,42,92,.10); }
.${X}lade:not([hidden]) { animation: ${X}op .26s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}op { from { transform: translateY(24px); opacity: 0; } }
.${X}greep { justify-self: center; width: 36px; height: 4px; border-radius: 4px; background: var(--outline-variant); }
.${X}lade h4 { margin: 0; font-size: 1rem; }
.${X}lade h4:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}vast { position: sticky; bottom: -12px; margin: 0 -12px -12px; padding: 10px 12px 12px; background: var(--surface-lowest); border-top: 1px solid var(--outline-variant); display: grid; gap: 6px; }
.${X}lijn { list-style: none; margin: 0; padding: 0 0 0 22px; position: relative; display: grid; }
.${X}lijn::before { content: ""; position: absolute; left: 7px; top: 8px; bottom: 8px; width: 2px; background: var(--outline-variant); }
.${X}punt { position: relative; padding: 6px 0 10px; }
.${X}punt::before { content: ""; position: absolute; left: -20px; top: 12px; width: 10px; height: 10px; border-radius: 50%; border: 2px solid var(--primary); background: var(--surface-lowest); }
.${X}punt[data-status="geboekt"]::before { background: var(--primary); }
.${X}punt[data-status="afgewezen"]::before { border-color: var(--outline); }
.${X}punt[data-status="hulp_nodig"]::before { border-color: var(--aandacht-rand); border-radius: 2px; }
.${X}punt .${N}rij { padding: 0; border: 0; }
.${X}bundel { position: relative; margin: 2px 0 6px; padding: 6px 10px; border: 1px solid var(--aandacht-rand); border-radius: 8px; background: color-mix(in srgb, var(--aandacht-vlak) 45%, var(--surface-lowest)); }
.${X}bundel > p { margin: 0 0 4px; font-size: .78rem; font-weight: 600; color: var(--aandacht-tekst); }
.im-actief .${X}bouw > li { animation: ${X}bouw .3s cubic-bezier(.2,.8,.2,1) both; }
.im-actief .${X}bouw > li:nth-child(2) { animation-delay: 60ms; }
.im-actief .${X}bouw > li:nth-child(3) { animation-delay: 120ms; }
.im-actief .${X}bouw > li:nth-child(4) { animation-delay: 180ms; }
.im-actief .${X}bouw > li:nth-child(n+5) { animation-delay: 240ms; }
.${X}bouw.${X}klaar > li { animation: none; }
@keyframes ${X}bouw { from { opacity: 0; transform: translateY(6px); } }
@media (prefers-reduced-motion: reduce) { .${X}mk, .${X}klapin, .${X}klap .${X}pijl { transition: none; } }
`;

// ---------- Toestanden ----------
const t1 = `<div class="${N}breed"></div>` + kaart(`${UITLEG}<ul class="${N}rondes" aria-label="AI-rondes">${RONDES.map(rondeRij).join("")}</ul>`);

const t2 = `<div class="${N}breed"></div>` + paneel(RIJEN);

const t3 = `<div class="${N}breed"></div><div class="${N}rooster"><div class="${N}twee">${tel("Voorbeeld op een telefoon: geselecteerde acties", paneel(RIJEN, { gekozen: ["a1", "a2"], bevestig: "sel", uitleg: false }))}${tel("Voorbeeld op een telefoon: alles", paneel([A.eneco, A.kpn, A.koren], { bevestig: "alles", uitleg: false }))}</div></div>`;

const R4 = [
  // De afgewezen actie hoort bij de terugdraaiing, maar heeft geen tegenboeking (er was niets geboekt).
  { ...A.eneco, status: "afgewezen", beoordeling: "afgewezen", bundel: 2 },
  { ...A.kpn, terug: "1093", bundel: 2 },
  A.veldhuis, A.koren, A.onbekend,
];
const t4 = `<div class="${N}breed"></div>` + paneel(R4, { melding: ["succes", "2 van 2 teruggedraaid."], uitleg: false, volgend: 1094 });

const t5 = `<div class="${N}breed"></div><div class="${N}rooster"><div class="${N}twee">${paneel([A.kpn, A.eneco, A.onbekend], { mag: false, uitleg: false })}${kaart(`<div class="${N}leeg"><span class="${N}leegic">${ic("hist")}</span><h5>Nog geen rondes</h5><p>Zodra u de AI boekingen laat klaarzetten, verschijnt de ronde hier met al haar acties.</p></div>`)}</div></div>`;

// ---------- Varianten ----------
const rand = (a) => (a.status === "geboekt" ? `${X}geboekt` : OPEN.includes(a.status) ? `${X}open` : `${X}rust`) + ` ${X}rij`;
const hk = `<p class="${N}stil"><span class="${X}hk">${ic("ai")}Automatisch · ${MODEL}</span></p>`;

const v1 = `<div class="${N}breed"></div>` + paneel(RIJEN, {
  uitleg: false, rijKlasse: rand,
  voor: `${hk}<p class="${X}legenda"><span>Nog open: er is niets geboekt</span><span>Geboekt: terugdraaien maakt een tegenboeking</span></p>`,
});

const v2 = paneel([A.eneco, A.kpn, A.koren], { gekozen: ["a1", "a2"], bevestig: "sel", bevLijst: true, bevKlasse: `${X}bev`, uitleg: false, sluit: false });

const v3 = (() => {
  const ids = [uid(X + "p"), uid(X + "p"), uid(X + "p")];
  const sets = [
    [A.eneco, A.kpn, A.veldhuis],
    [A.kpn, A.bol],
    [{ ...A.bol, terug: "1088" }, { ...A.kpn, boeking: "1069" }],
  ];
  const knoppen = [R3, R2, R1].map((r, i) => `<li><button type="button" data-ar-ronde aria-controls="${ids[i]}"${i === 0 ? ' aria-current="true"' : ""}>${r.tijd} · ${r.soort}<span>${sam(r)}</span></button></li>`).join("");
  const panelen = sets.map((s, i) => `<div id="${ids[i]}" data-ar-rpaneel${i ? " hidden" : ""}>${paneel(s, { uitleg: false, sluit: false, vak: false, volgend: 1094 + i })}</div>`).join("");
  return `<div class="${N}breed"></div><div class="${N}w"><div class="${X}groep" data-ar-groep><div class="${X}rwrap"><span class="${X}mk" data-ar-mk aria-hidden="true"></span><ul class="${X}rlijst" aria-label="AI-rondes">${knoppen}</ul></div><div>${panelen}</div></div></div>`;
})();

const v4 = (() => {
  const blok = (r, rs, open) => {
    const id = uid(X + "k");
    return `<div class="${X}klapkop"><button type="button" class="btn btn-secondary ${X}klap" data-ar-klap aria-expanded="${open}" aria-controls="${id}"><span>${r.tijd} · ${r.soort}</span>${`<svg class="${N}ic ${X}pijl" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P.chev}</svg>`}</button><p class="${N}stil">${sam(r)}</p>${r.open ? `<span class="badge badge-info">${r.open} nog open</span>` : ""}</div>
<div class="${X}klapin" id="${id}"${open ? " data-open" : ""}><div>${paneel(rs, { klasse: `${X}plat`, uitleg: false, sluit: false, volgend: 1100 })}</div></div>`;
  };
  return tel("Voorbeeld op een telefoon", kaart(blok(R3, [A.eneco, A.kpn, A.veldhuis], true) + blok(R2, [A.kpn, A.bol], false)));
})();

const v5 = `<div class="${N}breed"></div>` + paneel([{ ...A.bol, terug: "1088" }, A.kpn, A.eneco], {
  uitleg: false, sluit: false, vak: false, volgend: 1093,
  na: (a) => a.status === "geboekt"
    ? `<div class="${X}tegen" data-ar-tegen${a.terug ? "" : " hidden"}><strong>Tegenboeking <span data-ar-tnr>${a.terug || ""}</span></strong><span>${geld(a.bedrag.startsWith("-") ? a.bedrag.slice(1) : "-" + a.bedrag)}</span><span>${STANDAARD_REDEN}</span><span>Boeking ${a.boeking} blijft staan.</span></div>`
    : "",
});

const v6 = `<div class="${N}breed"></div>` + paneel([A.eneco, A.veldhuis, A.koren, A.kpn], { klasse: `${X}vloei`, uitleg: false, sluit: false, vak: false });

const v7 = (() => {
  const l1 = uid(X + "lade"), l2 = uid(X + "lade");
  const lijst = `<ul class="${N}rondes" aria-label="AI-rondes">${rondeRij(R3, { lade: l1, open: true })}${rondeRij(R2, { lade: l2 })}</ul>`;
  const lade = (id, r, rs, open) => {
    const kies = rs.filter(kanTerug).length > 1;
    return `<div class="${X}lade" id="${id}" role="dialog" aria-modal="false" aria-labelledby="${id}-k" data-ar-lade${open ? "" : " hidden"}><span class="${X}greep" aria-hidden="true"></span>
<div class="${N}vkop"><h4 id="${id}-k" tabindex="-1">Geschiedenis van de ronde</h4><button type="button" class="${N}x" data-ar-lade-dicht aria-label="Sluiten">${ic("x")}</button></div>
<div class="${N}w" data-ar-w data-volgend="1093"><p class="${N}stil">${r.tijd} · <span data-ar-stand>${stand(rs)}</span></p><div class="${N}melding" tabindex="-1" data-ar-melding></div>
${kies ? `<p class="${N}stil" data-ar-vink>Vink de acties aan die u samen in één handeling wilt terugdraaien.</p>` : ""}
<ul class="${N}acties" aria-label="Acties om terug te draaien">${rs.map((a) => rij(a, { kies, knop: true })).join("")}</ul>
<div class="${X}vast">${vak(rs)}</div></div></div>`;
  };
  return tel("Voorbeeld op een telefoon met een lade", `<div class="${X}scherm" data-ar-tel>${kaart(lijst)}<div class="${X}sluier" aria-hidden="true"></div>${lade(l1, R3, [A.eneco, A.kpn, A.veldhuis], true)}${lade(l2, R2, [A.kpn, A.bol], false)}</div>`);
})();

const v8 = (() => {
  const items = [
    { ...A.eneco, status: "afgewezen", beoordeling: "afgewezen", bundel: 2 },
    { ...A.kpn, terug: "1093", bundel: 2 },
    A.veldhuis,
    A.koren,
  ];
  const punt = (a) => `<li class="${X}punt" data-status="${a.status}"><ul class="${N}acties" aria-label="Actie">${rij(a, { knop: true })}</ul></li>`;
  return `<div class="${N}w" data-ar-w data-volgend="1094"><section class="${N}venster" aria-label="Tijdlijn van de ronde">
<div class="${N}vkop"><h4>${ic("hist")}Ronde van 25-11-2026 09:12</h4></div><p class="${N}stil"><span data-ar-stand>${stand(items)}</span></p><div class="${N}melding" tabindex="-1" data-ar-melding></div>
<ol class="${X}lijn ${X}bouw"><li class="${X}punt" data-status="concept"><p class="${N}r1">09:12 · Ronde gestart (automatisch)</p><p class="${N}stil">${MODEL}</p></li>
<li class="${X}bundel"><p>Samen teruggedraaid op 25-11-2026 (één handeling)</p><ol class="${X}lijn">${items.slice(0, 2).map(punt).join("")}</ol></li>
${items.slice(2).map(punt).join("")}</ol></section></div>`;
})();

export const sectie = {
  titel: "AI-ronde",
  doel: "De geschiedenis van de AI-rondes: één ronde is één handeling (bijvoorbeeld een aantal boekingen dat de autopilot klaarzet), met per actie de datum, de tegenpartij, het bedrag (uit de rekenkern, niet van het model), de status (klaar, hulp nodig, concept, geboekt, afgewezen, ingetrokken), de beoordeling (goedgekeurd, gewijzigd, afgewezen, hulp nodig), de tegenrekening, het model en de boeking. Terugdraaien kan per stuk, als zelfgekozen groep of in één keer: een open actie wordt afgewezen (er was niets geboekt), een geboekte actie krijgt een tegenboeking (I4) met de standaardreden *Teruggedraaid vanuit de AI-geschiedenis*; nooit wordt een post verwijderd. Terugdraaien vraagt het recht om te boeken (`magBoeken`). Bestaand: `AiRondesKaart` en de hulpfunctie `kanTerugdraaien` in apps/web/src/paginas/AiRondesKaart.tsx (453 regels, opdracht operator 18-11-2026), gebruikt in één bestand: apps/web/src/paginas/AiWerkvoorraadPagina.tsx; tests in apps/web/src/paginas/aiRondes.test.tsx. Er is nog geen component in packages/ui. Wat de kaart toont, haalt zij zelf via `werk` op als de contracttypes `AiRonde` (tijd, automatisch, aantal, open, geboekt, teruggedraaid) en `AiActie` (boekdatum, tegenpartij, bedrag, status, beoordeling, tegenrekening, model, boeking, reden, `teruggedraaidOp`, terugdraaiboeking en -bundel) uit @boekhouder/contracts; dat zijn geen props. `kanTerugdraaien(a)` is waar zolang `teruggedraaidOp` leeg is en de status klaar, hulp nodig, concept of geboekt is. De tellingen volgen de opslag: *geboekt* telt alleen geboekte acties zonder tegenboeking, *teruggedraaid* alleen acties met een tegenboeking; een afgewezen actie telt nergens. Anders dan *Revisiehistorie* (versies van één document), *Takenlijst* (wat nog moet) en *AI-taakregel* (één voorstel met herkomst).",
  kandidaat: false,
  bronbestand: "apps/web/src/paginas/AiRondesKaart.tsx",
  exports: ["AiRondesKaart", "kanTerugdraaien"],
  props: [
    ["werk", "Required<Pick<DataPort, \"aiRondes\" | \"aiRonde\" | \"aiActieTerugdraaien\" | \"aiRondeTerugdraaien\">>", "De poort: `aiRondes(administratieId, 10)` leest de laatste tien rondes, `aiRonde` de acties van één ronde, `aiActieTerugdraaien(…, id, reden)` één actie en `aiRondeTerugdraaien(…, ronde, alles, selectie, verwacht, reden)` een groep of de hele ronde."],
    ["administratieId", "number", "De administratie waarvan de rondes worden gelezen."],
    ["magBoeken", "boolean", "Zonder dit recht verdwijnen de selectievakjes, de knoppen *Terugdraaien* en het vak met de reden; de geschiedenis blijft leesbaar."],
    ["versie", "number", "Wijzigt na elke ronde of terugdraaiing, zodat de kaart opnieuw leest."],
    ["onGewijzigd", "() => void", "Ververst de werkvoorraad en de kaart na een geslaagde terugdraaiing."],
  ],
  staten: [
    staat("Lijst van rondes met nog open", t1, "De kaart *Rondes en geschiedenis*: per ronde de tijd, *Automatisch* of *Door u gestart*, de samenvatting en het label *3 nog open*. *Geschiedenis* springt hier naar het venster van de volgende toestand (in de app opent de dialoog). Op een smal scherm staat de knop over de volle breedte."),
    staat("Ronde open met acties per status", t2, "Het venster *Geschiedenis van de ronde* (in de app een dialoog). Op desktop staan de acties als tabel met het bedrag rechts; smal als gestapelde rijen met de knop eronder. Vink acties aan voor een groep, of kies *Terugdraaien* per stuk: dat gaat direct, zonder tweede vraag, zoals in de app. De afgewezen actie heeft geen knop meer."),
    staat("Bevestigen van terugdraaien (telefoon)", t3, "Links twee gekozen acties: de bevestiging zegt wat er gebeurt en noemt de tegenpartijen; rechts *Alles terugdraaien* zonder namen, zoals in de app. Pas *Ja, geselecteerde terugdraaien* voert het uit; *Annuleren* zet de focus terug. Met een lege reden staan de knoppen uit."),
    staat("Teruggedraaid, met de tegenboeking", t4, "Na de groep: *2 van 2 teruggedraaid.* De open actie is afgewezen (beoordeling *afgewezen*, telt nergens mee); de geboekte actie houdt boeking 1077 en krijgt *teruggedraaid met boeking 1093*. Beide dragen *Onderdeel van één terugdraaiing van 2 acties.* De stand telt zoals de opslag: *2 open · 0 geboekt · 1 teruggedraaid*. Er is niets verwijderd."),
    staat("Zonder recht om te boeken, en leeg", t5, "Boven: zonder `magBoeken` is de geschiedenis alleen te lezen; de kaart zegt nu niet waarom de knoppen ontbreken (zie de verbeterpunten). Onder: de lege toestand *Nog geen rondes*."),
  ],
  verbeterpunten: [
    "Voorstel: de actierij wordt een component `AiRondeActie` in packages/ui, gedeeld met de werkvoorraad en de AI-taakregel, zodat status, beoordeling, model en boeking overal gelijk staan.",
    "Voorstel: zonder recht om te boeken een regel *U kunt de geschiedenis bekijken; terugdraaien vraagt het recht om te boeken*, in plaats van knoppen die stil ontbreken.",
    "Voorstel: toon bij een geboekte actie die is teruggedraaid de tegenboeking als eigen regel onder de oorspronkelijke boeking, met een link naar beide, zodat zichtbaar is dat er niets is verwijderd.",
  ],
};

export const varianten = [
  variant("Herkomst en open acties herkenbaar", v1, "Kandidaat-standaard. De ronde draagt het vaste AI-pictogram met de herkomst (automatisch, aanbieder, model); open acties hebben een gestippelde paarse lijn, geboekte een doorgetrokken blauwe, met een legenda in tekst. Herkenbaar zonder beweging (familie AI-voorstel)."),
  variant("Bevestiging noemt elke actie", v2, "De bevestiging somt elke gekozen actie op met precies wat er gebeurt: *wordt afgewezen; er was niets geboekt* of *krijgt een tegenboeking; de boeking blijft staan*. Valt in 200 ms in; *Annuleren* zet de focus terug op de knop."),
  variant("Glijdende markering in de rondelijst", v3, "Lijst en detail: kies een ronde en een smalle markering glijdt in 200 ms naar de gekozen ronde, het venster wisselt op dezelfde plek. Op een smal scherm staat het venster onder de lijst."),
  variant("Ronde klapt open in de lijst", v4, "Telefoonvorm: elke ronde klapt ter plaatse open in 250 ms (hoogte en doorzichtigheid), het pijltje draait mee. Dicht is de inhoud echt verborgen (`visibility: hidden`); knoppen over de volle breedte."),
  variant("Tegenboeking schuift onder de boeking", v5, "Na *Terugdraaien* van een geboekte actie schuift de tegenboeking in 200 ms onder de oorspronkelijke boeking, met het tegengestelde bedrag uit de rekenkern en de reden. De oorspronkelijke boeking blijft zichtbaar: er is niets verwijderd."),
  variant("Status vloeit over", v6, "Na *Terugdraaien* van een open actie vloeit het label op dezelfde plek over naar *Afgewezen* (180 ms) en krijgt de actie de beoordeling *afgewezen*; de stand bovenaan telt één open minder (een afgewezen actie telt in de app niet als teruggedraaid). Niets verdwijnt en komt terug."),
  variant("Telefoon: acties als lade", v7, "Op een telefoon opent *Geschiedenis* een lade van onderen (260 ms) met de acties gestapeld en een vaste balk met de reden en *Alles terugdraaien* over de volle breedte; bij meer dan één terug te draaien actie ook de selectievakjes. Elke ronde opent haar eigen lade. Sluiten of `Escape` geeft de focus terug aan de knop."),
  variant("Tijdlijn van de ronde", v8, "De ronde als tijdlijn: gestart, de acties, en de acties die samen zijn teruggedraaid in één omkaderde bundel. Bouwt zich bij het eerste in beeld komen eenmaal op (samen 540 ms); daarna staat alles stil, ook als de figuur later opnieuw in beeld komt."),
];

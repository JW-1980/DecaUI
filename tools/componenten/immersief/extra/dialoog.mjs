// Dialoog: vijf aanvullende varianten. Elk venster opent binnen een afgebakend kader in de kaart, houdt de focus
// vast zolang het open is (focusval), sluit met Esc of de sluitknop en geeft de focus terug aan de opener.
// Beweging: rustig en vloeiend, alleen transform en opacity.
import { variant } from "../runtime.mjs";

export const css = `
.im-x-dialoog-raam { position: relative; width: 100%; min-height: 250px; box-sizing: border-box; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 12px; overflow: hidden; background: repeating-linear-gradient(0deg, var(--surface-low) 0 22px, var(--surface-lowest) 22px 44px); font-size: .86rem; isolation: isolate; }
.im-x-dialoog-raam.im-x-dialoog-hoog { min-height: 350px; }
.im-x-dialoog-raam .btn[hidden] { display: none; }
.im-x-dialoog-raam > p { margin: 0 0 10px; color: var(--on-surface-variant); }
.im-x-dialoog-raam :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-x-dialoog-sluier { position: absolute; inset: 0; z-index: 1; background: #0f2a5c2e; opacity: 0; visibility: hidden; transition: opacity .45s ease, visibility 0s .45s; }
.im-x-dialoog-open .im-x-dialoog-sluier { opacity: 1; visibility: visible; transition: opacity .45s ease, visibility 0s; }
.im-x-dialoog-raam .dialog { position: absolute; z-index: 2; visibility: hidden; box-sizing: border-box; max-width: calc(100% - 20px); transition: transform .5s cubic-bezier(.2,.8,.2,1), opacity .35s ease, visibility 0s .5s; }
.im-x-dialoog-open .dialog { visibility: visible; transition: transform .5s cubic-bezier(.2,.8,.2,1), opacity .35s ease, visibility 0s; }
.im-x-dialoog-raam .dialog-head { padding: 10px 8px 10px 14px; align-items: center; }
.im-x-dialoog-raam .dialog-head > div { min-width: 0; }
.im-x-dialoog-raam .dialog-head h4 { font-size: .95rem; overflow-wrap: break-word; hyphens: manual; }
.im-x-dialoog-raam .dialog-body { padding: 12px 14px; }
.im-x-dialoog-raam .dialog-body p { margin: 0; overflow-wrap: anywhere; }
.im-x-dialoog-raam .dialog-foot { flex-wrap: wrap; padding: 10px 14px; }
/* venster midden */
.im-x-dialoog-midden { left: 10px; right: 10px; top: 50%; opacity: 0; transform: translateY(calc(-50% + 14px)) scale(.97); }
.im-x-dialoog-open .im-x-dialoog-midden { opacity: 1; transform: translateY(-50%); }
/* 1 zijpaneel */
.im-x-dialoog-raam .im-x-dialoog-zij { top: 0; right: 0; bottom: 0; width: min(260px, 94%); max-width: none; border-radius: 12px 0 0 12px; transform: translateX(104%); transition-duration: .55s; display: flex; flex-direction: column; }
.im-x-dialoog-open .im-x-dialoog-zij { transform: none; }
.im-x-dialoog-zij .dialog-body { flex: 1; overflow: auto; }
.im-x-dialoog-zij .list { margin: 0; padding-left: 18px; display: grid; gap: 6px; }
.im-x-dialoog-raam.im-x-dialoog-nietmodaal .im-x-dialoog-sluier { display: none; }
/* 2 typen */
.im-x-dialoog-typ .label { display: block; margin: 10px 0 4px; }
.im-x-dialoog-typ code { font-family: var(--mono); font-weight: 700; color: var(--kritiek-tekst); }
.im-x-dialoog-raam .btn-danger:not(:disabled) { transition: background-color .35s, color .35s; }
.im-x-dialoog-raam .btn-danger.im-x-dialoog-klaar { background: var(--error); color: #fff; border-color: var(--error); }
/* 3 groot met laden */
.im-x-dialoog-raam .im-x-dialoog-groot { left: 10px; right: 10px; top: 10px; bottom: 10px; max-width: none; opacity: 0; transform: scale(.98); display: flex; flex-direction: column; }
.im-x-dialoog-open .im-x-dialoog-groot { opacity: 1; transform: none; }
.im-x-dialoog-groot .dialog-body { flex: 1; overflow: auto; display: grid; grid-template-columns: minmax(0, 1fr); }
.im-x-dialoog-groot .dialog-body > * { grid-area: 1 / 1; transition: opacity .45s ease, transform .5s cubic-bezier(.2,.8,.2,1); }
.im-x-dialoog-groot[aria-busy="true"] .im-x-dialoog-inhoud { opacity: 0; transform: translateY(6px); }
.im-x-dialoog-groot[aria-busy="false"] .skeletons { opacity: 0; visibility: hidden; transition: opacity .45s ease, visibility 0s .45s; }
.im-x-dialoog-groot[aria-busy="false"] .skeleton { animation: none; }
.im-x-dialoog-groot .skeleton { height: 16px; }
.im-x-dialoog-inhoud ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 6px; }
.im-x-dialoog-inhoud li { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 4px 8px; min-width: 0; hyphens: auto; overflow-wrap: break-word; padding: 6px 8px; border-radius: 8px; background: var(--surface-low); }
/* 4 twee stappen */
.im-x-dialoog-stappen .dialog-body { display: grid; overflow: hidden; }
.im-x-dialoog-stappen [data-stap] { grid-area: 1 / 1; min-width: 0; }
.im-x-dialoog-stappen [data-stap][hidden] { display: block; visibility: hidden; }
.im-x-dialoog-stappen .muted { margin: 2px 0 0; font-size: .78rem; }
.im-x-dialoog-keus { display: grid; gap: 6px; }
.im-x-dialoog-keus label { display: flex; align-items: center; gap: 8px; min-height: 40px; padding: 0 10px; border: 1px solid var(--outline-variant); border-radius: 8px; cursor: pointer; transition: border-color .3s, background-color .3s; }
.im-x-dialoog-keus label:has(input:checked) { border-color: #9db8f7; background: #f1f5ff; }
.im-x-dialoog-keus input { accent-color: var(--secondary); width: 18px; height: 18px; }
/* 5 lade met tussenstanden: half open (samenvatting) en vol (alle bonnen) */
.im-x-dialoog-raam .im-x-dialoog-lade { --basis: 48%; left: 0; right: 0; bottom: 0; height: calc(100% - 28px); max-width: none; display: flex; flex-direction: column; border-radius: 16px 16px 0 0; border-bottom: 0; transform: translateY(calc(100% + 4px)); transition-duration: .55s; transition-timing-function: cubic-bezier(.33,1,.68,1); }
.im-x-dialoog-open .im-x-dialoog-lade { transform: translateY(calc(var(--basis) + var(--sleep, 0px))); }
.im-x-dialoog-open .im-x-dialoog-lade[data-stand="vol"] { --basis: 0%; }
.im-x-dialoog-lade.im-x-dialoog-sleept { transition: none; }
.im-x-dialoog-lade .dialog-body { flex: 1; min-height: 0; overflow: auto; }
.im-x-dialoog-lade .dialog-body p { margin: 0 0 8px; }
.im-x-dialoog-bonnen { margin: 8px 0 0; padding: 0; list-style: none; display: grid; gap: 6px; }
.im-x-dialoog-bonnen li { display: flex; justify-content: space-between; gap: 8px; padding: 6px 8px; border-radius: 8px; background: var(--surface-low); }
.im-x-dialoog-bonnen li span:last-child { white-space: nowrap; }
.im-x-dialoog-greep { display: block; width: 120px; max-width: 60%; height: 44px; margin: 0 auto; padding: 0; border: 0; background: transparent; cursor: grab; touch-action: none; position: relative; z-index: 1; }
.im-x-dialoog-greep::before { content: ""; position: absolute; left: 50%; top: 20px; width: 40px; height: 4px; margin-left: -20px; border-radius: 2px; background: var(--outline); }
.im-x-dialoog-lade .dialog-head { padding-top: 0; margin-top: -18px; }
.im-x-dialoog-raam .im-x-dialoog-stand { min-height: 44px; }
`;

export const js = `
(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const focusbaar = (d) => [...d.querySelectorAll("button, input, select, textarea, a[href], [tabindex]:not([tabindex='-1'])")].filter((x) => !x.disabled && x.offsetParent !== null && getComputedStyle(x).visibility !== "hidden");
  const open = (raam) => {
    const d = raam.querySelector(".dialog"), o = raam.querySelector("[data-im-x-dialoog-open]");
    d.style.removeProperty("--sleep"); if (d.dataset.stand) stand(d, "half");
    raam.classList.add("im-x-dialoog-open"); o.setAttribute("aria-expanded", "true");
    if (d.hasAttribute("data-laden")) { d.setAttribute("aria-busy", "true"); setTimeout(() => d.setAttribute("aria-busy", "false"), rustig ? 0 : 1100); }
    const st = d.querySelectorAll("[data-stap]"); if (st.length) stap(d, 0, 0);
    const typ = d.querySelector("[data-typ]"); if (typ) { typ.value = ""; typ.dispatchEvent(new Event("input", { bubbles: true })); }
    setTimeout(() => { const f = d.querySelector("[data-eerste]") || focusbaar(d)[0]; f && f.focus({ preventScroll: true }); }, rustig ? 0 : 80);
  };
  const sluit = (raam) => {
    raam.classList.remove("im-x-dialoog-open");
    const o = raam.querySelector("[data-im-x-dialoog-open]"); o.setAttribute("aria-expanded", "false"); o.focus({ preventScroll: true }); requestAnimationFrame(() => { if (!raam.querySelector(".dialog").contains(document.activeElement) && document.activeElement !== o) o.focus({ preventScroll: true }); });
  };
  const stand = (d, s) => {
    d.dataset.stand = s;
    const l = d.querySelector("[data-lijst]"), k = d.querySelector(".im-x-dialoog-stand");
    if (l) l.inert = s !== "vol";
    if (k) { k.setAttribute("aria-expanded", String(s === "vol")); k.textContent = s === "vol" ? "Minder tonen" : "Alle bonnen tonen"; }
  };
  const stap = (d, i, richting) => {
    const delen = [...d.querySelectorAll("[data-stap]")];
    delen.forEach((x, j) => { const toon = j === i; if (toon && x.hidden && richting && !rustig) x.animate([{ opacity: 0, transform: "translateX(" + 22 * richting + "px)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" }); x.hidden = !toon; });
    d.dataset.i = i;
    d.querySelector("[data-teller]").textContent = "Stap " + (i + 1) + " van " + delen.length;
    d.querySelector("[data-im-x-dialoog-terug]").hidden = i === 0;
    const v = d.querySelector("[data-im-x-dialoog-verder]"); v.textContent = i === delen.length - 1 ? "Opslaan" : "Volgende";
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : null; if (!t) return;
    const o = t.closest("[data-im-x-dialoog-open]");
    if (o) { const raam = o.closest(".im-x-dialoog-raam"); if (raam.classList.contains("im-x-dialoog-open")) sluit(raam); else open(raam); return; }
    const st = t.closest("[data-im-x-dialoog-stand]");
    if (st) { const d = st.closest(".dialog"); if (d._gesleept) { d._gesleept = false; return; } stand(d, d.dataset.stand === "vol" ? "half" : "vol"); return; }
    const s = t.closest("[data-im-x-dialoog-sluit]") || (t.classList.contains("im-x-dialoog-sluier") && t);
    if (s) { const d = s.closest(".dialog"); if (d && d._gesleept) { d._gesleept = false; return; } sluit(s.closest(".im-x-dialoog-raam")); return; }
    const v = t.closest("[data-im-x-dialoog-verder]");
    if (v) { const d = v.closest(".dialog"), i = Number(d.dataset.i), n = d.querySelectorAll("[data-stap]").length; if (i < n - 1) { stap(d, i + 1, 1); const f = focusbaar(d.querySelectorAll("[data-stap]")[i + 1])[0]; f && f.focus({ preventScroll: true }); } else sluit(v.closest(".im-x-dialoog-raam")); return; }
    const b = t.closest("[data-im-x-dialoog-terug]");
    if (b) { const d = b.closest(".dialog"); stap(d, Number(d.dataset.i) - 1, -1); d.querySelector("[data-im-x-dialoog-verder]").focus({ preventScroll: true }); }
  });
  // Bevestigen door te typen.
  document.addEventListener("input", (e) => {
    const i = e.target.closest && e.target.closest("[data-typ]");
    if (!i) return;
    const k = i.closest(".dialog").querySelector("[data-im-x-dialoog-bevestig]"), goed = i.value.trim() === i.dataset.typ;
    k.disabled = !goed; k.classList.toggle("im-x-dialoog-klaar", goed);
  });
  // Esc sluit; Tab blijft binnen het open venster (focusval).
  document.addEventListener("keydown", (e) => {
    const raam = e.target.closest && e.target.closest(".im-x-dialoog-raam.im-x-dialoog-open");
    if (!raam) return;
    const d = raam.querySelector(".dialog");
    if (e.key === "Escape") { e.preventDefault(); sluit(raam); return; }
    if (e.target.closest(".im-x-dialoog-greep") && (e.key === "ArrowUp" || e.key === "ArrowDown")) { e.preventDefault(); stand(d, e.key === "ArrowUp" ? "vol" : "half"); return; }
    if (e.key !== "Tab" || raam.classList.contains("im-x-dialoog-nietmodaal")) return;
    const f = focusbaar(d); if (!f.length) return;
    if (!d.contains(document.activeElement)) { e.preventDefault(); f[0].focus({ preventScroll: true }); }
    else if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus({ preventScroll: true }); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus({ preventScroll: true }); }
  });
  // Lade: aan de greep omhoog slepen vult hem, omlaag slepen zet hem half of sluit hem; met het toetsenbord
  // schakelen pijl omhoog/omlaag of Enter tussen half en vol.
  let sleep = null;
  document.addEventListener("pointerdown", (e) => {
    const g = e.target.closest && e.target.closest(".im-x-dialoog-greep");
    if (!g) return;
    const d = g.closest(".dialog"), h = d.offsetHeight, basis = d.dataset.stand === "vol" ? 0 : h * .48;
    sleep = { d, y: e.clientY, dy: 0, h, basis }; d.classList.add("im-x-dialoog-sleept"); g.setPointerCapture(e.pointerId);
  });
  document.addEventListener("pointermove", (e) => {
    if (!sleep) return;
    sleep.dy = Math.min(sleep.h - sleep.basis, Math.max(-sleep.basis, e.clientY - sleep.y));
    sleep.d.style.setProperty("--sleep", sleep.dy + "px");
  });
  const los = () => {
    if (!sleep) return;
    const { d, dy, h, basis } = sleep; sleep = null; d.classList.remove("im-x-dialoog-sleept");
    if (Math.abs(dy) > 4) { d._gesleept = true; setTimeout(() => { d._gesleept = false; }, 60); }
    const p = basis + dy;
    d.style.removeProperty("--sleep");
    if (p > h * .74) sluit(d.closest(".im-x-dialoog-raam")); else stand(d, p < h * .24 ? "vol" : "half");
  };
  document.addEventListener("pointerup", los); document.addEventListener("pointercancel", los);
  document.addEventListener("im-herspeel", (e) => {
    const raam = e.target.querySelector && e.target.querySelector(".im-x-dialoog-raam");
    if (!raam) return;
    if (raam.classList.contains("im-x-dialoog-open")) { sluit(raam); setTimeout(() => open(raam), 650); } else open(raam);
  });
})();
`;

const raam = (achtergrond, knop, dialoog, extraKlasse = "") => `<div class="im-x-dialoog-raam ${extraKlasse}"><p>${achtergrond}</p><button type="button" class="btn btn-secondary" data-im-x-dialoog-open aria-expanded="false" aria-haspopup="dialog">${knop}</button><div class="im-x-dialoog-sluier" aria-hidden="true"></div>${dialoog}</div>`;
const kop = (titel, sub = "") => `<div class="dialog-head"><div><h4>${titel}</h4>${sub}</div><button type="button" class="icon-btn" data-im-x-dialoog-sluit aria-label="Sluiten">×</button></div>`;

export const varianten = [
  variant("Zijpaneel", raam("Offerte O-2026-1 · laatst bewaard 14:32", "Bewaargeschiedenis", `<div class="dialog im-x-dialoog-zij" role="dialog" aria-label="Bewaargeschiedenis">${kop("Bewaar&shy;geschiedenis")}<div class="dialog-body"><ul class="list"><li>Offerte O-2026-1 — 14:32</li><li>Relatie Jansen B.V. — 14:31</li><li>Offerte O-2026-1 — 14:05</li></ul></div></div>`, "im-x-dialoog-nietmodaal"), "Het niet-modale zijpaneel schuift rustig van rechts in en laat de pagina ernaast bruikbaar; daarom geen sluier en geen focusval. Esc of × sluit en de focus gaat terug naar de knop."),
  variant("Bevestigen door te typen", raam("Relatie Fietsenmaker Bos · 0 open posten", "Relatie verwijderen", `<div class="dialog im-x-dialoog-midden" role="alertdialog" aria-modal="true" aria-labelledby="im-x-dialoog-t2" aria-describedby="im-x-dialoog-b2">${kop('<span id="im-x-dialoog-t2">Relatie verwijderen?</span>')}<div class="dialog-body im-x-dialoog-typ"><p id="im-x-dialoog-b2">De boekingen blijven bewaard. Typ <code>VERWIJDEREN</code> om te bevestigen.</p><label class="label" for="im-x-dialoog-typ">Bevestiging</label><input class="input" id="im-x-dialoog-typ" data-typ="VERWIJDEREN" autocomplete="off" data-eerste></div><div class="dialog-foot"><button type="button" class="btn btn-secondary" data-im-x-dialoog-sluit>Annuleren</button><button type="button" class="btn btn-danger" data-im-x-dialoog-bevestig data-im-x-dialoog-sluit disabled>Verwijderen</button></div></div>`, "im-x-dialoog-hoog"), "Voor een zware actie: de knop Verwijderen gaat pas aan als het woord exact is getypt en kleurt dan vloeiend vol. Het venster komt rustig omhoog in het midden; de focus blijft erin tot je sluit."),
  variant("Groot venster dat laadt", raam("Meldingscentrum · 3 nieuw", "Meldingen openen", `<div class="dialog dialog-groot im-x-dialoog-groot" role="dialog" aria-modal="true" aria-label="Meldingen" data-laden aria-busy="false">${kop("Meldingen")}<div class="dialog-body"><div class="skeletons" aria-hidden="true"><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton short"></div></div><div class="im-x-dialoog-inhoud"><ul><li><span>Btw-aangifte Q4</span><span class="badge badge-aandacht">31-01</span></li><li><span>Bankkoppeling verloopt</span><span class="badge badge-info">12 dagen</span></li><li><span>3 bonnetjes te boeken</span><span class="badge badge-neutraal">nieuw</span></li></ul></div></div></div>`), "Het grote formaat vult bijna het hele kader; terwijl de inhoud laadt staat er een skelet op dezelfde plek, dat daarna wegvloeit onder de echte meldingen. Geen verspringende hoogte."),
  variant("Twee stappen in één venster", raam("Instellingen · AI", "AI instellen", `<div class="dialog im-x-dialoog-midden im-x-dialoog-stappen" role="dialog" aria-modal="true" aria-labelledby="im-x-dialoog-t4" data-i="0">${kop('<span id="im-x-dialoog-t4">AI instellen</span>', '<p class="muted" data-teller aria-live="polite">Stap 1 van 2</p>')}<div class="dialog-body"><div data-stap><fieldset class="im-x-dialoog-keus" style="border:0;margin:0;padding:0"><legend class="label" style="margin-bottom:6px">Kies een aanbieder</legend><label><input type="radio" name="im-x-dialoog-aanb" checked>Lokaal model</label><label><input type="radio" name="im-x-dialoog-aanb">Eigen sleutel</label></fieldset></div><div data-stap hidden><p>Per functie geef je apart toestemming. AI stelt alleen voor; boeken doe je zelf.</p></div></div><div class="dialog-foot"><button type="button" class="btn btn-secondary" data-im-x-dialoog-terug hidden>Vorige</button><button type="button" class="btn btn-primary" data-im-x-dialoog-verder>Volgende</button></div></div>`, "im-x-dialoog-hoog"), "Een venster met ondertitel Stap 1 van 2; de tweede stap schuift binnen hetzelfde venster in, zonder nieuw venster. De keuze krijgt een zachte blauwe rand."),
  variant("Lade met tussenstanden", raam("Kassa · vandaag 4 bonnen", "Bonnen van vandaag", `<div class="dialog im-x-dialoog-lade" role="dialog" aria-modal="true" aria-label="Bonnen van vandaag" data-stand="half"><button type="button" class="im-x-dialoog-greep" data-im-x-dialoog-stand aria-label="Lade hoger of lager zetten (omhoog of omlaag slepen)"></button>${kop("Bonnen van vandaag")}<div class="dialog-body"><p>4 bonnen · totaal € 196,95</p><button type="button" class="btn btn-secondary im-x-dialoog-stand" data-im-x-dialoog-stand aria-expanded="false" data-eerste>Alle bonnen tonen</button><ul class="im-x-dialoog-bonnen" data-lijst inert><li><span>Kassabon 0412</span><span>€ 48,40</span></li><li><span>Kassabon 0413</span><span>€ 12,10</span></li><li><span>Kassabon 0414</span><span>€ 126,50</span></li><li><span>Kassabon 0415</span><span>€ 9,95</span></li></ul></div></div>`, "im-x-dialoog-hoog"), "Een lade met twee tussenstanden: hij opent half met alleen de samenvatting. Sleep de greep omhoog (of kies Alle bonnen tonen) voor de volledige lijst; omlaag slepen zet hem weer half en nog verder omlaag sluit hem. Met het toetsenbord wisselen pijl omhoog en omlaag op de greep de stand."),
];

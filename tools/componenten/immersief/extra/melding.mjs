// Melding: vijf aanvullende varianten op de standaard .alert (succes, aandacht, kritiek, info).
// Het pictogram is altijd een gevuld vlak in de toonkleur met een wit teken.
import { variant } from "../runtime.mjs";

export const css = `
.im-x-melding-m { width: 100%; max-width: 320px; display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 10px; position: relative; overflow: hidden; transition: opacity .4s, transform .4s cubic-bezier(.2,.8,.2,1), color .4s, background-color .4s, border-color .4s; }
.im-x-melding-m > div { min-width: 0; overflow-wrap: anywhere; }
.im-x-melding-m strong { display: block; }
.im-x-melding-ico { width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; background: currentColor; font-weight: 700; flex: none; }
.im-x-melding-ico span { color: #fff; font-size: .85rem; }
.im-x-melding-acties { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.im-x-melding-acties .btn, .im-x-melding-terug .btn { min-height: 44px; }
.im-x-melding-in { animation: im-x-melding-in .45s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-melding-in { from { opacity: 0; transform: translateY(6px); } }
/* 1. Sluitbaar */
.im-x-melding-sluit { position: absolute; top: 2px; right: 2px; width: 44px; height: 44px; border: 0; border-radius: 8px; background: none; color: inherit; font: inherit; font-size: 1.1rem; cursor: pointer; }
.im-x-melding-sluit:hover { background: rgba(0, 0, 0, .05); }
.im-x-melding-sluit:focus-visible, .im-x-melding-m .btn:focus-visible, .im-x-melding-code:focus-visible, .im-x-melding-open:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
.im-x-melding-metsluit { padding-right: 46px; }
.im-x-melding-weg { opacity: 0; transform: translateX(16px); pointer-events: none; }
.im-x-melding-terug { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; width: 100%; max-width: 320px; font-size: .82rem; color: var(--on-surface-variant); }
.im-x-melding-plek { display: grid; width: 100%; max-width: 320px; }
.im-x-melding-plek > * { grid-area: 1 / 1; }
/* 2. Opnieuw proberen */
.im-x-melding-draai { width: 14px; height: 14px; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: im-x-melding-draai .9s linear infinite; }
@keyframes im-x-melding-draai { to { transform: rotate(360deg); } }
.im-x-melding-wis { animation: im-x-melding-wis .45s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-melding-wis { from { opacity: .2; transform: scale(.6); } }
/* 3. Foutcode */
.im-x-melding-code { display: inline-flex; flex-wrap: wrap; align-items: center; justify-content: flex-start; gap: 0 8px; min-height: 44px; max-width: 100%; margin-top: 8px; padding: 4px 10px; text-align: left; border: 1px dashed var(--kritiek-rand); border-radius: 6px; background: var(--surface-lowest); color: inherit; font: inherit; font-family: var(--mono); font-size: .78rem; cursor: copy; }
.im-x-melding-code b, .im-x-melding-cd { white-space: nowrap; }
.im-x-melding-code b { font-family: var(--font); font-weight: 600; transition: opacity .3s; }
.im-x-melding-lees { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
/* 4. Uitklapbare details */
.im-x-melding-open { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; margin-top: 4px; padding: 0; border: 0; background: none; color: inherit; font: inherit; font-weight: 600; cursor: pointer; }
.im-x-melding-open::after { content: ""; width: 7px; height: 7px; border: solid currentColor; border-width: 0 2px 2px 0; transform: translateY(-2px) rotate(45deg); transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.im-x-melding-open[aria-expanded="true"]::after { transform: translateY(1px) rotate(225deg); }
.im-x-melding-lijst { margin: 2px 0 0; padding-left: 18px; }
.im-x-melding-lijst li { animation: im-x-melding-in .4s cubic-bezier(.2,.8,.2,1) both; }
.im-x-melding-lijst li:nth-child(2) { animation-delay: .08s; }
/* 5. Stil bijwerkend */
.im-x-melding-stil { display: grid; gap: 8px; width: 100%; max-width: 320px; }
.im-x-melding-stil .group .input { text-align: right; font-variant-numeric: tabular-nums; min-width: 0; }
.im-x-melding-stil .im-x-melding-m { max-width: none; }
.im-x-melding-stil .im-x-melding-ico span { transition: opacity .3s; }
.im-x-melding-num { font-variant-numeric: tabular-nums; white-space: nowrap; }
.im-x-melding-acties[hidden], .im-x-melding-terug[hidden], .im-x-melding-lijst[hidden] { display: none; }
@media (prefers-reduced-motion: reduce) { .im-x-melding-m { transition: none; } .im-x-melding-in, .im-x-melding-wis, .im-x-melding-lijst li { animation: none; } }
`;

export const js = `
(() => {
  const flits = (el, k) => { el.classList.remove(k); void el.offsetWidth; el.classList.add(k); };
  const zet = (m, toon) => { m.classList.remove("alert-succes", "alert-aandacht", "alert-kritiek", "alert-info"); m.classList.add("alert-" + toon); };
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : null; if (!t) return;
    // 1. Sluiten en ongedaan maken.
    const sluit = t.closest(".im-x-melding-sluit");
    if (sluit) { const plek = sluit.closest(".im-x-melding-plek"); const mm = plek.querySelector(".im-x-melding-m"); mm.classList.add("im-x-melding-weg"); mm.inert = true; const terug = plek.querySelector(".im-x-melding-terug"); terug.hidden = false; flits(terug, "im-x-melding-in"); terug.querySelector("button").focus({ preventScroll: true }); }
    const herstel = t.closest("[data-im-x-melding-herstel]");
    if (herstel) { const plek = herstel.closest(".im-x-melding-plek"); plek.querySelector(".im-x-melding-terug").hidden = true; const m = plek.querySelector(".im-x-melding-m"); m.classList.remove("im-x-melding-weg"); m.inert = false; m.querySelector(".im-x-melding-sluit").focus({ preventScroll: true }); }
    // 2. Opnieuw proberen: bezig, daarna hersteld.
    const opnieuw = t.closest("[data-im-x-melding-opnieuw]");
    if (opnieuw && opnieuw.getAttribute("aria-busy") !== "true") {
      const m = opnieuw.closest(".im-x-melding-m");
      opnieuw.setAttribute("aria-disabled", "true"); opnieuw.setAttribute("aria-busy", "true"); opnieuw.innerHTML = "<span class='im-x-melding-draai' aria-hidden='true'></span> Verbinden…";
      setTimeout(() => {
        zet(m, "succes"); m.setAttribute("role", "status");
        m.querySelector("strong").textContent = "De verbinding is hersteld.";
        m.querySelector("p").textContent = "Uw wijzigingen zijn bewaard.";
        const ico = m.querySelector(".im-x-melding-ico span"); ico.textContent = "\\u2713"; flits(ico.parentElement, "im-x-melding-wis");
        opnieuw.closest(".im-x-melding-acties").hidden = true;
        m.tabIndex = -1; m.focus({ preventScroll: true });
      }, 1400);
    }
    // 3. Foutcode kopiëren.
    const code = t.closest(".im-x-melding-code");
    if (code) {
      const b = code.querySelector("b"), lees = code.parentNode.querySelector(".im-x-melding-lees");
      const klaar = (ok) => { b.textContent = ok ? "Gekopieerd" : "Kopiëren lukte niet"; lees.textContent = ok ? "Foutcode gekopieerd." : "Kopiëren van de foutcode lukte niet."; flits(b, "im-x-melding-in"); clearTimeout(b._t); b._t = setTimeout(() => { b.textContent = "Kopieer"; lees.textContent = ""; }, 2200); };
      try { navigator.clipboard.writeText(code.dataset.code).then(() => klaar(true), () => klaar(false)); } catch { klaar(false); }
    }
    // 4. Details uitklappen.
    const open = t.closest(".im-x-melding-open");
    if (open) { const lijst = document.getElementById(open.getAttribute("aria-controls")); const nu = open.getAttribute("aria-expanded") !== "true"; open.setAttribute("aria-expanded", String(nu)); lijst.hidden = !nu; open.firstChild.textContent = nu ? "Verberg de punten " : "Toon de 2 punten "; }
  });
  // 5. Stil bijwerken: debet en credit vergelijken zonder live-regio.
  // Bedragen in gehele centen (BigInt), nooit als floating point (I1).
  // Leest een bedrag zoals leesBedrag in packages/ui/src/invoer-bedrag.ts: een punt is alleen een duizendtal
  // in groepen van drie, hoogstens twee decimalen, hoogstens 14 gehele cijfers. Anders een reden, geen raadwerk.
  const naarCent = (t) => {
    let s = t.replace(/\\u00a0/g, " ").trim(); if (s.startsWith("€")) s = s.slice(1).trim();
    if (s === "") return { reden: "leeg" };
    let neg = false; if (s[0] === "-" || s[0] === "\\u2212") { neg = true; s = s.slice(1).trim(); }
    if (!/^[0-9.,]+$/.test(s)) return { reden: "ongeldig" };
    const delen = s.split(","); if (delen.length > 2) return { reden: "ongeldig" };
    const geheel = delen[0], fractie = delen[1] || "";
    if (geheel === "" || (delen.length === 2 && fractie === "")) return { reden: "ongeldig" };
    if (fractie.includes(".")) return { reden: "groepering" };
    if (geheel.includes(".") && !/^\\d{1,3}(\\.\\d{3})+$/.test(geheel)) return { reden: "groepering" };
    if (fractie.length > 2) return { reden: "decimalen" };
    const cijfers = geheel.replace(/\\./g, "").replace(/^0+(?=\\d)/, "");
    if (cijfers.length > 14) return { reden: "te_groot" };
    const c = BigInt(cijfers) * 100n + BigInt(fractie.padEnd(2, "0"));
    return { cent: neg ? -c : c };
  };
  const uitleg = { ongeldig: "Gebruik alleen cijfers en één komma, bijvoorbeeld 1.210,00.", groepering: "Een punt is alleen een duizendtal, bijvoorbeeld 1.210,00.", decimalen: "Een bedrag heeft hooguit twee decimalen.", te_groot: "Dit bedrag is te groot." };
  const opm = (c) => "€\\u00a0" + (c / 100n).toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, ".") + "," + String((c < 0n ? -c : c) % 100n).padStart(2, "0");
  const stil = (wortel) => {
    const debet = naarCent(wortel.dataset.debet).cent, kr = naarCent(wortel.querySelector("input").value), credit = kr.cent === undefined ? null : kr.cent, m = wortel.querySelector(".im-x-melding-m");
    const titel = m.querySelector("strong"), toelichting = m.querySelector("p"), ico = m.querySelector(".im-x-melding-ico span");
    if (credit === null) { const leeg = kr.reden === "leeg"; zet(m, leeg ? "info" : "aandacht"); ico.textContent = leeg ? "i" : "!"; titel.textContent = leeg ? "Vul het creditbedrag in." : "Dit bedrag is niet geldig."; toelichting.textContent = leeg ? "Bijvoorbeeld 1.210,00." : uitleg[kr.reden]; return; }
    const ok = credit === debet; zet(m, ok ? "succes" : "aandacht"); ico.textContent = ok ? "\\u2713" : "!";
    titel.textContent = ok ? "Debet en credit zijn gelijk." : "Debet en credit verschillen.";
    toelichting.innerHTML = ok ? "De boeking sluit." : "Verschil <span class='im-x-melding-num'></span>.";
    if (!ok) toelichting.querySelector("span").textContent = opm(debet > credit ? debet - credit : credit - debet);
  };
  document.addEventListener("input", (e) => { const w = e.target.closest && e.target.closest("[data-im-x-melding-stil]"); if (w) stil(w); });
  document.querySelectorAll("[data-im-x-melding-stil]").forEach(stil);
  // Opnieuw afspelen: begintoestand terug.
  document.addEventListener("im-herspeel", (e) => {
    const f = e.target;
    f.querySelectorAll(".im-x-melding-plek").forEach((plek) => { plek.querySelector(".im-x-melding-terug").hidden = true; const mm = plek.querySelector(".im-x-melding-m"); mm.classList.remove("im-x-melding-weg"); mm.inert = false; });
    f.querySelectorAll("[data-im-x-melding-retry]").forEach((m) => {
      zet(m, "aandacht"); m.setAttribute("role", "alert");
      m.querySelector("strong").textContent = "De verbinding is verbroken."; m.querySelector("p").textContent = "Uw wijzigingen staan lokaal klaar.";
      m.querySelector(".im-x-melding-ico span").textContent = "!";
      const acties = m.querySelector(".im-x-melding-acties"); acties.hidden = false;
      const k = acties.querySelector("button"); k.removeAttribute("aria-disabled"); k.removeAttribute("aria-busy"); k.textContent = "Opnieuw proberen";
    });
  });
})();
`;

export const varianten = [
  variant("Sluitbaar met ongedaan maken", `<div class="im-x-melding-plek"><div class="alert alert-succes im-x-melding-m im-x-melding-metsluit im-x-melding-in" role="status"><span class="im-x-melding-ico" aria-hidden="true"><span>✓</span></span><div><strong>De factuur is opgeslagen.</strong><p>F-2026-0142 staat bij de concepten.</p></div><button type="button" class="im-x-melding-sluit" aria-label="Melding sluiten">×</button></div><p class="im-x-melding-terug" hidden>Melding gesloten. <button type="button" class="btn btn-text" data-im-x-melding-herstel>Toon opnieuw</button></p></div>`,
    "De sluitknop (44 px) laat de melding zacht naar rechts wegglijden; op dezelfde plek verschijnt een regel om haar terug te halen. De focus blijft op een logische plek."),
  variant("Opnieuw proberen", `<div class="alert alert-aandacht im-x-melding-m im-x-melding-in" role="alert" data-im-x-melding-retry><span class="im-x-melding-ico" aria-hidden="true"><span>!</span></span><div><strong>De verbinding is verbroken.</strong><p>Uw wijzigingen staan lokaal klaar.</p><div class="im-x-melding-acties"><button type="button" class="btn btn-secondary" data-im-x-melding-opnieuw>Opnieuw proberen</button></div></div></div>`,
    "De herstelknop toont een draaiende cirkel zolang het bezig is; daarna kleurt de melding zacht over naar succes en verandert de tekst. Kleur, pictogram en tekst veranderen samen."),
  variant("Foutcode kopiëren", `<div class="alert alert-kritiek im-x-melding-m im-x-melding-in" role="alert"><span class="im-x-melding-ico" aria-hidden="true"><span>!</span></span><div><strong>De boeking is geweigerd.</strong><p>De periode oktober is afgesloten.</p><button type="button" class="im-x-melding-code" data-code="BH-PER-0412"><span class="im-x-melding-cd">BH-PER-0412</span> <b>Kopieer</b></button><span class="im-x-melding-lees" role="status"></span></div></div>`,
    "Een technische foutcode voor support staat in een klein gestippeld vlak; een klik kopieert haar en de knop zegt kort Gekopieerd. De uitleg blijft in gewone taal."),
  variant("Uitklapbare punten", `<div class="alert alert-aandacht im-x-melding-m im-x-melding-in" role="alert"><span class="im-x-melding-ico" aria-hidden="true"><span>!</span></span><div><strong>De btw-aangifte is nog niet compleet.</strong><button type="button" class="im-x-melding-open" aria-expanded="false" aria-controls="im-x-melding-punten">Toon de 2 punten </button><ul class="im-x-melding-lijst" id="im-x-melding-punten" hidden><li>Rubriek 1a heeft geen omzet.</li><li>Er staan 3 inkoopfacturen zonder btw-code.</li></ul></div></div>`,
    "Een korte titel met een knop die de punten uitklapt; de punten schuiven na elkaar in en de pijl draait mee. Houdt de melding compact tot de gebruiker meer wil weten."),
  variant("Stil bijwerkend", `<div class="im-x-melding-stil" data-im-x-melding-stil data-debet="1.210,00"><div class="field"><label class="label" for="im-x-melding-credit">Credit (debet is € 1.210,00)</label><div class="group"><span class="addon" aria-hidden="true">€</span><input class="input" id="im-x-melding-credit" inputmode="decimal" value="1.200,00"></div></div><div class="alert alert-aandacht im-x-melding-m"><span class="im-x-melding-ico" aria-hidden="true"><span>!</span></span><div><strong>Debet en credit verschillen.</strong><p>Verschil <span class="im-x-melding-num">€&nbsp;10,00</span>.</p></div></div></div>`,
    "Een uitkomst die bij elke toets opnieuw wordt bepaald: de melding kleurt zacht om zonder live-regio, zodat een schermlezer niet bij elke toets praat (prop stil). Typ 1.210,00."),
];

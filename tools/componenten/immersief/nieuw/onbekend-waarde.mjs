// Kandidaat-component Onbekende waarde: vijf sobere toestanden plus acht immersieve varianten.
// Ontwerpverkenning (status ONTWERP), geen implementatie in packages/ui (CLAUDE.md §2.1, §4.12).
// Alleen transform en opacity worden geanimeerd, eenmalig; niets loopt eindeloos.
import { variant, staat } from "../runtime.mjs";

export const css = `
.nw-onbekend-waarde-w { display: inline-flex; align-items: center; gap: 6px; max-width: 100%; min-height: 24px; padding: 2px 8px; border-radius: 6px; font-size: .86rem; font-weight: 500; line-height: 1.3; color: var(--on-surface-variant); white-space: nowrap; font-family: inherit; }
.nw-onbekend-waarde-onbekend { border: 1px dashed var(--outline); background: var(--surface-low); }
.nw-onbekend-waarde-leeg { padding-inline: 0; font-style: italic; }
.nw-onbekend-waarde-geenrecht { border: 1px solid var(--outline-variant); background: var(--surface); }
.nw-onbekend-waarde-glyph { flex: none; display: inline-grid; place-items: center; width: 16px; height: 16px; border-radius: 50%; border: 1px solid currentColor; font-size: .68rem; font-weight: 700; font-style: normal; line-height: 1; }
.nw-onbekend-waarde-leeg .nw-onbekend-waarde-glyph { border: 0; width: 12px; font-size: 1rem; }
.nw-onbekend-waarde-geenrecht .nw-onbekend-waarde-glyph { border: 0; width: 14px; height: 14px; }
.nw-onbekend-waarde-glyph svg { display: block; width: 14px; height: 14px; }
.nw-onbekend-waarde-groot { min-height: 36px; padding: 4px 12px; font-size: 1.15rem; font-weight: 600; }
.nw-onbekend-waarde-groot .nw-onbekend-waarde-glyph { width: 22px; height: 22px; font-size: .9rem; }
.nw-onbekend-waarde-kaart { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; width: 100%; min-width: 0; margin: 0; padding: 14px 16px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.nw-onbekend-waarde-kaart dt, .nw-onbekend-waarde-label { margin: 0; font-size: .74rem; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.nw-onbekend-waarde-kaart dd { margin: 0; max-width: 100%; }
.nw-onbekend-waarde-uitleg { margin: 0; font-size: .8rem; color: var(--on-surface-variant); max-width: 52ch; }
.nw-onbekend-waarde-velden { display: grid; gap: 0; width: 100%; margin: 0; }
.nw-onbekend-waarde-velden > div { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 12px; padding: 10px 0; border-bottom: 1px solid var(--outline-variant); min-width: 0; }
.nw-onbekend-waarde-velden > div:last-child { border-bottom: 0; }
.nw-onbekend-waarde-velden dt { font-size: .86rem; color: var(--on-surface-variant); }
.nw-onbekend-waarde-velden dd { margin: 0; font-size: .9rem; min-width: 0; }
.state:has(.nw-onbekend-waarde-breed) { grid-column: 1 / -1; }
.nw-onbekend-waarde-scroll { width: 100%; max-width: 100%; overflow-x: auto; border: 1px solid var(--outline-variant); border-radius: 10px; background: linear-gradient(to right, var(--surface-lowest) 30%, transparent) left center / 24px 100% no-repeat local, linear-gradient(to left, var(--surface-lowest) 30%, transparent) right center / 24px 100% no-repeat local, radial-gradient(farthest-side at 0 50%, rgba(0,0,0,.22), transparent) left center / 10px 100% no-repeat scroll, radial-gradient(farthest-side at 100% 50%, rgba(0,0,0,.22), transparent) right center / 10px 100% no-repeat scroll; }
@media (max-width: 400px) { .nw-onbekend-waarde-scroll .table th, .nw-onbekend-waarde-scroll .table td { padding: 8px 6px; font-size: .84rem; } .nw-onbekend-waarde-scroll .table td:nth-child(2) { white-space: normal; } .nw-onbekend-waarde-scroll .nw-onbekend-waarde-dk { display: none; } .nw-onbekend-waarde-scroll .nw-onbekend-waarde-dd { display: block; font-size: .74rem; color: var(--on-surface-variant); } }
.nw-onbekend-waarde-dd { display: none; }
.nw-onbekend-waarde-scroll:focus-visible, .nw-onbekend-waarde-vak :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.nw-onbekend-waarde-scroll .table th, .nw-onbekend-waarde-scroll .table td { padding: 8px 10px; }
.nw-onbekend-waarde-scroll .table td.amount, .nw-onbekend-waarde-scroll .table th.amount { text-align: right; white-space: nowrap; }
.nw-onbekend-waarde-scroll .table td.amount .nw-onbekend-waarde-w { justify-content: flex-end; }
.nw-onbekend-waarde-scroll caption { padding: 8px 10px; text-align: left; font-size: .8rem; color: var(--on-surface-variant); }
.nw-onbekend-waarde-tel { position: relative; overflow: hidden; width: 100%; max-width: 320px; margin: 0 auto; padding: 12px 10px 14px; border: 1px solid var(--outline-variant); border-radius: 22px; background: var(--surface); }
.nw-onbekend-waarde-tel-kop { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin: 0 4px 10px; font-size: .78rem; color: var(--on-surface-variant); }
.nw-onbekend-waarde-tel-kop strong { color: var(--on-surface); font-size: .95rem; }
.nw-onbekend-waarde-rij { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(130px, 100%), 1fr)); gap: 8px; margin: 0; }
.nw-onbekend-waarde-rij .nw-onbekend-waarde-kaart { padding: 12px 10px; }
.nw-onbekend-waarde-getal { margin: 0; font-size: 1.15rem; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; color: var(--on-surface); }
.nw-onbekend-waarde-vak { width: 100%; max-width: 380px; min-width: 0; }
.nw-onbekend-waarde-vak [hidden] { display: none !important; }
.nw-onbekend-waarde-vak .btn { min-height: 44px; }
.nw-onbekend-waarde-vak .btn[aria-disabled="true"] { opacity: .55; cursor: not-allowed; }
.nw-onbekend-waarde-knop { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: 44px; padding: 0 12px; border: 0; border-radius: 8px; background: transparent; color: var(--secondary); font: inherit; font-size: .84rem; font-weight: 600; cursor: pointer; }
.nw-onbekend-waarde-knop:hover { background: var(--surface-low); }
/* 1 waarom-uitklap */
.im-x-onbekend-waarde-lijst { list-style: none; margin: 0; padding: 0; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.im-x-onbekend-waarde-lijst > li { padding: 4px 12px; border-bottom: 1px solid var(--outline-variant); }
.im-x-onbekend-waarde-lijst > li:last-child { border-bottom: 0; }
.im-x-onbekend-waarde-regel { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 2px 10px; min-height: 48px; }
.im-x-onbekend-waarde-regel > span:first-child { font-size: .86rem; color: var(--on-surface-variant); }
.im-x-onbekend-waarde-rechts { display: inline-flex; align-items: center; gap: 4px; flex-wrap: wrap; justify-content: flex-end; }
.im-x-onbekend-waarde-uit { margin: 0 0 8px; padding: 8px 10px; border-radius: 8px; background: var(--surface-low); font-size: .8rem; color: var(--on-surface); animation: im-x-onbekend-waarde-in .35s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-onbekend-waarde-in { from { opacity: 0; transform: translateY(-4px); } }
.im-x-onbekend-waarde-knop[aria-expanded="true"] .im-x-onbekend-waarde-pijl { transform: rotate(180deg); }
.im-x-onbekend-waarde-pijl { display: inline-block; transition: transform .3s cubic-bezier(.2,.8,.2,1); }
/* 2 leeg peilspoor */
.im-x-onbekend-waarde-spoor { position: relative; width: 100%; height: 8px; margin: 2px 0; border-radius: 999px; overflow: hidden; background: var(--surface-container); }
.im-x-onbekend-waarde-vul { position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(90deg, #00288e, #316bf3); transform-origin: left; transform: scaleX(.68); }
.im-x-onbekend-waarde-streep { position: absolute; inset: 0; border-radius: inherit; background: repeating-linear-gradient(135deg, #c9d6f5 0 4px, #eef3ff 4px 8px); }
.im-state.im-actief .im-x-onbekend-waarde-vul { animation: im-x-onbekend-waarde-vul 1s .1s cubic-bezier(.2,.8,.2,1) both; }
.im-state.im-actief .im-x-onbekend-waarde-streep { animation: im-x-onbekend-waarde-in .8s .2s ease-out both; }
@keyframes im-x-onbekend-waarde-vul { from { transform: scaleX(0); } }
.im-x-onbekend-waarde-stip { margin: 0; font-size: .74rem; color: var(--on-surface-variant); }
/* 3 hiaten in tabel */
.im-x-onbekend-waarde-hiaat { background: repeating-linear-gradient(135deg, #eef3ff 0 5px, #f8faff 5px 10px); }
.im-x-onbekend-waarde-tabelkop { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 10px; margin-bottom: 6px; }
.im-x-onbekend-waarde-filter { display: inline-flex; align-items: center; min-height: 44px; padding: 0 12px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); color: var(--on-surface-variant); font: inherit; font-size: .8rem; font-weight: 600; cursor: pointer; }
.im-x-onbekend-waarde-filter[aria-pressed="true"] { background: var(--surface-low); border-color: #8fa9e6; color: var(--primary); }
.im-x-onbekend-waarde-totaal td, .im-x-onbekend-waarde-totaal th { font-weight: 600; background: var(--surface-low); }
/* 4 vaststellen */
.im-x-onbekend-waarde-uitkomst { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; min-height: 68px; }
.im-x-onbekend-waarde-bedrag { margin: 0; font-size: 1.4rem; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; color: var(--on-surface); animation: im-x-onbekend-waarde-in .5s cubic-bezier(.2,.8,.2,1) both; }
.im-x-onbekend-waarde-balk { width: 100%; height: 6px; border-radius: 999px; background: var(--surface-container); overflow: hidden; }
.im-x-onbekend-waarde-balk::after { content: ""; display: block; height: 100%; width: 40%; border-radius: inherit; background: #8fa9e6; animation: im-x-onbekend-waarde-loop 1.1s ease-in-out infinite; }
@keyframes im-x-onbekend-waarde-loop { from { transform: translateX(-100%); } to { transform: translateX(250%); } }
/* 5 soortwisselaar */
.im-x-onbekend-waarde-keuze { display: flex; flex-wrap: wrap; gap: 4px; margin: 0 0 10px; padding: 3px; border-radius: 999px; background: var(--surface-low); border: 1px solid #e1e8f8; width: fit-content; max-width: 100%; }
.im-x-onbekend-waarde-keuze button { min-height: 44px; padding: 0 12px; border: 0; border-radius: 999px; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: .8rem; font-weight: 600; cursor: pointer; transition: background-color .3s, color .3s; }
.im-x-onbekend-waarde-keuze button[aria-pressed="true"] { background: var(--surface-lowest); color: var(--primary); box-shadow: 0 0 0 1px #c9d6f5; }
.im-x-onbekend-waarde-wissel { transition: opacity .2s, transform .3s cubic-bezier(.2,.8,.2,1); }
.im-x-onbekend-waarde-weg { opacity: 0; transform: translateY(4px); }
/* 6 telefoon met lade */
.im-x-onbekend-waarde-open { cursor: pointer; min-height: 44px; border-style: dashed; }
.im-x-onbekend-waarde-open:hover { background: var(--surface-container); }
.im-x-onbekend-waarde-lade { position: absolute; left: 0; right: 0; bottom: 0; z-index: 2; padding: 10px 14px 14px; border-top: 1px solid var(--outline-variant); border-radius: 18px 18px 0 0; background: var(--surface-lowest); animation: im-x-onbekend-waarde-op .35s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-onbekend-waarde-op { from { transform: translateY(100%); } }
.im-x-onbekend-waarde-greep { width: 36px; height: 4px; margin: 0 auto 10px; border-radius: 2px; background: var(--outline-variant); }
.im-x-onbekend-waarde-lade h4 { margin: 0 0 4px; font-size: .95rem; }
.im-x-onbekend-waarde-lade p { margin: 0 0 10px; font-size: .82rem; color: var(--on-surface-variant); }
.im-x-onbekend-waarde-ruimte { min-height: 150px; }
/* 7 oorzaakketen */
.im-x-onbekend-waarde-keten { list-style: none; margin: 0 0 8px; padding: 0; display: grid; gap: 8px; }
.im-x-onbekend-waarde-keten > li { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 10px; min-height: 48px; padding: 8px 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); transition: border-color .3s, box-shadow .3s; }
.im-x-onbekend-waarde-keten > li > span:first-child { font-size: .86rem; color: var(--on-surface-variant); }
.im-x-onbekend-waarde-toon .im-x-onbekend-waarde-bron { border-color: #316bf3; box-shadow: 0 0 0 3px #dce9ff; }
.im-x-onbekend-waarde-verbinding { margin: 0 0 8px; font-size: .8rem; color: var(--on-surface); }
.im-x-onbekend-waarde-formule { font-size: .74rem; color: var(--on-surface-variant); }
/* 8 geen recht */
.im-x-onbekend-waarde-staven { display: grid; gap: 6px; width: 100%; margin: 6px 0; }
.im-x-onbekend-waarde-staaf { height: 10px; border-radius: 999px; background: var(--surface-container); transform-origin: left; }
.im-state.im-actief .im-x-onbekend-waarde-staaf { animation: im-x-onbekend-waarde-vul .8s cubic-bezier(.2,.8,.2,1) both; }
.im-x-onbekend-waarde-staaf:nth-child(2) { width: 72%; }
.im-x-onbekend-waarde-staaf:nth-child(3) { width: 48%; }
.im-x-onbekend-waarde-status { margin: 0; padding: 8px 10px; border-radius: 8px; border: 1px solid var(--info-rand); background: var(--info-vlak); color: var(--info-tekst); font-size: .8rem; }
@media (prefers-reduced-motion: reduce) { .im-x-onbekend-waarde-balk::after { animation: none; } }
`;

export const js = `(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nl = new Intl.NumberFormat("nl-NL");
  const eur = (c) => "\\u20ac\\u00a0" + nl.format(Math.floor(c / 100)) + "," + String(c % 100).padStart(2, "0");
  const slot = '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="7" width="10" height="7" rx="1.5"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>';
  const SOORT = {
    onbekend: ["nw-onbekend-waarde-onbekend", "?", "Onbekend", "De waarde is niet vastgesteld. Er is geen nul ingevuld."],
    leeg: ["nw-onbekend-waarde-leeg", "\\u2013", "Niet ingevuld", "Dit veld is leeg gelaten. Het kan ingevuld worden."],
    geenrecht: ["nw-onbekend-waarde-geenrecht", slot, "Geen toegang", "Uw rol mag deze waarde niet zien."]
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("button");
    if (!t || !t.closest(".nw-onbekend-waarde-vak")) return;
    const fig = t.closest(".im-state");
    if (!fig) return;
    // 1 waarom
    if (t.matches(".im-x-onbekend-waarde-waarom")) {
      const paneel = fig.querySelector("#" + t.getAttribute("aria-controls"));
      const open = t.getAttribute("aria-expanded") !== "true";
      t.setAttribute("aria-expanded", String(open));
      paneel.hidden = !open;
      return;
    }
    // 3 filter
    if (t.matches(".im-x-onbekend-waarde-filter")) {
      const aan = t.getAttribute("aria-pressed") !== "true";
      t.setAttribute("aria-pressed", String(aan));
      fig.querySelectorAll("tbody tr").forEach((r) => { r.hidden = aan && !r.hasAttribute("data-onbekend"); });
      fig.querySelector(".im-x-onbekend-waarde-meld").textContent = aan ? "Alleen de onbekende regels worden getoond." : "Alle regels worden getoond.";
      return;
    }
    // 4 vaststellen
    if (t.matches(".im-x-onbekend-waarde-bepaal")) {
      const uit = fig.querySelector(".im-x-onbekend-waarde-uitkomst");
      if (uit.getAttribute("aria-busy") === "true") return;
      if (t.dataset.stand === "klaar") { zetOnbekend(fig); return; }
      uit.setAttribute("aria-busy", "true");
      t.setAttribute("aria-disabled", "true");
      uit.innerHTML = '<span class="nw-onbekend-waarde-w nw-onbekend-waarde-onbekend">Wordt berekend\\u2026</span><span class="im-x-onbekend-waarde-balk" aria-hidden="true"></span>';
      fig._tijd = setTimeout(() => {
        const cent = 1240000 + 184250 - 62075 - 9890;
        uit.setAttribute("aria-busy", "false");
        uit.innerHTML = '<p class="im-x-onbekend-waarde-bedrag">' + eur(cent) + '</p><p class="nw-onbekend-waarde-uitleg">Beginsaldo \u20ac\u00a012.400,00 plus \u20ac\u00a01.842,50 min \u20ac\u00a0620,75 en \u20ac\u00a098,90.</p>';
        t.removeAttribute("aria-disabled"); t.dataset.stand = "klaar"; t.textContent = "Uitkomst wissen";
      }, rustig ? 200 : 1200);
      return;
    }
    // 5 soort
    if (t.matches("[data-soort]")) {
      const groep = t.closest(".im-x-onbekend-waarde-keuze");
      groep.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === t)));
      const w = fig.querySelector(".im-x-onbekend-waarde-wissel");
      w.classList.add("im-x-onbekend-waarde-weg");
      setTimeout(() => {
        const s = SOORT[t.dataset.soort];
        const chip = w.querySelector(".nw-onbekend-waarde-w");
        chip.className = "nw-onbekend-waarde-w nw-onbekend-waarde-groot " + s[0];
        chip.querySelector(".nw-onbekend-waarde-glyph").innerHTML = s[1];
        chip.querySelector(".im-x-onbekend-waarde-tekst").textContent = s[2];
        w.querySelector(".nw-onbekend-waarde-uitleg").textContent = s[3];
        w.classList.remove("im-x-onbekend-waarde-weg");
      }, rustig ? 0 : 180);
      return;
    }
    // 6 lade
    if (t.matches(".im-x-onbekend-waarde-open")) {
      const lade = fig.querySelector(".im-x-onbekend-waarde-lade");
      lade.hidden = false; lade._opener = t; fig.querySelector(".nw-onbekend-waarde-tel").inert = true;
      lade.querySelector("button").focus({ preventScroll: true });
      return;
    }
    if (t.matches(".im-x-onbekend-waarde-dicht")) { sluit(fig); return; }
    // 7 oorzaak
    if (t.matches(".im-x-onbekend-waarde-oorzaak")) {
      const aan = t.getAttribute("aria-pressed") !== "true";
      t.setAttribute("aria-pressed", String(aan));
      fig.querySelector(".nw-onbekend-waarde-vak").classList.toggle("im-x-onbekend-waarde-toon", aan);
      fig.querySelector(".im-x-onbekend-waarde-verbinding").hidden = !aan;
      return;
    }
    // 8 aanvragen
    if (t.matches(".im-x-onbekend-waarde-vraag")) {
      if (t.getAttribute("aria-disabled") === "true") return;
      t.setAttribute("aria-disabled", "true");
      fig.querySelector(".im-x-onbekend-waarde-status").textContent = "Voorbeeld van een verzoek: er is niets verstuurd.";
    }
  });
  function sluit(fig) {
    const lade = fig.querySelector(".im-x-onbekend-waarde-lade");
    if (!lade || lade.hidden) return;
    lade.hidden = true;
    fig.querySelector(".nw-onbekend-waarde-tel").inert = false;
    if (lade._opener) lade._opener.focus({ preventScroll: true });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Tab" && e.target.closest && e.target.closest(".im-x-onbekend-waarde-lade")) { e.preventDefault(); e.target.focus({ preventScroll: true }); return; }
    if (e.key !== "Escape") return;
    const lade = e.target.closest && e.target.closest(".im-x-onbekend-waarde-lade");
    if (lade) sluit(lade.closest(".im-state"));
  });
  function zetOnbekend(fig) {
    clearTimeout(fig._tijd);
    const uit = fig.querySelector(".im-x-onbekend-waarde-uitkomst");
    const b = fig.querySelector(".im-x-onbekend-waarde-bepaal");
    uit.setAttribute("aria-busy", "false");
    uit.innerHTML = '<span class="nw-onbekend-waarde-w nw-onbekend-waarde-onbekend nw-onbekend-waarde-groot"><span class="nw-onbekend-waarde-glyph" aria-hidden="true">?</span>Onbekend</span><p class="nw-onbekend-waarde-uitleg">Het saldo is nog niet bepaald. Het is niet nul.</p>';
    b.removeAttribute("aria-disabled"); delete b.dataset.stand; b.textContent = "Saldo bepalen";
  }
  // Opnieuw afspelen: alles terug naar de beginstand.
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    if (!fig.querySelector || !fig.querySelector(".nw-onbekend-waarde-vak")) return;
    fig.querySelectorAll(".im-x-onbekend-waarde-waarom").forEach((b) => { b.setAttribute("aria-expanded", "false"); fig.querySelector("#" + b.getAttribute("aria-controls")).hidden = true; });
    fig.querySelectorAll(".im-x-onbekend-waarde-filter[aria-pressed=true]").forEach((b) => b.click());
    if (fig.querySelector(".im-x-onbekend-waarde-bepaal")) zetOnbekend(fig);
    fig.querySelectorAll(".im-x-onbekend-waarde-oorzaak[aria-pressed=true]").forEach((b) => b.click());
    sluit(fig);
    const v = fig.querySelector(".im-x-onbekend-waarde-vraag");
    if (v) { v.removeAttribute("aria-disabled"); fig.querySelector(".im-x-onbekend-waarde-status").textContent = "Nog niets aangevraagd."; }
  });
})();`;

// Hulpjes voor de opmaak.
const SLOT = `<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="7" width="10" height="7" rx="1.5"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>`;
const onb = (tekst = "Onbekend", extra = "") =>
  `<span class="nw-onbekend-waarde-w nw-onbekend-waarde-onbekend${extra}"><span class="nw-onbekend-waarde-glyph" aria-hidden="true">?</span>${tekst}</span>`;
const leeg = (tekst = "Niet ingevuld") =>
  `<span class="nw-onbekend-waarde-w nw-onbekend-waarde-leeg"><span class="nw-onbekend-waarde-glyph" aria-hidden="true">–</span>${tekst}</span>`;
const geen = (tekst = "Geen toegang") =>
  `<span class="nw-onbekend-waarde-w nw-onbekend-waarde-geenrecht"><span class="nw-onbekend-waarde-glyph">${SLOT}</span>${tekst}</span>`;
const bd = (t) => `<span style="white-space:nowrap">${t}</span>`;
const uit = (t) => `<p class="nw-onbekend-waarde-uitleg">${t}</p>`;
const kaart = (label, waarde, uitleg = "") =>
  `<dl class="nw-onbekend-waarde-kaart"><dt>${label}</dt><dd>${waarde}</dd>${uitleg ? `<dd>${uit(uitleg)}</dd>` : ""}</dl>`;
const vakje = (inhoud) => `<div class="nw-onbekend-waarde-vak">${inhoud}</div>`;
const tel = (titel, inhoud, extra = "") =>
  `<div class="nw-onbekend-waarde-tel"><p class="nw-onbekend-waarde-tel-kop"><strong>${titel}</strong><span>Alleen lezen</span></p>${inhoud}${extra}</div>`;
const SKB = `<div class="nw-onbekend-waarde-rij" role="group" aria-label="Kerncijfers">`;

export const sectie = {
  titel: "Onbekende waarde",
  doel:
    "Eén herkenbare weergave voor een waarde die niet is vastgesteld, niet is ingevuld of niet getoond mag worden, met uitleg waarom. Nog geen component in packages/ui; nu kiest elke plek zelf tussen 'Onbekend', een streepje of een lege cel (59 bestanden tonen 'Onbekend' of een streepje als terugval, onder meer apps/web/src/paginas/KasPagina.tsx, apps/web/src/paginas/VasteActivaPagina.tsx en apps/mobiel/src/Diagnostiek.tsx). Een onbekende waarde wordt nooit als 0 of als geslaagd getoond (CLAUDE.md G3).",
  props: [
    ["soort", "'onbekend' | 'leeg' | 'geen-recht'", "Welke reden: niet vastgesteld, niet ingevuld of geen recht om te zien. Bepaalt tekst, pictogram en omtrek."],
    ["uitleg", "string?", "Korte reden in gewone taal; staat naast de waarde of achter 'Waarom?'."],
    ["inline", "boolean (standaard waar)", "Waar: loopt mee met de tekst of cel. Onwaar: een groter blok in een kerncijfer."],
  ],
  staten: [
    staat(
      "Onbekend met uitleg",
      vakje(kaart("Saldo na boeking", onb("Onbekend", " nw-onbekend-waarde-groot"), "Het saldo van de kasrekening kon niet worden bepaald omdat het beginsaldo ontbreekt.")),
      "Gestippelde omtrek en een vraagteken: de waarde is niet vastgesteld. De uitleg staat er als tekst bij, niet alleen in een tooltip. Er staat nooit `€ 0,00`.",
    ),
    staat(
      "Leeg (niet ingevuld)",
      vakje(
        `<dl class="nw-onbekend-waarde-velden"><div><dt>Telefoon</dt><dd>${leeg()}</dd></div><div><dt>Contactpersoon</dt><dd>Fleur de Wit</dd></div><div><dt>Kenmerk</dt><dd>${leeg()}</dd></div></dl>`,
      ),
      "Een veld dat de gebruiker leeg liet. Geen streepje alleen: de woorden zijn voor schermlezers leesbaar, het streepje is versiering.",
    ),
    staat(
      "Geen recht om te zien",
      vakje(kaart("Brutoloon", geen(), "Uw rol heeft geen leesrecht op Salaris — Verloning.")),
      "Anders dan onbekend: de waarde bestaat wel, maar de rol mag haar niet zien. Slotpictogram en effen omtrek.",
    ),
    staat(
      "In een tabelcel",
      `<div class="nw-onbekend-waarde-vak nw-onbekend-waarde-breed" style="max-width:520px"><div class="nw-onbekend-waarde-scroll" role="region" aria-label="Kasboekingen" tabindex="0"><table class="table"><caption>Kasboekingen november</caption><thead><tr><th scope="col" class="nw-onbekend-waarde-dk">Datum</th><th scope="col">Omschrijving</th><th scope="col" class="amount">Bedrag</th></tr></thead><tbody><tr><td class="nw-onbekend-waarde-dk">03-11</td><td>Koffie en melk<span class="nw-onbekend-waarde-dd">03-11</span></td><td class="amount">${bd("€&nbsp;24,50")}</td></tr><tr><td class="nw-onbekend-waarde-dk">07-11</td><td>Kantoorartikelen<span class="nw-onbekend-waarde-dd">07-11</span></td><td class="amount">${onb()}</td></tr><tr><td class="nw-onbekend-waarde-dk">12-11</td><td>Postzegels<span class="nw-onbekend-waarde-dd">12-11</span></td><td class="amount">${bd("€&nbsp;18,75")}</td></tr></tbody></table></div></div>`,
      "Rechts uitgelijnd waar een bedrag zou staan, in dezelfde kolom als de bedragen. Onder 400 px staat de datum onder de omschrijving zodat het bedrag zichtbaar blijft; is de ruimte toch te krap, dan scrolt de tabel zijwaarts en toont een schaduw aan de rand dat er meer is.",
    ),
    staat(
      "In een kerncijfer (telefoonvorm)",
      tel(
        "Kasboek",
        `${SKB}${kaart("Banksaldo", `<p class="nw-onbekend-waarde-getal">€&nbsp;12.450,00</p>`)}${kaart("Kassaldo", onb("Onbekend", " nw-onbekend-waarde-groot"), "Geen beginsaldo.")}</div>`,
      ),
      "Naast een echt bedrag toont het kerncijfer dezelfde rustige weergave, in het groot. Het kerncijfer blijft even hoog; de tegel springt niet.",
    ),
  ],
  verbeterpunten: [
    "Eén woord, één pictogram en één omtrek voor 'niet vastgesteld' in plaats van 'Onbekend', '—' of een lege cel per scherm.",
    "Schermlezers lezen de woorden voor; een kaal streepje wordt als 'streepje' voorgelezen of overgeslagen.",
    "Onderscheid tussen onbekend, leeg en geen recht maakt zichtbaar waarom er geen getal staat, en voorkomt dat onbekend als nul wordt gelezen.",
  ],
};

const waarom = (n, label, tekst) =>
  `<li><div class="im-x-onbekend-waarde-regel"><span>${label}</span><span class="im-x-onbekend-waarde-rechts">${onb()}<button type="button" class="nw-onbekend-waarde-knop im-x-onbekend-waarde-waarom" aria-expanded="false" aria-controls="im-x-onbekend-waarde-p${n}">Waarom? <span class="im-x-onbekend-waarde-pijl" aria-hidden="true">▾</span></button></span></div><p class="im-x-onbekend-waarde-uit" id="im-x-onbekend-waarde-p${n}" hidden>${tekst}</p></li>`;

const rijTabel = (omschr, w, onbekend = false) =>
  `<tr${onbekend ? ' data-onbekend=""' : ""}><td>${omschr}</td><td class="amount${onbekend ? " im-x-onbekend-waarde-hiaat" : ""}">${w}</td></tr>`;

export const varianten = [
  variant(
    "Waarom-uitklap",
    vakje(
      `<ul class="im-x-onbekend-waarde-lijst">${waarom(1, "Saldo kas", "Het beginsaldo van de kas is niet vastgelegd, dus het saldo kan niet worden berekend.")}${waarom(2, "Btw te vorderen", "Twee inkoopfacturen hebben nog geen btw-code. Zodra die er is, rekent de rekenkern het bedrag.")}</ul>`,
    ),
    "De reden zit achter *Waarom?* in dezelfde regel. Werkt met tik, Enter en spatie; de knop meldt `aria-expanded`.",
  ),
  variant(
    "Leeg peilspoor",
    tel(
      "Doelen",
      `${SKB}<dl class="nw-onbekend-waarde-kaart"><dt>Reservering</dt><dd><p class="nw-onbekend-waarde-getal">68%</p></dd><dd style="width:100%"><div class="im-x-onbekend-waarde-spoor" role="img" aria-label="68 procent gevuld"><div class="im-x-onbekend-waarde-vul"></div></div></dd></dl><dl class="nw-onbekend-waarde-kaart"><dt>Buffer</dt><dd>${onb()}</dd><dd style="width:100%"><div class="im-x-onbekend-waarde-spoor" role="img" aria-label="Geen peil: er is geen doel vastgesteld"><div class="im-x-onbekend-waarde-streep"></div></div></dd></dl></div>`,
    ),
    "Naast een gevuld spoor toont het onbekende kerncijfer een gearceerd, leeg spoor: geen voortgang van nul, maar geen peil. Telefoonvorm.",
  ),
  variant(
    "Hiaten in een tabel",
    vakje(
      `<div class="im-x-onbekend-waarde-tabelkop"><span class="nw-onbekend-waarde-label">2 van 4 regels onbekend</span><button type="button" class="im-x-onbekend-waarde-filter" aria-pressed="false">Alleen onbekende regels</button></div><div class="nw-onbekend-waarde-scroll" role="region" aria-label="Kosten per post" tabindex="0"><table class="table"><thead><tr><th scope="col">Post</th><th scope="col" class="amount">Bedrag</th></tr></thead><tbody>${rijTabel("Huur", bd("€&nbsp;1.200,00"))}${rijTabel("Verzekering", onb(), true)}${rijTabel("Software", bd("€&nbsp;89,00"))}${rijTabel("Onderhoud", onb(), true)}</tbody><tfoot><tr class="im-x-onbekend-waarde-totaal"><th scope="row">Totaal</th><td class="amount">${onb()}</td></tr></tfoot></table></div><p class="nw-onbekend-waarde-uitleg im-x-onbekend-waarde-meld" role="status" style="margin-top:6px">Alle regels worden getoond.</p>`,
    ),
    "Gearceerde cellen en een totaal dat onbekend blijft zolang een regel onbekend is: het totaal telt de onbekende regels niet als nul.",
  ),
  variant(
    "Saldo bepalen",
    vakje(
      `<div class="nw-onbekend-waarde-kaart"><span class="nw-onbekend-waarde-label">Saldo na boeking</span><div class="im-x-onbekend-waarde-uitkomst" aria-live="polite" aria-busy="false">${onb("Onbekend", " nw-onbekend-waarde-groot")}${uit("Het saldo is nog niet bepaald. Het is niet nul.")}</div><button type="button" class="btn im-x-onbekend-waarde-bepaal">Saldo bepalen</button></div>`,
    ),
    "Onbekend wordt pas een bedrag nadat de rekenkern het heeft berekend, in gehele centen. In deze demo wordt de rekenkern nagebootst met vaste bedragen (de vier bedragen staan bij de uitkomst). De knop *Uitkomst wissen* zet het terug.",
  ),
  variant(
    "Soort kiezen",
    vakje(
      `<div class="im-x-onbekend-waarde-keuze" role="group" aria-label="Soort weergave"><button type="button" data-soort="onbekend" aria-pressed="true">Onbekend</button><button type="button" data-soort="leeg" aria-pressed="false">Leeg</button><button type="button" data-soort="geenrecht" aria-pressed="false">Geen recht</button></div><div class="nw-onbekend-waarde-kaart im-x-onbekend-waarde-wissel" aria-live="polite"><span class="nw-onbekend-waarde-label">Waarde</span><span class="nw-onbekend-waarde-w nw-onbekend-waarde-groot nw-onbekend-waarde-onbekend"><span class="nw-onbekend-waarde-glyph" aria-hidden="true">?</span><span class="im-x-onbekend-waarde-tekst">Onbekend</span></span><p class="nw-onbekend-waarde-uitleg">De waarde is niet vastgesteld. Er is geen nul ingevuld.</p></div>`,
    ),
    "De drie soorten naast elkaar te vergelijken op dezelfde plek: tekst, pictogram en omtrek wisselen vloeiend.",
  ),
  variant(
    "Lade op de telefoon",
    `<div class="nw-onbekend-waarde-vak" style="max-width:320px"><div class="nw-onbekend-waarde-tel im-x-onbekend-waarde-ruimte"><p class="nw-onbekend-waarde-tel-kop"><strong>Kasboek</strong><span>Alleen lezen</span></p>${SKB}${kaart("Banksaldo", `<p class="nw-onbekend-waarde-getal">€&nbsp;12.450,00</p>`)}${kaart("Kassaldo", `<button type="button" class="nw-onbekend-waarde-w nw-onbekend-waarde-onbekend im-x-onbekend-waarde-open"><span class="nw-onbekend-waarde-glyph" aria-hidden="true">?</span>Onbekend</button>`, "Tik voor uitleg.")}</div></div><div class="im-x-onbekend-waarde-lade" role="dialog" aria-modal="true" aria-labelledby="im-x-onbekend-waarde-lt" hidden><div class="im-x-onbekend-waarde-greep" aria-hidden="true"></div><h4 id="im-x-onbekend-waarde-lt">Waarom onbekend?</h4><p>Het beginsaldo van de kas ontbreekt, dus het saldo kan niet worden berekend.</p><button type="button" class="btn im-x-onbekend-waarde-dicht">Begrepen</button></div></div>`,
    "Op een telefoon past de uitleg niet naast de waarde: een lade onderin opent na een tik, sluit met een knop of Escape en geeft de focus terug.",
  ),
  variant(
    "Oorzaakketen",
    vakje(
      `<ul class="im-x-onbekend-waarde-keten"><li><span>Omzet</span>${bd("€&nbsp;48.200,00")}</li><li class="im-x-onbekend-waarde-bron"><span>Kosten</span>${onb()}</li><li><span>Resultaat <span class="im-x-onbekend-waarde-formule">(omzet min kosten)</span></span>${onb()}</li></ul><p class="im-x-onbekend-waarde-verbinding" id="im-x-onbekend-waarde-vb" hidden>Het resultaat is onbekend omdat de kosten onbekend zijn.</p><button type="button" class="nw-onbekend-waarde-knop im-x-onbekend-waarde-oorzaak" aria-pressed="false" aria-describedby="im-x-onbekend-waarde-vb">Toon oorzaak</button>`,
    ),
    "Onbekend plant zich voort: het resultaat wordt niet berekend met kosten van nul. *Toon oorzaak* markeert de bron en legt het uit.",
  ),
  variant(
    "Geen recht aanvragen",
    vakje(
      `<div class="nw-onbekend-waarde-kaart"><span class="nw-onbekend-waarde-label">Brutoloon</span>${geen()}<div class="im-x-onbekend-waarde-staven" aria-hidden="true"><div class="im-x-onbekend-waarde-staaf"></div><div class="im-x-onbekend-waarde-staaf"></div><div class="im-x-onbekend-waarde-staaf"></div></div><button type="button" class="btn im-x-onbekend-waarde-vraag">Toegang vragen</button><p class="im-x-onbekend-waarde-status" role="status">Nog niets aangevraagd.</p></div>`,
    ),
    "De vorm van de gegevens is zichtbaar, de waarden niet. Het aanvragen van toegang is een voorstel dat het product nog niet heeft; de knop laat alleen zien hoe het zou kunnen werken en verstuurt niets.",
  ),
];

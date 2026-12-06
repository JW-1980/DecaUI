// Nieuwe catalogussecties voor componenten die nu los in apps/web/src zijn gebouwd en nog niet in
// packages/ui bestaan (Tabbladen, Schakelaar). Ontwerp, geen implementatie in packages/ui (§2.1).
import { noottekst, variant } from "./runtime.mjs";

const esc = (w) =>
  String(w).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
const st = (titel, html, noot = "") =>
  `<figure class="state"><figcaption>${esc(titel)}</figcaption>${html}${noot ? `<p class="note">${noottekst(noot)}</p>` : ""}</figure>`;

const tab = (id, label, { sel = false, n = "", uit = false } = {}) =>
  `<button type="button" role="tab" id="t-${id}" aria-selected="${sel}" aria-controls="p-${id}" tabindex="${sel ? 0 : -1}" class="nw-tab"${uit ? " disabled" : ""}>${label}${n ? `<span class="nw-tel">${n}</span>` : ""}</button>`;
const lijst = (label, tabs) => `<div class="nw-tabs" role="tablist" aria-label="${esc(label)}">${tabs.join("")}</div>`;
const paneel = (id, tekst) => `<div class="nw-paneel" role="tabpanel" id="p-${id}" aria-labelledby="t-${id}" tabindex="0">${tekst}</div>`;

const sw = (label, { aan = false, uit = false, uitleg = "", id = "s" } = {}) =>
  `<button type="button" role="switch" class="nw-sw" aria-checked="${aan}" ${uitleg ? `aria-describedby="${id}-u"` : ""}${uit ? " disabled" : ""}><span class="nw-spoor" aria-hidden="true"><span class="nw-knop"></span></span><span class="nw-sw-tekst">${label}</span><span class="nw-sw-stand">${aan ? "Aan" : "Uit"}</span></button>${uitleg ? `<p class="note" id="${id}-u">${uitleg}</p>` : ""}`;

export const nieuweSecties = [
  {
    id: "tabbladen",
    titel: "Tabbladen",
    doel: "Wisselt tussen verwante weergaven op dezelfde pagina zonder te navigeren, met `role=tablist`, `role=tab` en `role=tabpanel`. Nog geen component in packages/ui; nu los gebouwd in 26 bestanden (o.a. apps/web/src/gemeenschap/RoomsPage.tsx, apps/web/src/gemeenschap/AdminPage.tsx, apps/web/src/gemeenschap/ChatAuth.tsx, apps/web/src/gemeenschap/experthulp/ExperthulpPage.tsx).",
    props: [
      ["label", "string", "Verplichte toegankelijke naam van de tablist (`aria-label`)."],
      ["tabs", "{ id; label; aantal?; uitgeschakeld? }[]", "De tabbladen; `aantal` toont een teller naast het label."],
      ["waarde", "string", "Id van het actieve tabblad (beheerd)."],
      ["onWijzig", "(id: string) => void", "Wordt aangeroepen bij klik of toetsenbordkeuze."],
      ["activering", "'automatisch' | 'handmatig'", "Automatisch: focus volgt selectie; handmatig: Enter of spatie bevestigt. Standaard automatisch."],
      ["children", "(id: string) => ReactNode", "Inhoud van het actieve paneel; het paneel krijgt `aria-labelledby` en `tabindex=0`."],
      ["Toetsenbord", "Pijl links/rechts, Home, End", "Roving tabindex: alleen het actieve tabblad staat in de tabvolgorde; uitgeschakelde tabbladen worden overgeslagen."],
    ],
    staten: [
      st("Standaard", lijst("Ruimtes", [tab("a", "Nu", { sel: true, n: 2 }), tab("b", "Aankomend", { n: 5 }), tab("c", "Afgelopen")]) + paneel("a", "Twee ruimtes zijn nu live."), "Actief tabblad: primaire onderstreping, `aria-selected=true`, minimaal 44px hoog."),
      st("Focus (toetsenbord)", lijst("Ruimtes", [tab("a", "Nu", { sel: true }), tab("b", "Aankomend").replace('class="nw-tab"', 'class="nw-tab nw-focus"'), tab("c", "Afgelopen")]) + paneel("a", "Pijl rechts verplaatst de focus."), "Zichtbare focusring; bij automatische activering volgt de selectie de focus."),
      st("Met tellers", lijst("Meldingen", [tab("a", "Open", { sel: true, n: 12 }), tab("b", "Opgelost", { n: 48 }), tab("c", "Archief", { n: 0 })]) + paneel("a", "Twaalf open meldingen."), "Een teller van 0 wordt weggelaten of neutraal getoond; de teller maakt deel uit van de toegankelijke naam."),
      st("Uitgeschakeld tabblad", lijst("Rapporten", [tab("a", "Balans", { sel: true }), tab("b", "W&amp;V"), tab("c", "Consolidatie", { uit: true })]) + paneel("a", "Consolidatie vraagt een tweede administratie."), "Uitgeschakeld: gedempte kleur, niet focusbaar; leg in het paneel uit waarom."),
      st("Smal scherm (scrollbaar)", `<div class="nw-smal">${lijst("Instellingen", [tab("a", "Algemeen", { sel: true }), tab("b", "Facturen"), tab("c", "Btw"), tab("d", "Gebruikers"), tab("e", "Koppelingen")])}</div>` + paneel("a", "Op 400px scrolt de lijst horizontaal; tabbladen breken niet af."), "De tablist scrolt zelf; de pagina krijgt geen horizontale scroll."),
    ],
    verbeterpunten: [
      "Eén component vervangt 26 losse implementaties met uiteenlopende toetsenbordafhandeling en onderstreping.",
      "Roving tabindex, `aria-controls` en paneel-`tabindex=0` zitten standaard in het component in plaats van per scherm.",
      "Bij ontbrekende `label` faalt het component in de ontwikkelmodus, zodat een tablist nooit zonder naam verschijnt.",
    ],
  },
  {
    id: "schakelaar",
    titel: "Schakelaar",
    kandidaat: false,
    bronbestand: "packages/ui/src/componenten/Schakelaar.tsx",
    exports: ["Schakelaar"],
    doel: "Zet een instelling direct aan of uit, met `role=switch` en `aria-checked`. Bestaat in packages/ui als `Schakelaar` (packages/ui/src/componenten/Schakelaar.tsx); vóór de bouw los gebouwd in 28 bestanden (o.a. apps/web/src/app/IkWilAanpassen.tsx, apps/web/src/paginas/AiGeheugenPagina.tsx, apps/web/src/paginas/winkel/Toestemming.tsx, apps/web/src/gemeenschap/experthulp/meekijken/MeekijkPaneel.tsx).",
    props: [
      ["label", "ReactNode", "Zichtbaar label; vormt de toegankelijke naam. Klikbaar op de hele rij."],
      ["aan", "boolean", "Huidige stand (beheerd); gespiegeld naar `aria-checked`."],
      ["onWijzig", "(aan: boolean) => void", "Wordt direct aangeroepen; de schakelaar vraagt zelf geen bevestiging."],
      ["uitleg", "ReactNode", "Hulptekst, gekoppeld met `aria-describedby`."],
      ["standTekst", "[string, string]", "Tekst naast de schakelaar voor uit en aan; standaard Uit en Aan. De stand is nooit alleen met kleur aangegeven."],
      ["disabled", "boolean", "Niet bedienbaar; behoudt de stand en toont de reden in `uitleg`."],
      ["Toetsenbord", "Spatie, Enter", "Wisselt de stand; focusring zichtbaar; hele rij minimaal 44px hoog."],
    ],
    staten: [
      st("Uit", sw("Automatisch indelen", { id: "s1" }), "Neutrale rand, knop links, tekst Uit."),
      st("Aan", sw("Automatisch indelen", { aan: true, id: "s2" }), "Primaire vulling, knop rechts, tekst Aan; `aria-checked=true`."),
      st("Focus (toetsenbord)", `<div class="nw-focus-rij">${sw("Namen tonen", { aan: true, id: "s3" })}</div>`, "Focusring rond de hele rij, niet alleen rond het spoor."),
      st("Met uitleg", sw("Namen zichtbaar voor deelnemers", { aan: true, id: "s4", uitleg: "Deelnemers zien elkaars naam tijdens het meekijken." }), "Uitleg via `aria-describedby`; wijzigt niet met de stand."),
      st("Uitgeschakeld", sw("Cloudsync", { uit: true, id: "s5", uitleg: "Alleen beschikbaar met een cloudwerkomgeving." }), "Gedempt en niet focusbaar; de stand blijft leesbaar en de reden staat erbij."),
    ],
    verbeterpunten: [
      "Eén component vervangt 28 varianten, waaronder `input type=checkbox role=switch` zonder vaste maat en knoppen met eigen spoor.",
      "Hele rij is klikbaar en minimaal 44px hoog; de stand staat ook als tekst, niet alleen in kleur.",
      "Beheerd (`aan`/`onWijzig`) om stille afwijking tussen scherm en opgeslagen instelling te voorkomen.",
    ],
  },
];

// De toestanden en varianten van Tabbladen hergebruiken korte id's; maak ze per figuur uniek en geef elk
// tabblad dat naar een paneel wijst ook echt een (verborgen) paneel, zodat `aria-controls` altijd klopt.
const tabsUniek = (html, voorvoegsel) => {
  const uniek = html.replace(/(id|aria-controls|aria-labelledby)="([tp])-([a-z0-9]+)"/g, `$1="${voorvoegsel}-$2-$3"`);
  const aanwezig = new Set([...uniek.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const ontbrekend = [...uniek.matchAll(/id="([^"]+)" aria-selected="([^"]*)" aria-controls="([^"]+)"[^>]*>([^<]+)/g)]
    .filter((m) => !aanwezig.has(m[3]))
    .map((m) => `<div class="nw-paneel nw-paneel-extra" role="tabpanel" id="${m[3]}" aria-labelledby="${m[1]}" tabindex="0"${m[2] === "true" ? "" : " hidden"}>Inhoud van het tabblad ${m[4].trim()}.</div>`)
    .join("");
  if (!ontbrekend) return uniek;
  // In een variant komen de panelen binnen het podium, in een toestand vóór de noot.
  const inPodium = uniek.lastIndexOf('</div><p class="note">');
  const voorNoot = uniek.lastIndexOf('<p class="note">');
  const eind = uniek.includes('class="im-podium"') && inPodium >= 0 ? inPodium : voorNoot >= 0 ? voorNoot : uniek.lastIndexOf("</figure>");
  return eind >= 0 ? uniek.slice(0, eind) + ontbrekend + uniek.slice(eind) : uniek;
};
nieuweSecties[0].staten = nieuweSecties[0].staten.map((html, i) => tabsUniek(html, `nw-tabbladen-${i}`));

export const css = `
.nw-tabs { display: flex; gap: 4px; border-bottom: 1px solid var(--outline-variant); overflow-x: auto; }
.nw-tab { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 12px; border: 0; border-bottom: 2px solid transparent; background: transparent; color: var(--on-surface-variant); font: inherit; font-weight: 600; white-space: nowrap; cursor: pointer; }
.nw-tab:hover:not(:disabled) { color: var(--on-surface); }
.nw-tab[aria-selected="true"] { color: var(--primary); border-bottom-color: var(--primary); }
.nw-tab:disabled { opacity: .5; cursor: not-allowed; }
.nw-tab.nw-focus { outline: 3px solid var(--primary); outline-offset: -3px; border-radius: 4px; }
.nw-tel { padding: 0 7px; border-radius: 999px; background: var(--surface-container); color: var(--on-surface); font-size: .75rem; }
.nw-paneel { padding: 14px 4px; }
.nw-smal { max-width: 300px; }
.nw-sw { display: inline-flex; align-items: center; gap: 12px; min-height: 44px; padding: 0 4px; border: 0; background: transparent; color: var(--on-surface); font: inherit; cursor: pointer; border-radius: 6px; }
.nw-sw:disabled { opacity: .55; cursor: not-allowed; }
.nw-sw:focus-visible { outline: 3px solid var(--primary); outline-offset: 2px; }
.nw-focus-rij .nw-sw { outline: 3px solid var(--primary); outline-offset: 2px; }
.nw-spoor { position: relative; display: inline-flex; align-items: center; width: 44px; height: 24px; flex: none; border-radius: 999px; border: 2px solid var(--outline); background: var(--surface-high); box-sizing: border-box; }
.nw-knop { width: 16px; height: 16px; margin-left: 2px; border-radius: 50%; background: var(--surface-lowest); box-shadow: 0 1px 2px rgba(0,0,0,.3); transition: transform .18s ease; }
.nw-sw[aria-checked="true"] .nw-spoor { background: var(--primary); border-color: var(--primary); }
.nw-sw[aria-checked="true"] .nw-knop { transform: translateX(20px); }
.nw-sw-stand { color: var(--on-surface-variant); font-size: .85rem; }
.nw-im-tabs { position: relative; display: inline-flex; padding: 4px; border-radius: 999px; background: var(--surface-container); }
.nw-im-tabs .nw-tab { position: relative; z-index: 1; border: 0; border-radius: 999px; }
.nw-im-tabs .nw-tab[aria-selected="true"] { color: #fff; background: var(--primary); }
.nw-glans { position: relative; overflow: hidden; }
.nw-glans::after { content: ""; position: absolute; inset: 0; background: radial-gradient(circle 60px at var(--mx) var(--my), rgba(255,255,255,.55), transparent); opacity: 0; transition: opacity .2s; pointer-events: none; }
.nw-glans:hover::after { opacity: 1; }
.nw-streep { position: relative; display: flex; width: 100%; border-bottom: 1px solid var(--outline-variant); }
.nw-streep::after { content: ""; position: absolute; left: 0; bottom: -1px; width: calc(100% / 3); height: 2px; background: var(--primary); transform: translateX(calc(var(--nw-i, 0) * 100%)); transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.nw-streep .nw-tab { flex: 1 1 0; justify-content: center; min-width: 0; border-bottom-color: transparent !important; }
.nw-paneel[hidden] { display: none; }
.nw-paneel-extra { flex: 1 0 100%; }
.nw-sw-gloed[aria-checked="true"] .nw-spoor { box-shadow: 0 0 0 4px rgba(0,40,142,.15); }
.nw-sw-gloed .nw-knop { transition: transform .22s cubic-bezier(.3,1.6,.5,1); }
.nw-sw-puls .nw-knop { position: relative; transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.nw-sw-puls .nw-knop::before, .nw-sw-puls .nw-knop::after { content: ""; position: absolute; inset: 0; box-sizing: border-box; border-radius: 50%; border: 2px solid #7fa3f5; opacity: 0; transform: scale(1); pointer-events: none; }
.nw-sw-puls[aria-checked="true"] .nw-knop::before, .nw-sw-puls[aria-checked="true"] .nw-knop::after { animation: nw-puls 2.8s cubic-bezier(.25,.6,.35,1) infinite; }
.nw-sw-puls[aria-checked="true"] .nw-knop::after { animation-delay: -1.4s; }
@keyframes nw-puls { 0% { transform: scale(1); opacity: 0; } 12% { opacity: .75; } 100% { transform: scale(2.1); opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .nw-streep::after { transition: none; } .nw-streep::after, .nw-sw-puls .nw-knop::before, .nw-sw-puls .nw-knop::after { animation: none !important; } .nw-knop { transition: none; } }
`;

const swIm = (extra, label, aan) =>
  `<button type="button" role="switch" class="nw-sw ${extra}" aria-checked="${aan}" data-im-wissel><span class="nw-spoor" aria-hidden="true"><span class="nw-knop"></span></span><span class="nw-sw-tekst">${label}</span></button>`;

export const varianten = {
  tabbladen: [
    variant("Glijdende pil", `<div class="nw-im-tabs nw-glans" data-im-spot role="tablist" aria-label="Periode">${tab("p1", "Week", { sel: true })}${tab("p2", "Maand")}${tab("p3", "Kwartaal")}</div>`, "Gesegmenteerde keuze met een lichtvlek die de aanwijzer volgt; klik of gebruik de pijltoetsen om te wisselen."),
    variant("Lopende streep", `<div class="nw-streep" role="tablist" aria-label="Weergave">${tab("w1", "Overzicht", { sel: true })}${tab("w2", "Details")}${tab("w3", "Historie")}</div>`, "De streep glijdt naar het gekozen tabblad (alleen transform); klik of gebruik de pijltoetsen."),
    variant("Kaartkanteling", `<div class="nw-glans" data-im-tilt="4" data-im-spot style="padding:8px;border-radius:12px;background:var(--surface-low)">${lijst("Rapporten", [tab("k1", "Balans", { sel: true }), tab("k2", "W&amp;V")])}</div>`, "Lichte 3D-kanteling met de aanwijzer; uit bij verminderde beweging."),
  ],
  schakelaar: [
    variant("Veerkracht", swIm("nw-sw-gloed", "Automatisch indelen", true), "De knop veert licht door en het spoor krijgt een zachte gloed; klik wisselt de stand."),
    variant("Pulserende stand", swIm("nw-sw-puls", "Meekijken toestaan", true), "Twee zachte ringen dijen om beurten uit de knop uit, elk begint en eindigt onzichtbaar, dus de lus loopt naadloos door zonder sprong (alleen transform en opacity). Toont dat de instelling actief is; stopt buiten beeld en bij verminderde beweging."),
    variant("Magneetrij", `<div data-im-magneet="6" data-im-rimpel style="position:relative;overflow:hidden;border-radius:10px;padding:4px 10px;background:var(--surface-low)">${swIm("", "Namen tonen", false)}</div>`, "Rij trekt licht mee met de aanwijzer en geeft een rimpel bij klikken."),
  ],
};

varianten.tabbladen = varianten.tabbladen.map((html, i) => tabsUniek(html, `im-x-tabbladen-v${i}`));

// Gedrag van de tabbladen in de toestanden en de eerste drie varianten: klik en pijltoetsen wisselen het tabblad
// (automatische activering, uitgeschakelde tabbladen worden overgeslagen). De varianten uit extra/tabbladen.mjs
// hebben hun eigen afhandeling en worden hier overgeslagen.
export const js = `(() => {
  const eigen = (el) => {
    const tab = el && el.closest && el.closest("#tabbladen [role=tab]");
    return tab && !tab.closest('[class*="im-x-tabbladen-"]') ? tab : null;
  };
  const kies = (tab, metFocus) => {
    const lijst = tab.closest("[role=tablist]");
    if (!lijst || tab.disabled) return;
    lijst.querySelectorAll("[role=tab]").forEach((t, i) => {
      const aan = t === tab;
      t.setAttribute("aria-selected", String(aan));
      t.tabIndex = aan ? 0 : -1;
      const paneel = document.getElementById(t.getAttribute("aria-controls"));
      if (paneel) paneel.hidden = !aan;
      if (aan) lijst.style.setProperty("--nw-i", String(i));
    });
    if (metFocus) tab.focus({ preventScroll: true });
  };
  document.addEventListener("click", (e) => {
    const tab = eigen(e.target);
    if (tab) kies(tab, false);
  });
  document.addEventListener("keydown", (e) => {
    const tab = eigen(e.target);
    if (!tab || !["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
    const tabs = [...tab.closest("[role=tablist]").querySelectorAll("[role=tab]")].filter((t) => !t.disabled);
    if (tabs.length === 0) return;
    const nu = tabs.indexOf(tab);
    const doel = e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : (nu + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    e.preventDefault();
    kies(tabs[doel], true);
  });
})();`;

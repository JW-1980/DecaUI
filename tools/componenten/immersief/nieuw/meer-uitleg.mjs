// Kandidaat-component Korte uitleg met "meer…" (zeven toestanden en acht immersieve varianten).
// Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1). Eén korte zin met een tekstknop die de rest
// ter plaatse uitklapt; "minder" klapt weer in (CLAUDE.md §4.14). De knop heeft aria-expanded en aria-controls;
// de uitgeklapte tekst staat als blok onder de zin en wordt met `hidden` verborgen. Beweging alleen transform,
// opacity en filter, en alleen op het moment van uitklappen.
import { variant, staat } from "../runtime.mjs";

const N = "nw-meer-uitleg-";
const X = "im-x-meer-uitleg-";
let teller = 0;

/**
 * Eén uitleg: zin + knop (inline), daarna het uitklapblok. `open` bepaalt de beginstand.
 * `rij` zet de knop in een eigen rij onder de zin; `knopIn` krijgt het label-element en geeft de knopinhoud.
 */
const mu = (o) => {
  const { kort, meer, open = false, pre = N, w = "", p = "", k = "", m = "", rij = false, meerL = "meer…", minderL = "minder", knopIn = (l) => l, attrK = "", attrW = "", cls = "" } = o;
  const id = `${pre}t${++teller}`;
  const lab = `<span data-mu-lab>${open ? minderL : meerL}</span>`;
  const knop = `<button type="button" class="${k}" data-mu-knop data-meer="${meerL}" data-minder="${minderL}" aria-expanded="${open}" aria-controls="${id}"${attrK ? " " + attrK : ""}>${knopIn(lab)}</button>`;
  const blok = `<div class="${m}" id="${id}" data-mu-verberg${open ? "" : " hidden"}>${meer}</div>`;
  return `<div class="${w} ${cls}" data-mu${open ? " data-open" : ""}${attrW ? " " + attrW : ""} lang="nl"><p class="${p}">${kort}${rij ? "" : " " + knop}</p>${rij ? knop : ""}${blok}</div>`;
};

const kort = "De assistent stelt voor; jij keurt elk voorstel goed voordat er iets wordt geboekt.";
const meer = "Een voorstel verschijnt eerst als concept. Je ziet de bron en de reden, kunt het aanpassen en pas na jouw akkoord komt het in de boekhouding. Wijs je het af, dan blijft de administratie ongewijzigd.";
const lang = `<p>Wat er met een voorstel gebeurt:</p><ul><li>Het blijft een concept tot jij akkoord geeft.</li><li>Je kunt de bron en de reden van het voorstel bekijken.</li><li>Afwijzen laat de administratie ongewijzigd.</li></ul><p><a href="#meer-uitleg">Lees meer in de handleiding</a></p>`;

const staten = [
  staat(
    "Dicht",
    mu({ kort, meer, k: N + "knop", p: N + "p", m: N + "meer", w: N + "w" }),
    "Alleen de korte zin met de tekstknop erachter. De knop heeft `aria-expanded=\"false\"` en `aria-controls` naar het blok dat met `hidden` verborgen is.",
  ),
  staat(
    "Open, met ‘minder’",
    mu({ kort, meer, open: true, k: N + "knop", p: N + "p", m: N + "meer", w: N + "w" }),
    "De rest staat als blok onder de zin; het label van dezelfde knop is nu ‘minder’ en `aria-expanded` is `true`. De knop blijft op zijn plaats staan.",
  ),
  staat(
    "Focus op de knop",
    mu({ kort, meer, k: N + "knop " + N + "focus", p: N + "p", m: N + "meer", w: N + "w" }),
    "Zichtbare focusring van 2px rond de knop (hier met een klasse nagebootst; in het product `:focus-visible`). Enter en spatie klappen de tekst uit.",
  ),
  staat(
    "Zonder extra tekst",
    `<div class="${N}w"><p class="${N}p">Alle bedragen op deze pagina zijn in euro’s.</p></div>`,
    "Is er geen extra tekst, dan komt er ook geen knop: geen lege ‘meer…’ die niets doet. Het component rendert dan alleen de zin.",
  ),
  staat(
    "Lange tekst met lijst en link",
    mu({ kort, meer: lang, open: true, k: N + "knop", p: N + "p", m: N + "meer", w: N + "w" }),
    "Het uitgeklapte blok mag alinea’s, een lijst en een link bevatten; het blijft een blok onder de zin en loopt niet buiten de kaart.",
  ),
  staat(
    "Eigen labels",
    mu({ kort: "Het btw-overzicht is een concept tot je het zelf bevestigt.", meer: "Verzenden is altijd een handeling van een mens: de app stuurt niets zonder jouw bevestiging.", meerL: "toon details", minderL: "verberg details", k: N + "knop", p: N + "p", m: N + "meer", w: N + "w" }),
    "`meerLabel` en `minderLabel` zijn instelbaar; de standaard is ‘meer…’ en ‘minder’. De labels blijven Nederlands en beschrijven de actie.",
  ),
  staat(
    "Smal scherm (300px)",
    `<div class="${N}smal">${mu({ kort: "Je kunt de boekhouding altijd volledig exporteren, zonder lock-in.", meer: "De export bevat alle administraties, boekingen en bijlagen, in open formaten. Zo kun je op elk moment overstappen.", open: true, k: N + "knop", p: N + "p", m: N + "meer", w: N + "w" })}</div>`,
    "De knop staat achter de zin en loopt mee over de regels; het raakvlak is 44px hoog. De uitgeklapte tekst staat als blok eronder, zonder horizontaal scrollen.",
  ),
];

export const sectie = {
  titel: "Korte uitleg met ‘meer…’",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/MeerUitleg.tsx",
  exports: ["MeerUitleg"],
  doel: "Eén korte zin met een tekstknop ‘meer…’ (`Knop variant=\"link\"`) die de rest ter plaatse uitklapt; ‘minder’ klapt weer in (CLAUDE.md §4.14). De knop draagt `aria-expanded` en `aria-controls` en haalt de aanraakmaat. Gebouwd in packages/ui (COMPONENT-STANDAARD-1, 30-11-2026) uit `MeerTekst` (`apps/web/src/paginas/controle/Acc60Gedeeld.tsx`, grootte `klein`) en de inleiding van `Kop` (`apps/web/src/paginas/ParticulierPaginas.tsx`, grootte `inleiding`); beide zijn nu dunne lagen met de vertaalde labels. De overige losse bouwsels (onder meer `KorteUitleg` in `apps/web/src/gemeenschap/experthulp/Prikbord.tsx` en `CryptoPagina.tsx`) volgen. Onderscheid van de Uitklapper (accordeon met kop) en van het hulppaneel.",
  props: [
    ["kort","ReactNode","De korte zin die altijd zichtbaar is."],
    ["meer","ReactNode","De rest van de uitleg, zichtbaar na ‘meer…’."],
    ["meerLabel / minderLabel","string","De tekst van de knop; standaard ‘meer…’ en ‘minder’."],
    ["grootte","\"klein\" | \"inleiding\"","`klein` (standaard) in body-sm voor een kaart; `inleiding` in body-lg onder een paginatitel, de rest in body-md eronder."],
    ["standaardOpen","boolean","Begint open; standaard dicht."],
    ["id","string","Een eigen id voor het uitklapdeel (`aria-controls`)."],
  ],
  staten,
  verbeterpunten: [
    "Voorstel: één component vervangt de losse bouwsels (63 volgens de inventaris), zodat `aria-expanded` en `aria-controls` (via `useId`) overal aanwezig zijn en de uitgeklapte tekst altijd met `hidden` wordt verborgen.",
    "Voorstel: de knop krijgt overal dezelfde kleur en een raakvlak van minstens 44px, ook als hij midden in een zin over meerdere regels loopt.",
    "Voorstel: de component dwingt de regel van §4.14 af (één korte zin, de rest achter ‘meer…’) en laat de knop weg zonder extra tekst.",
  ],
};

export const css = `
.${N}w { min-width: 0; max-width: 100%; }
.${N}p { margin: 0; font-size: .9rem; line-height: 1.6; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${N}knop { position: relative; padding: 0 2px; border: 0; background: none; font: inherit; font-weight: 600; color: var(--primary); text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
.${N}knop::after { content: ""; position: absolute; inset: -14px -8px; }
.${N}knop:focus-visible, .${N}focus { outline: 2px solid var(--secondary); outline-offset: 2px; border-radius: 4px; }
.${N}meer { margin-top: 8px; font-size: .9rem; line-height: 1.6; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${N}meer p { margin: 0 0 6px; }
.${N}meer ul { margin: 4px 0 8px; padding-left: 20px; }
.${N}meer li { margin: 2px 0; }
.${N}meer a { color: var(--primary); }
.${N}smal { max-width: 300px; }
[data-mu-verberg][hidden] { display: none !important; }

/* gedeelde basis van de varianten */
.${X}w { width: 100%; min-width: 0; max-width: 100%; }
.${X}p { margin: 0; font-size: .9rem; line-height: 1.6; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${X}k { position: relative; padding: 0 2px; border: 0; background: none; font: inherit; font-weight: 600; color: var(--primary); text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
.${X}k::after { content: ""; position: absolute; inset: -14px -8px; }
.${X}k:focus-visible, .${X}pilk:focus-visible, .${X}fadeknop:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; border-radius: 6px; }
.${X}m { margin-top: 8px; font-size: .9rem; line-height: 1.6; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${X}m p { margin: 0 0 6px; }
.${X}m ul { margin: 4px 0 8px; padding-left: 20px; }
.${X}m a { color: var(--primary); }
@keyframes ${X}in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }

/* 1 pijltje dat meedraait */
.${X}pijl .${X}k { display: inline-flex; align-items: center; gap: 5px; text-decoration: none; }
.${X}chev { flex: none; display: grid; place-items: center; width: 20px; height: 20px; border-radius: 50%; background: var(--surface-container); color: var(--primary); transition: transform .32s cubic-bezier(.2,.8,.2,1), background-color .25s, color .25s; }
.${X}chev svg { width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.${X}pijl [aria-expanded="true"] .${X}chev { transform: rotate(180deg); background: var(--primary); color: #fff; }
.${X}pijl .${X}m:not([hidden]) { animation: ${X}in .35s cubic-bezier(.2,.8,.2,1); }

/* 2 vervaagde regel (volledige tekst, twee regels zichtbaar) */
.${X}fadetekst { font-size: .9rem; line-height: 1.6; color: var(--on-surface-variant); overflow-wrap: break-word; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; -webkit-mask-image: linear-gradient(#000 40%, transparent); mask-image: linear-gradient(#000 40%, transparent); }
[data-open] > .${X}fadetekst { display: block; -webkit-line-clamp: unset; -webkit-mask-image: none; mask-image: none; animation: ${X}in .4s cubic-bezier(.2,.8,.2,1); }
.${X}fadeknop { display: inline-flex; align-items: center; min-height: 44px; padding: 0 4px; border: 0; background: none; font: inherit; font-weight: 600; color: var(--primary); cursor: pointer; text-decoration: underline; text-underline-offset: 3px; }

/* 3 pil met plusje en rimpel */
.${X}pilk { position: relative; overflow: hidden; display: inline-flex; align-items: center; gap: 8px; min-height: 44px; margin-top: 8px; padding: 0 16px 0 12px; border: 1px solid #bcd0f7; border-radius: 999px; background: #f1f5ff; font: inherit; font-weight: 600; color: var(--primary); cursor: pointer; transition: background-color .25s, border-color .25s; }
.${X}pilk:hover { background: #e6edff; }
.${X}pilk[aria-expanded="true"] { background: #fff; border-color: #9db6ee; }
.${X}plus { position: relative; width: 14px; height: 14px; flex: none; }
.${X}plus i { position: absolute; left: 0; top: 6px; width: 14px; height: 2px; border-radius: 2px; background: currentColor; transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.${X}plus i + i { transform: rotate(90deg); }
.${X}pilk[aria-expanded="true"] .${X}plus i + i { transform: rotate(0deg) scaleX(0); }
.${X}pil .${X}m:not([hidden]) { animation: ${X}in .35s cubic-bezier(.2,.8,.2,1); }

/* 4 accentlijn die zich optrekt */
.${X}acc .${X}k { text-decoration-style: dotted; }
.${X}acc .${X}m { position: relative; overflow: hidden; padding: 10px 14px; border-radius: 8px; background: linear-gradient(90deg, #eef3ff, #fff); }
.${X}acc .${X}m::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: linear-gradient(180deg, #316bf3, #00288e); transform-origin: top; }
.${X}acc .${X}m:not([hidden]) { animation: ${X}in .35s ease-out; }
.${X}acc .${X}m:not([hidden])::before { animation: ${X}lijn .55s cubic-bezier(.2,.8,.2,1); }
@keyframes ${X}lijn { from { transform: scaleY(0); } to { transform: scaleY(1); } }

/* 5 scherpstellen */
.${X}zin { display: inline; }
.${X}scherp .${X}m:not([hidden]) .${X}zin:first-child { font-weight: 600; color: var(--on-surface); }
.${X}scherp .${X}m:not([hidden]) .${X}zin { animation: ${X}scherp .55s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i, 0) * 150ms); }
@keyframes ${X}scherp { from { opacity: 0; filter: blur(5px); } to { opacity: 1; filter: blur(0); } }

/* 6 onderlade in een telefoon */
.${X}tel { position: relative; overflow: hidden; width: min(100%, 290px); height: 330px; margin-inline: auto; border: 1px solid var(--outline-variant); border-radius: 22px; background: var(--surface); display: flex; flex-direction: column; }
.${X}tel-kop { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 14px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); font-weight: 700; font-size: .85rem; }
.${X}tel-body { flex: 1 1 auto; min-height: 0; padding: 12px 14px; display: grid; gap: 10px; align-content: start; }
.${X}rijtje { height: 34px; border-radius: 8px; background: var(--surface-container); }
.${X}rijtje:nth-child(2) { width: 82%; }
.${X}tel::after { content: ""; position: absolute; inset: 0; background: rgba(11,28,48,.22); opacity: 0; pointer-events: none; transition: opacity .3s; }
.${X}tel[data-open]::after { opacity: 1; }
.${X}lade { position: absolute; z-index: 2; left: 0; right: 0; bottom: 0; padding: 8px 16px 16px; border-radius: 18px 18px 0 0; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${X}lade:not([hidden]) { animation: ${X}lade .38s cubic-bezier(.2,.8,.2,1); }
@keyframes ${X}lade { from { transform: translateY(100%); } to { transform: none; } }
.${X}greep { width: 36px; height: 4px; margin: 0 auto 10px; border-radius: 4px; background: var(--outline-variant); }
.${X}lade p { margin: 0 0 10px; font-size: .9rem; line-height: 1.6; color: var(--on-surface-variant); }
.${X}sluit { min-height: 44px; padding: 0 16px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); font: inherit; font-weight: 600; color: var(--primary); cursor: pointer; }
.${X}sluit:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}tel .${X}k { z-index: 1; }

/* 7 samenvattingsbadge en lijstje */
.${X}k7 { display: inline-flex; align-items: center; gap: 6px; text-decoration: none; }
.${X}k7 [data-mu-lab] { text-decoration: underline; text-underline-offset: 3px; }
.${X}pt { padding: 0 8px; border-radius: 999px; border: 1px solid var(--info-rand); background: var(--info-vlak); color: var(--info-tekst); font-size: .74rem; font-weight: 700; line-height: 20px; white-space: nowrap; font-variant-numeric: tabular-nums; }
.${X}lijst { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.${X}lijst li { display: flex; align-items: flex-start; gap: 8px; }
.${X}vink { flex: none; display: grid; place-items: center; width: 20px; height: 20px; margin-top: 2px; border-radius: 50%; background: var(--succes-vlak); border: 1px solid var(--succes-rand); color: var(--succes-tekst); }
.${X}vink svg { width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
.${X}punten:not([hidden]) .${X}lijst li { animation: ${X}in .4s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i, 0) * 120ms); }

/* 8 kaart met lichtvlek */
.${X}kaart { position: relative; overflow: hidden; padding: 12px 14px; border: 1px solid var(--outline-variant); border-radius: 12px; background: #fff; transition: border-color .3s; }
.${X}kaart::before { content: ""; position: absolute; inset: 0; background: radial-gradient(circle 150px at var(--mx, 50%) var(--my, 50%), rgba(49,107,243,.12), transparent); opacity: 0; transition: opacity .3s; pointer-events: none; }
.${X}kaart:hover::before, .${X}kaart:focus-within::before { opacity: 1; }
.${X}kaart[data-open] { border-color: #9db6ee; }
.${X}kaart > * { position: relative; }
.${X}kaart .${X}m:not([hidden]) { animation: ${X}in .35s cubic-bezier(.2,.8,.2,1); }
`;

export const js = `(() => {
  // Zoekt alleen binnen de eigen uitleg (data-mu); geen globale toestand.
  const zet = (wrap, open) => {
    const knop = wrap.querySelector("[data-mu-knop]");
    if (!knop) return;
    knop.setAttribute("aria-expanded", String(open));
    const lab = knop.querySelector("[data-mu-lab]");
    if (lab) lab.textContent = open ? knop.dataset.minder : knop.dataset.meer;
    const doel = document.getElementById(knop.getAttribute("aria-controls"));
    if (doel && doel.hasAttribute("data-mu-verberg")) doel.hidden = !open;
    wrap.toggleAttribute("data-open", open);
    // De lade ligt over de opener: bij openen gaat de focus naar 'Sluiten', zodat hij zichtbaar blijft.
    if (open) {
      const sluit = wrap.querySelector("[data-mu-sluit]");
      if (sluit) sluit.focus({ preventScroll: true });
    }
  };
  document.addEventListener("click", (e) => {
    const sluit = e.target.closest && e.target.closest("[data-mu-sluit]");
    if (sluit) {
      const wrap = sluit.closest("[data-mu]");
      if (!wrap) return;
      zet(wrap, false);
      const knop = wrap.querySelector("[data-mu-knop]");
      if (knop) knop.focus({ preventScroll: true });
      return;
    }
    const knop = e.target.closest && e.target.closest("[data-mu-knop]");
    if (!knop) return;
    const wrap = knop.closest("[data-mu]");
    if (wrap) zet(wrap, knop.getAttribute("aria-expanded") !== "true");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const wrap = e.target.closest && e.target.closest("[data-mu-esc]");
    if (!wrap || !wrap.hasAttribute("data-open")) return;
    zet(wrap, false);
    const knop = wrap.querySelector("[data-mu-knop]");
    if (knop) knop.focus({ preventScroll: true });
  });
  // Opnieuw afspelen: sluit de uitleg weer, zodat het uitklappen opnieuw bekeken kan worden.
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-mu]").forEach((wrap) => zet(wrap, false));
  });
})();`;

const pijl = `<span class="${X}chev" aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false"><path d="M3.5 6l4.5 4.5L12.5 6"/></svg></span>`;
const vink = `<span class="${X}vink" aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false"><path d="M3.5 8.5l3 3 6-6.5"/></svg></span>`;

let vid = 0;
const fade = () => {
  const id = `${X}f${++vid}`;
  return `<div class="${X}w" data-mu lang="nl"><div class="${X}fadetekst" id="${id}">${kort} ${meer}</div><button type="button" class="${X}fadeknop" data-mu-knop data-meer="meer…" data-minder="minder" aria-expanded="false" aria-controls="${id}"><span data-mu-lab>meer…</span></button></div>`;
};
const zinnen = meer
  .split(". ")
  .map((z, i, a) => `<span class="${X}zin" style="--i:${i}">${z}${i < a.length - 1 ? "." : ""}</span>`)
  .join(" ");
const puntenLijst = `<ul class="${X}lijst">${["Het blijft een concept tot jij akkoord geeft.", "Je ziet de bron en de reden van het voorstel.", "Afwijzen laat de administratie ongewijzigd."].map((t, i) => `<li style="--i:${i}">${vink}<span>${t}</span></li>`).join("")}</ul>`;

const telefoon = (inhoud, lade = "") =>
  `<div class="${X}tel" data-mu data-mu-esc lang="nl"><div class="${X}tel-kop"><span>Voorstellen</span><span class="badge badge-info">3 nieuw</span></div><div class="${X}tel-body">${inhoud}<div class="${X}rijtje" aria-hidden="true"></div><div class="${X}rijtje" aria-hidden="true"></div><div class="${X}rijtje" aria-hidden="true"></div></div>${lade}</div>`;

const ladeVariant = () => {
  const id = `${X}l${++vid}`;
  return telefoon(
    `<p class="${X}p">${kort} <button type="button" class="${X}k" data-mu-knop data-meer="meer…" data-minder="minder" aria-expanded="false" aria-controls="${id}"><span data-mu-lab>meer…</span></button></p>`,
    `<div class="${X}lade" id="${id}" role="region" aria-label="Meer uitleg" data-mu-verberg hidden><div class="${X}greep" aria-hidden="true"></div><p>${meer}</p><button type="button" class="${X}sluit" data-mu-sluit>Sluiten</button></div>`,
  );
};

export const varianten = [
  variant(
    "Pijltje dat meedraait",
    mu({ kort, meer, pre: X, w: X + "w " + X + "pijl", p: X + "p", k: X + "k", m: X + "m", knopIn: (l) => `${l}${pijl}` }),
    "Een rond pijltje draait mee met de stand en kleurt blauw als de tekst open is; de uitgeklapte tekst schuift zacht naar beneden en wordt zichtbaar.",
  ),
  variant(
    "Vervaagde regel in een telefoon",
    `<div class="${X}tel" style="height:auto;min-height:0">${`<div class="${X}tel-kop"><span>Voorstellen</span><span class="badge badge-info">3 nieuw</span></div><div class="${X}tel-body">${fade()}</div>`}</div>`,
    "De volledige tekst staat er al, maar twee regels zijn zichtbaar en lopen vervaagd uit; ‘meer…’ toont alles. Hier in de telefoonvorm, de knop staat in een eigen rij van 44px.",
  ),
  variant(
    "Pil met plusje en rimpel",
    mu({ kort, meer, pre: X, rij: true, w: X + "w " + X + "pil", p: X + "p", k: X + "pilk", m: X + "m", attrK: "data-im-rimpel", knopIn: (l) => `<span class="${X}plus" aria-hidden="true"><i></i><i></i></span>${l}` }),
    "De knop is een zachte pil met een plusje dat bij openen in een minteken overgaat; een rimpel loopt over de pil op de plek van de klik of tik.",
  ),
  variant(
    "Accentlijn die zich optrekt",
    mu({ kort, meer, pre: X, w: X + "w " + X + "acc", p: X + "p", k: X + "k", m: X + "m" }),
    "De uitgeklapte tekst staat in een licht blauw vlak; een accentlijn aan de linkerkant trekt zich van boven naar beneden op. Zonder beweging staat de lijn er direct.",
  ),
  variant(
    "Scherpstellen",
    mu({ kort, meer: zinnen, pre: X, w: X + "w " + X + "scherp", p: X + "p", k: X + "k", m: X + "m" }),
    "De uitgeklapte tekst komt zin voor zin uit de vaagte tevoorschijn (opacity en een kleine vervaging op de zinnen), zodat het oog de tekst volgt. Blijvend: de eerste zin staat vetter en donkerder als kernzin, ook zonder beweging.",
  ),
  variant(
    "Onderlade in een telefoon",
    ladeVariant(),
    "Op een telefoon schuift de rest van de uitleg als lade omhoog; de achtergrond dimt licht. Bij openen gaat de focus naar ‘Sluiten’ (de lade ligt over ‘meer…’); ‘Sluiten’ en Escape sluiten de lade en zetten de focus terug op ‘meer…’.",
  ),
  variant(
    "Samenvatting met aantal punten",
    mu({
      kort,
      meer: puntenLijst,
      pre: X,
      w: X + "w",
      p: X + "p",
      k: X + "k " + X + "k7",
      m: X + "m " + X + "punten",
      knopIn: (l) => `${l}<span class="${X}pt">3 punten</span>`,
    }),
    "De knop meldt hoeveel punten erachter staan; de uitgeklapte tekst is een kort lijstje met vinkjes dat punt voor punt verschijnt.",
  ),
  variant(
    "Kaart met lichtvlek",
    mu({ kort, meer, pre: X, w: X + "w " + X + "kaart", p: X + "p", k: X + "k", m: X + "m", attrW: "data-im-spot" }),
    "De uitleg staat in een kaart met een zachte lichtvlek die de aanwijzer volgt; de vlek is er alleen bij aanwijzen, focus of tik; de open stand blijft herkenbaar aan de blauwe rand.",
  ),
];

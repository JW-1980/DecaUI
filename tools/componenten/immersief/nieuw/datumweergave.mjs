// Kandidaat-component Datum- en tijdweergave: vijf sobere toestanden plus acht immersieve varianten.
// Ontwerpverkenning (status ONTWERP), geen implementatie in packages/ui (CLAUDE.md §2.1, §4.12).
// Alleen transform en opacity worden geanimeerd; alle datumtekst wordt hier uit ISO-waarden berekend,
// niets is met de hand getypt, zodat de voorbeelden kloppen.
import { variant, staat } from "../runtime.mjs";

const N = "nw-datumweergave-";
const X = "im-x-datumweergave-";

// ---- Hulpfuncties (alleen bij het bouwen van de catalogus) ----
const MAAND_KORT = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];
const DAG_NAAM = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];
const utc = (iso) => {
  const [j, m, d] = iso.slice(0, 10).split("-").map(Number);
  return Date.UTC(j, m - 1, d);
};
const nl = (iso) => iso.slice(0, 10).split("-").reverse().join("-");
const dagenTussen = (a, b) => Math.round((utc(b) - utc(a)) / 86400000);
const dagVanHetJaar = (iso) => dagenTussen(`${iso.slice(0, 4)}-01-01`, iso) + 1;
const weekNummer = (iso) => {
  const t = new Date(utc(iso));
  const dag = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - dag);
  return Math.ceil(((t - Date.UTC(t.getUTCFullYear(), 0, 1)) / 86400000 + 1) / 7);
};
const weekdag = (iso) => DAG_NAAM[new Date(utc(iso)).getUTCDay()];
const meervoud = (n, een, veel) => `${n} ${n === 1 ? een : veel}`;

// Dezelfde functie draait in de browser (script hieronder) en bij het bouwen: tijdzone-omzetting van een ogenblik.
function dwFormat(iso, zone) {
  const delen = Object.fromEntries(
    new Intl.DateTimeFormat("nl-NL", { timeZone: zone, day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date(iso))
      .map((p) => [p.type, p.value]),
  );
  return { datum: `${delen.day}-${delen.month}-${delen.year}`, tijd: `${delen.hour}:${delen.minute}` };
}

const VANDAAG = "2026-10-19"; // vast voorbeeldmoment in de demo's

// Markup: alleen datum, of datum en tijd (uit een ogenblik, in Nederlandse tijd).
const dat = (iso, cls = "") => `<time class="${N}tijd ${cls}" datetime="${iso}"><span class="${N}d">${nl(iso)}</span></time>`;
const datTijd = (ogenblik, cls = "", zone = "Europe/Amsterdam") => {
  const r = dwFormat(ogenblik, zone);
  return `<time class="${N}tijd ${cls}" datetime="${ogenblik}"><span class="${N}d">${r.datum}</span> <span class="${N}t">${r.tijd}</span></time>`;
};
// Zelfde tekens en zichtbare tekst als de sectie onbekend-waarde: "leeg" = en-streepje, "onbekend" = vraagteken.
const leeg = (tekst = "Niet ingevuld") => `<span class="${N}leeg"><span class="${N}glyph" aria-hidden="true">\u2013</span>${tekst}</span>`;
const onbekend = (tekst = "Onbekend") => `<span class="${N}leeg ${N}onb"><span class="${N}glyph" aria-hidden="true">?</span>${tekst}</span>`;

export const css = `
.${N}tijd { white-space: normal; font-variant-numeric: tabular-nums; }
.${N}d, .${N}t { white-space: nowrap; }
.${N}t { color: var(--on-surface-variant); }
.${N}sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; }
.${N}lijst { display: grid; grid-template-columns: minmax(0, max-content) minmax(0, 1fr); gap: 8px 16px; width: 100%; max-width: 420px; margin: 0; }
.${N}lijst dt { margin: 0; color: var(--on-surface-variant); font-size: .85rem; overflow-wrap: break-word; }
.${N}lijst dd { margin: 0; min-width: 0; }
.${N}zin { margin: 0; max-width: 420px; }
.${N}leeg { display: inline-flex; align-items: center; gap: 6px; max-width: 100%; min-height: 24px; color: var(--on-surface-variant); font-size: .86rem; font-weight: 500; font-style: italic; white-space: nowrap; }
.${N}onb { padding: 2px 8px; border: 1px dashed var(--outline); border-radius: 6px; background: var(--surface-low); font-style: normal; }
.${N}glyph { flex: none; display: inline-grid; place-items: center; width: 12px; height: 16px; font-size: 1rem; font-style: normal; font-weight: 700; line-height: 1; }
.${N}onb .${N}glyph { width: 16px; border: 1px solid currentColor; border-radius: 50%; font-size: .68rem; }
.${N}ongeldig { display: inline-flex; flex-wrap: wrap; align-items: baseline; gap: 6px 10px; min-width: 0; }
.${N}ruw { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: .9em; overflow-wrap: anywhere; }
.${N}melding { display: inline-block; padding: 2px 8px; border: 1px solid var(--kritiek-rand); border-radius: 999px; background: var(--kritiek-vlak); color: var(--kritiek-tekst); font-size: .78rem; font-weight: 600; white-space: nowrap; }
.${N}melding::before { content: "! "; font-weight: 700; }
.${N}kader { container: dw / inline-size; width: 100%; min-width: 0; }
.${N}scroll { overflow-x: auto; max-width: 100%; border-radius: 8px; background: linear-gradient(90deg, #fff 30%, #fff0) 0 0 / 40px 100% no-repeat local, linear-gradient(270deg, #fff 30%, #fff0) 100% 0 / 40px 100% no-repeat local, linear-gradient(90deg, #c3d3f8, #c3d3f800) 0 0 / 10px 100% no-repeat scroll, linear-gradient(270deg, #c3d3f8, #c3d3f800) 100% 0 / 10px 100% no-repeat scroll; }
.${N}scroll:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${N}tabel { background: transparent; }
.${N}tabel th, .${N}tabel td { vertical-align: top; }
.${N}tabel .${N}t { margin-left: .3em; }
.${N}smal { max-width: 280px; }
@container dw (max-width: 460px) {
  .${N}tabel .${N}t { display: block; margin-left: 0; font-size: .85em; }
}
.states > .state:has(.${N}breed), .im-grid > .im-state:has(.${N}breed) { grid-column: 1 / -1; }

/* ---- Varianten ---- */
.${X}vak { width: 100%; max-width: 380px; min-width: 0; }
.${X}vak :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${X}vak, .${X}vak ul, .${X}vak ol, .${X}vak dl { margin: 0; padding: 0; list-style: none; }
.${X}vak { margin-left: 0; }
.${X}knop { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: 44px; padding: 0 14px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .85rem; font-weight: 600; cursor: pointer; transition: background-color .25s, border-color .25s, color .25s; }
.${X}knop:hover { background: var(--surface-low); }
.${X}knop[aria-pressed="true"] { background: #e1eaff; border-color: #6d92ec; color: #00288e; }
@keyframes ${X}in { from { opacity: 0; transform: translateY(4px); } }

/* 1 relatief of absoluut */
.${X}rel { display: grid; gap: 12px; }
.${X}rel ul { display: grid; gap: 8px; }
.${X}rel li { display: flex; flex-direction: column; gap: 2px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${X}rel-a { order: 1; font-weight: 600; }
.${X}rel-r { order: 2; font-size: .8rem; color: var(--on-surface-variant); }
.${X}rel:has(.${X}knop[aria-pressed="true"]) .${X}rel-a { order: 2; font-size: .8rem; font-weight: 400; color: var(--on-surface-variant); }
.${X}rel:has(.${X}knop[aria-pressed="true"]) .${X}rel-r { order: 1; font-size: 1rem; font-weight: 600; color: var(--on-surface); animation: ${X}in .35s cubic-bezier(.2,.8,.2,1) both; }

/* 2 kalenderblad */
.${X}tegels { display: grid; gap: 10px; }
.${X}tegels li { display: flex; align-items: center; gap: 12px; min-width: 0; animation: ${X}in .5s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i) * 90ms); }
.${X}blad { flex: none; width: 56px; overflow: hidden; border: 1px solid #b9cbf3; border-radius: 10px; background: var(--surface-lowest); text-align: center; line-height: 1.1; }
.${X}blad-m { display: block; padding: 4px 0; background: #e1eaff; color: #00288e; font-size: .68rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
.${X}blad-d { display: block; padding: 4px 0 0; font-size: 1.4rem; font-weight: 700; font-variant-numeric: tabular-nums; }
.${X}blad-j { display: block; padding: 0 0 4px; font-size: .66rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.${X}tegels p { margin: 0; min-width: 0; overflow-wrap: break-word; }
.${X}tegels .${N}tijd { font-size: .85rem; color: var(--on-surface-variant); }

/* 3 details bij aantikken */
.${X}kaart { display: grid; gap: 8px; justify-items: start; }
.${X}kaart-knop { justify-content: flex-start; max-width: 100%; }
.${X}kaart-knop::after { content: ""; width: 7px; height: 7px; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor; transform: translateY(-2px) rotate(45deg); transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.${X}kaart-knop[aria-expanded="true"]::after { transform: translateY(2px) rotate(-135deg); }
.${X}paneel { width: 100%; padding: 12px 14px; border: 1px solid #c3d3f8; border-radius: 10px; background: #f3f6ff; animation: ${X}in .3s cubic-bezier(.2,.8,.2,1) both; }
.${X}paneel[hidden] { display: none; }
.${X}paneel dl { display: grid; grid-template-columns: minmax(0, max-content) minmax(0, 1fr); gap: 4px 14px; font-size: .88rem; }
.${X}paneel dt { color: var(--on-surface-variant); }
.${X}paneel dd { margin: 0; font-weight: 600; font-variant-numeric: tabular-nums; }

/* 4 tijdlijn */
.${X}vak.${X}spoor { position: relative; display: grid; gap: 0; padding-left: 26px; }
.${X}spoor::before { content: ""; position: absolute; left: 7px; top: 8px; bottom: 8px; width: 2px; border-radius: 2px; background: #9db8f2; transform-origin: top; animation: ${X}teken 1s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}teken { from { transform: scaleY(0); } }
.${X}spoor li { position: relative; min-width: 0; padding-bottom: 4px; }
.${X}spoor li::before { content: ""; position: absolute; left: -26px; top: 6px; width: 16px; height: 16px; box-sizing: border-box; border: 3px solid #316bf3; border-radius: 50%; background: var(--surface-lowest); }
.${X}spoor li.${X}straks::before { border-style: dashed; border-color: #9db8f2; }
.${X}spoor p { margin: 0; overflow-wrap: break-word; }
.${X}spoor-wat { font-weight: 600; }
.${X}spoor .${N}tijd { font-size: .85rem; color: var(--on-surface-variant); }
.${X}spoor-gat { margin: 4px 0 12px !important; font-size: .75rem; color: var(--on-surface-variant); }

/* 5 termijnbalk */
.${X}term { display: grid; gap: 14px; }
.${X}term-kaart { display: grid; gap: 8px; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${X}term-kop { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 12px; font-size: .85rem; }
.${X}term-kop > span { min-width: 0; }
.${X}term-spoor { height: 8px; overflow: hidden; border-radius: 999px; background: var(--surface-container); }
.${X}term-spoor i { display: block; width: 100%; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #6d92ec, #316bf3); transform-origin: left; transform: scaleX(var(--p)); animation: ${X}vul .9s cubic-bezier(.2,.8,.2,1) both; }
.${X}term-laat .${X}term-spoor i { background: #d97a7a; }
@keyframes ${X}vul { from { transform: scaleX(0); } }
.${X}term-tekst { margin: 0; font-size: .85rem; font-weight: 600; }
.${X}term-laat .${X}term-tekst { color: var(--kritiek-tekst); }

/* 6 tijdzone */
.${X}zone { display: grid; gap: 10px; }
.${X}zone-knoppen { display: flex; flex-wrap: wrap; gap: 8px; }
.${X}zone-rijen { display: grid; gap: 8px; }
.${X}zone-rijen li { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 12px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${X}zone-rijen li > span { min-width: 0; font-size: .85rem; color: var(--on-surface-variant); }
.${X}zone-uitleg { margin: 0; font-size: .85rem; }

/* 7 rollende cijfers */
.${X}rol-lijst { display: grid; gap: 12px; }
.${X}rol-lijst dt { margin: 0 0 2px; font-size: .8rem; color: var(--on-surface-variant); }
.${X}rol-lijst dd { margin: 0; }
.${X}rol { display: inline-flex; align-items: flex-start; font-size: 1.6rem; font-weight: 600; line-height: 1.3em; font-variant-numeric: tabular-nums; color: #00288e; }
.${X}rol-rij { display: inline-flex; max-width: 100%; }
.${X}kol { display: block; height: 1.3em; overflow: hidden; }
.${X}streep { display: block; height: 1.3em; }
.${X}strip { display: block; transform: translateY(calc(var(--d) * -1.3em)); animation: ${X}rol 1s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i) * 70ms); }
.${X}strip span { display: block; height: 1.3em; text-align: center; }
@keyframes ${X}rol { from { transform: translateY(0); } }

/* 8 bereik */
.${X}ber { display: grid; gap: 12px; }
.${X}ber li { container: ber / inline-size; display: grid; gap: 4px; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${X}ber-rij { display: flex; align-items: center; gap: 6px 10px; }
.${X}ber-lijn { flex: 1 1 36px;  min-width: 24px; height: 2px; border-radius: 2px; background: #9db8f2; transform-origin: left; animation: ${X}teken-h .8s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}teken-h { from { transform: scaleX(0); } }
@keyframes ${X}teken-v { from { transform: scaleY(0); } }
@container ber (max-width: 270px) {
  .${X}ber-rij { flex-direction: column; align-items: flex-start; gap: 0; }
  .${X}ber-lijn { flex: none; width: 2px; height: 22px; min-width: 0; margin-left: 10px; transform-origin: top; animation-name: ${X}teken-v; }
}
.${X}ber .${N}d { font-weight: 600; }
.${X}ber p { margin: 0; font-size: .8rem; color: var(--on-surface-variant); }

@media (prefers-reduced-motion: reduce) { .${X}knop, .${X}kaart-knop::after { transition: none; } }
`;

export const js = `(() => {
  const dwFormat = ${dwFormat.toString()};
  document.addEventListener("click", (e) => {
    const k = e.target.closest("[data-dw-kaart]");
    if (k) {
      const open = k.getAttribute("aria-expanded") !== "true";
      k.setAttribute("aria-expanded", String(open));
      const fig = k.closest(".im-state");
      const p = fig && fig.querySelector("#" + k.getAttribute("aria-controls"));
      if (p) p.hidden = !open;
      return;
    }
    const z = e.target.closest("[data-dw-zone]");
    if (!z) return;
    const fig = z.closest(".im-state");
    if (!fig) return;
    fig.querySelectorAll("[data-dw-zone]").forEach((b) => b.setAttribute("aria-pressed", String(b === z)));
    fig.querySelectorAll("time[data-dw-utc]").forEach((t) => {
      const r = dwFormat(t.dataset.dwUtc, z.dataset.dwZone);
      t.querySelector("[data-dw-d]").textContent = r.datum;
      t.querySelector("[data-dw-t]").textContent = r.tijd;
    });
    const naam = fig.querySelector("[data-dw-zonenaam]");
    if (naam) naam.textContent = z.dataset.dwNaam;
  });
})();`;

// ---- Toestanden ----
const tabelRij = (omschr, d, o) => `<tr><td>${omschr}</td><td>${d}</td><td>${o}</td></tr>`;
const tabel = (extra = "") => `<div class="${N}kader ${extra}"><div class="${N}scroll" role="region" aria-label="Voorbeeldtabel met datums" tabindex="0"><table class="table ${N}tabel"><thead><tr><th scope="col">Omschrijving</th><th scope="col">Factuurdatum</th><th scope="col">Geboekt op</th></tr></thead><tbody>${tabelRij("Kantoorartikelen", dat("2026-10-16"), datTijd("2026-10-16T07:05:00Z"))}${tabelRij("Abonnement software", dat("2026-10-02"), datTijd("2026-10-02T13:42:00Z"))}${tabelRij("Reiskosten september", dat("2026-09-28"), leeg("Nog niet geboekt"))}</tbody></table></div></div>`;

const staten = [
  staat(
    "Datum",
    `<dl class="${N}lijst"><dt>Factuurdatum</dt><dd>${dat("2026-10-16")}</dd><dt>Vervaldatum</dt><dd>${dat("2026-10-30")}</dd></dl><p class="${N}zin">Deze factuur is op ${dat("2026-10-16")} aangemaakt.</p>`,
    "Altijd `dd-mm-jjjj` in een `&lt;time datetime=\"jjjj-mm-dd\">`. Datum en maand blijven op één regel; de datum breekt nooit midden af.",
  ),
  staat(
    "Datum en tijd",
    `<dl class="${N}lijst"><dt>Geboekt op</dt><dd>${datTijd("2026-10-16T07:00:00Z")}</dd><dt>Laatst gewijzigd</dt><dd>${datTijd("2026-10-18T15:42:00Z")}</dd></dl><p class="note">Tijden in Nederlandse tijd (Europe/Amsterdam), 24-uursnotatie.</p>`,
    "`metTijd`: het attribuut `datetime` houdt het volledige ogenblik, de zichtbare tekst is de Nederlandse tijd. Op een smalle regel kan de tijd naar de volgende regel; de datum zelf niet.",
  ),
  staat(
    "Lege waarde",
    `<dl class="${N}lijst"><dt>Betaald op</dt><dd>${leeg("Nog niet betaald")}</dd><dt>Laatst herinnerd</dt><dd>${onbekend("Onbekend")}</dd></dl>`,
    "Geen `&lt;time>` zonder waarde: dezelfde weergave als de sectie `onbekend-waarde`: een en-streepje met zichtbare tekst voor een bewust lege waarde, een vraagteken voor een onbekende waarde; nooit een stille nul of de datum van vandaag.",
  ),
  staat(
    "Ongeldige waarde",
    `<dl class="${N}lijst"><dt>Factuurdatum</dt><dd><span class="${N}ongeldig"><span class="${N}ruw">2026-13-45</span><span class="${N}melding">Ongeldige datum</span></span></dd></dl>`,
    "Voorstel: een onleesbare waarde blijft zichtbaar als ruwe tekst met een melding, zonder `&lt;time>`. Nu gooit `formatDatum` een fout, terwijl `formatDatumTijd` de ruwe tekst teruggeeft.",
  ),
  staat(
    "In een tabelcel",
    `${tabel(`${N}breed`)}<p class="note">Op telefoonbreedte (hieronder 280 px) komt de tijd onder de datum.</p>${tabel(`${N}smal`)}`,
    "De kolom kiest zijn breedte naar de datum (nowrap). In een smalle container staat de tijd onder de datum; de tabel scrolt in een eigen kader met toetsenbordfocus.",
  ),
];

// ---- Varianten ----
const relTekst = (iso) => {
  const n = dagenTussen(iso, VANDAAG);
  if (n === 0) return "vandaag";
  if (n === 1) return "gisteren";
  if (n === -1) return "morgen";
  return n > 0 ? `${n} dagen geleden` : `over ${-n} dagen`;
};
const relatief = variant(
  "Relatief of absoluut",
  `<div class="${X}vak ${X}rel"><ul>${["2026-10-16", "2026-10-19", "2026-10-30"].map((d) => `<li><span class="${X}rel-a">${dat(d)}</span><span class="${X}rel-r">${relTekst(d)}</span></li>`).join("")}</ul><button type="button" class="${X}knop" data-im-wissel aria-pressed="false">Relatief tonen</button></div>`,
  `De datum blijft de bron; de knop zet de relatieve tekst voorop (in dit voorbeeld is het ${nl(VANDAAG)}). Beide staan altijd op het scherm.`,
);

const tegel = (iso, wat, i) => `<li style="--i:${i}"><span class="${X}blad" aria-hidden="true"><span class="${X}blad-m">${MAAND_KORT[+iso.slice(5, 7) - 1]}</span><span class="${X}blad-d">${iso.slice(8, 10)}</span><span class="${X}blad-j">${iso.slice(0, 4)}</span></span><p>${wat}<br>${dat(iso)}</p></li>`;
const blad = variant(
  "Kalenderblad",
  `<ul class="${X}vak ${X}tegels">${tegel("2026-10-16", "Afspraak met de accountant", 0)}${tegel("2026-10-30", "Vervaldatum factuur", 1)}${tegel("2026-11-05", "Controle bankkoppeling", 2)}</ul>`,
  "Een visueel blad voor agenda en termijnen; schermlezers krijgen alleen de `&lt;time>` met dag-maand-jaar.",
);

const detailId = `${X}paneel-1`;
const details = variant(
  "Details bij aantikken",
  `<div class="${X}vak ${X}kaart"><button type="button" class="${X}knop ${X}kaart-knop" data-dw-kaart aria-expanded="true" aria-controls="${detailId}">${dat("2026-10-16")}</button><div class="${X}paneel" id="${detailId}"><dl><dt>Dag</dt><dd>${weekdag("2026-10-16")}</dd><dt>Week</dt><dd>${weekNummer("2026-10-16")}</dd><dt>Dag van het jaar</dt><dd>${dagVanHetJaar("2026-10-16")}</dd></dl></div></div>`,
  "De datum is een knop (`aria-expanded`); het paneel toont weekdag, weeknummer en dag van het jaar. Werkt met toets, tik en muis.",
);

const spoorItems = [
  ["Offerte verstuurd", "2026-10-02", false],
  ["Akkoord ontvangen", "2026-10-09", false],
  ["Factuur aangemaakt", "2026-10-16", false],
  ["Betaling ontvangen", "2026-10-30", true],
];
const tijdlijn = variant(
  "Tijdlijn met tussenruimte",
  `<ol class="${X}vak ${X}spoor">${spoorItems
    .map(([wat, d, straks], i) => {
      const gat = i < spoorItems.length - 1 ? `<p class="${X}spoor-gat">${meervoud(dagenTussen(d, spoorItems[i + 1][1]), "dag", "dagen")} later</p>` : "";
      return `<li${straks ? ` class="${X}straks"` : ""}><p class="${X}spoor-wat">${wat}${straks ? " (verwacht)" : ""}</p><p>${dat(d)}</p>${gat}</li>`;
    })
    .join("")}</ol>`,
  "Datums op een lijn met het aantal dagen ertussen, uitgerekend uit de ISO-waarden. Een verwachte gebeurtenis heeft een onderbroken stip en het woord ‘verwacht’.",
);

const termijn = (van, tot, label) => {
  const duur = dagenTussen(van, tot), gebruikt = dagenTussen(van, VANDAAG);
  const p = Math.min(1, Math.max(0, gebruikt / duur));
  const rest = duur - gebruikt;
  const tekst = rest >= 0 ? `Nog ${meervoud(rest, "dag", "dagen")}` : `${meervoud(-rest, "dag", "dagen")} te laat`;
  return `<div class="${X}term-kaart${rest < 0 ? ` ${X}term-laat` : ""}"><div class="${X}term-kop"><span>${label} ${dat(van)}</span><span>Vervalt ${dat(tot)}</span></div><div class="${X}term-spoor" aria-hidden="true"><i style="--p:${p.toFixed(3)}"></i></div><p class="${X}term-tekst">${tekst}</p></div>`;
};
const termijnbalk = variant(
  "Termijnbalk",
  `<div class="${X}vak ${X}term">${termijn("2026-10-01", "2026-10-31", "Factuur van")}${termijn("2026-09-01", "2026-09-30", "Factuur van")}</div>`,
  `De balk toont hoeveel van de periode voorbij is, met ${nl(VANDAAG)} als voorbeeldmoment. De tekst zegt hetzelfde in woorden; te laat is ook een woord, niet alleen een kleur.`,
);

const zonePaar = (ogenblik, wat) => `<li><span>${wat}</span><time class="${N}tijd" datetime="${ogenblik}" data-dw-utc="${ogenblik}"><span class="${N}d" data-dw-d>${dwFormat(ogenblik, "Europe/Amsterdam").datum}</span> <span class="${N}t" data-dw-t>${dwFormat(ogenblik, "Europe/Amsterdam").tijd}</span></time></li>`;
const tijdzone = variant(
  "Tijdzone wisselen",
  `<div class="${X}vak ${X}zone"><div class="${X}zone-knoppen" role="group" aria-label="Tijdzone"><button type="button" class="${X}knop" data-dw-zone="Europe/Amsterdam" data-dw-naam="Nederlandse tijd" aria-pressed="true">Nederlandse tijd</button><button type="button" class="${X}knop" data-dw-zone="UTC" data-dw-naam="UTC" aria-pressed="false">UTC</button></div><ul class="${X}zone-rijen">${zonePaar("2026-10-16T07:00:00Z", "Geboekt")}${zonePaar("2026-10-24T22:30:00Z", "Geëxporteerd")}</ul><p class="${X}zone-uitleg" aria-live="polite">Weergegeven in <strong data-dw-zonenaam>Nederlandse tijd</strong>.</p></div>`,
  "Het ogenblik blijft hetzelfde, de weergave volgt de gekozen zone; de tweede regel laat zien dat de dag kan verschillen. Standaard altijd Nederlandse tijd.",
);

const rolDatum = (iso) => {
  let i = 0;
  const delen = nl(iso).split("").map((c) => {
    if (c === "-") return `<span class="${X}streep">-</span>`;
    const stripje = Array.from({ length: 10 }, (_, k) => `<span>${k}</span>`).join("");
    return `<span class="${X}kol"><span class="${X}strip" style="--d:${c};--i:${i++}">${stripje}</span></span>`;
  });
  return `<time class="${X}rol" datetime="${iso}"><span class="${N}sr">${nl(iso)}</span><span class="${X}rol-rij" aria-hidden="true">${delen.join("")}</span></time>`;
};
const rollend = variant(
  "Rollende cijfers",
  `<dl class="${X}vak ${X}rol-lijst"><div><dt>Factuurdatum</dt><dd>${rolDatum("2026-10-16")}</dd></div><div><dt>Einde boekjaar</dt><dd>${rolDatum("2026-12-31")}</dd></div></dl>`,
  "Elk cijfer rolt één keer naar zijn plek; de eindstand is de gewone datum. Schermlezers lezen de verborgen tekst, niet de cijferkolommen.",
);

const bereik = (van, tot, naam) => `<li><p>${naam}</p><div class="${X}ber-rij">${dat(van)}<span class="${X}ber-lijn" aria-hidden="true"></span><span class="${N}sr">tot en met</span>${dat(tot)}</div><p>${meervoud(dagenTussen(van, tot) + 1, "dag", "dagen")}</p></li>`;
const bereikV = variant(
  "Bereik met duur",
  `<ul class="${X}vak ${X}ber">${bereik("2026-10-01", "2026-10-31", "Periode oktober")}${bereik("2026-10-01", "2026-12-31", "Vierde kwartaal")}</ul>`,
  "Twee datums met een lijn ertussen en de duur in dagen (begin en eind tellen mee). In een smalle kaart (container query) staan begin en eind onder elkaar met een verticale lijn ertussen; elke datum blijft heel.",
);

export const sectie = {
  titel: "Datum- en tijdweergave",
  doel: `Een datum of een datum met tijd als weergave, altijd in dd-mm-jjjj, in een echt \`<time datetime>\`-element en met één vaste lege en ongeldige weergave. Nog geen component in packages/ui; nu roepen ${151} bestanden \`formatDatum\` aan (${484} aanroepen, eigen telling met \`formatDatum(\`; test- en bronbestanden samen) en de schermen zetten de tekst zelf in een span of td; \`<time>\` staat maar in 3 bestanden (apps/web/src/app/frame/AutosaveStatus.tsx, apps/web/src/gemeenschap/RoomPage.tsx, apps/web/src/gemeenschap/ThreadPage.tsx). Blade: 41 bestanden met \`->format('d-m-Y…')\` (54 PHP-bestanden in server/ samen).`,
  props: [
    ["waarde", "string | null", "ISO-datum (`2026-10-16`) of ISO-tijdstip (`2026-10-16T09:00:00+02:00`). `null` toont de lege waarde."],
    ["metTijd", "boolean", "Toon ook de tijd (`uu:mm`, Nederlandse tijd). Standaard `false`; bij een alleen-datumwaarde geen effect."],
    ["leeg", "ReactNode", "Wat bij `null` verschijnt. Standaard de plaatshouder van `onbekend-waarde`."],
    ["tekstLeeg", "string", "Verborgen tekst voor schermlezers bij een lege waarde, bijvoorbeeld ‘Nog niet betaald’."],
    ["onleesbaar", "'tonen' | 'verbergen'", "Gedrag bij een waarde die geen datum is: standaard de ruwe tekst met een melding."],
  ],
  staten,
  verbeterpunten: [
    "Eén element in plaats van 151 losse aanroepen: \`<time datetime>\` geeft machines en schermlezers de echte waarde, de tekst blijft dd-mm-jjjj.",
    "Eén gedrag bij een lege en een ongeldige waarde: nu gooit `formatDatum` een fout en geeft `formatDatumTijd` de ruwe tekst terug (packages/ui/src/format.ts); voorstel: het component vangt dat op.",
    "De datum breekt nooit midden af en de tijd mag naar een nieuwe regel; in een smalle tabel staat de tijd onder de datum, zonder eigen CSS per scherm.",
  ],
};

export const varianten = [relatief, blad, details, tijdlijn, termijnbalk, tijdzone, rollend, bereikV];

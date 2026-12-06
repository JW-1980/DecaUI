// Twee varianten met diepte voor Zoekkeuze (combobox met lijst). Ontwerpverkenning (status ONTWERP),
// geen implementatie in packages/ui. Hoogteniveaus: veld in rust verzonken, veld open 2, lijst 3.
import { diepte } from "../runtime.mjs";

const P = "im-d-zoekkeuze";

const REL = [
  ["Bakkerij De Korf B.V.", "Zwolle", "30 dagen"],
  ["Bakkerij De Molen", "Deventer", "14 dagen"],
  ["Studio Noorderlicht", "Groningen", "30 dagen"],
  ["Fietsenmaker Kuipers", "Apeldoorn", "14 dagen"],
  ["Boekhandel Van Dam", "Utrecht", "30 dagen"],
];
const esc = (s) => s.replace(/&/g, "&amp;");

const ZOEK = '<svg class="' + P + '-zoek" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14zM21 21l-4.5-4.5"/></svg>';
const PIJL = '<svg class="' + P + '-pijl" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 9l6 6l6-6"/></svg>';
const VINK = '<svg class="' + P + '-vink" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

/** Eén zoekkeuze. v: "a" of "b"; zoek: de typte tekst bij de start; sluier en kaartje alleen bij variant B. */
function bouw(v, zoek) {
  const id = P + "-" + v;
  const t = zoek.toLowerCase();
  const zicht = REL.filter((r) => !t || (r[0] + " " + r[1]).toLowerCase().includes(t));
  const eerste = zicht[0];
  const opties = REL.map((r, i) => {
    const aan = r === eerste;
    const weg = !zicht.includes(r);
    return '<li role="option" id="' + id + "-o" + (i + 1) + '" class="' + P + "-optie" + (aan ? " " + P + "-actief" : "") + '" aria-selected="false" data-dz-naam="' + esc(r[0]) + '" data-dz-plaats="' + r[1] + '" data-dz-termijn="' + r[2] + '"' + (weg ? " hidden" : "") + '><span class="' + P + '-naam">' + esc(r[0]) + '</span><span class="' + P + '-plaats">' + r[1] + "</span>" + VINK + "</li>";
  }).join("");
  const leeg = '<li role="option" aria-disabled="true" id="' + id + '-leeg" class="' + P + '-leeg" hidden>Geen relaties gevonden. Controleer de spelling of leg de relatie eerst vast onder Relaties.</li>';
  const n = zicht.length;
  const status = n + (n === 1 ? " relatie gevonden" : " relaties gevonden") + (zoek ? " voor “" + zoek + "”" : "");
  const kaart =
    v === "b"
      ? '<div class="' + P + '-slot" ><p class="' + P + '-nog">Nog geen relatie gekozen.</p><div class="' + P + '-kaartje" hidden><span class="' + P + '-ini" aria-hidden="true"></span><span class="' + P + '-kt"><strong class="' + P + '-kn"></strong><small class="' + P + '-kp"></small></span></div></div>'
      : "";
  const sluier = v === "b" ? '<div class="' + P + '-sluier" aria-hidden="true"></div>' : "";
  const achter = '<div class="' + P + '-achter" aria-hidden="true"><i></i><i></i><i></i></div>';
  return (
    '<div class="' + P + "-app " + P + "-" + v + " " + P + '-open" data-im-dz data-dz-start="' + zoek + '">' +
    '<div class="' + P + '-balk"><span class="' + P + '-merk">Nieuwe factuur</span><span class="' + P + '-klein">Concept</span></div>' +
    '<div class="' + P + '-vlak">' + sluier +
    '<div class="' + P + '-vak"><label class="label ' + P + '-label" for="' + id + '-i">Relatie</label>' +
    '<div class="' + P + '-anker"><div class="' + P + '-veld">' + ZOEK +
    '<input class="input ' + P + '-input" id="' + id + '-i" role="combobox" aria-haspopup="listbox" aria-autocomplete="list" aria-expanded="true" aria-controls="' + id + '-l" aria-activedescendant="' + (eerste ? id + "-o" + (REL.indexOf(eerste) + 1) : "") + '" autocomplete="off" spellcheck="false" placeholder="Zoek een relatie" value="' + zoek + '">' +
    PIJL + "</div>" +
    '<ul role="listbox" id="' + id + '-l" class="' + P + '-lijst" aria-label="Relaties">' + opties + leeg + "</ul></div>" +
    kaart + "</div>" + achter + "</div>" +
    '<p class="' + P + '-status" role="status">' + status + "</p></div>"
  );
}

export const css = `
.im-podium > .${P}-app { flex: 1 1 100%; }
.${P}-app { --n1: 0 1px 2px rgba(15,42,92,.08), 0 1px 3px rgba(15,42,92,.10); --n2: 0 2px 4px rgba(15,42,92,.08), 0 4px 12px rgba(15,42,92,.12); --n3: 0 4px 8px rgba(15,42,92,.09), 0 12px 28px rgba(15,42,92,.14);
  position: relative; width: 100%; max-width: 100%; min-width: 0; margin-bottom: 8px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface); text-align: left; }
.${P}-balk { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 8px; min-height: 48px; padding: 6px 14px; border-bottom: 1px solid var(--outline-variant); border-radius: 12px 12px 0 0; background: var(--surface-lowest); }
.${P}-merk { min-width: 0; font-weight: 700; font-size: .9rem; color: var(--primary); }
.${P}-klein { color: var(--on-surface-variant); font-size: .8rem; }
.${P}-vlak { position: relative; min-height: 430px; padding: 14px 12px 16px; }
.${P}-vak { position: relative; z-index: 3; min-width: 0; }
.${P}-label { display: block; margin-bottom: 6px; }
.${P}-anker { position: relative; min-width: 0; }
.${P}-achter { display: grid; gap: 12px; margin-top: 22px; }
.${P}-achter i { display: block; height: 14px; border-radius: 4px; background: var(--surface-high); }
.${P}-achter i:nth-child(1) { width: 40%; height: 22px; } .${P}-achter i:nth-child(2) { width: 85%; } .${P}-achter i:nth-child(3) { width: 65%; }
/* het veld: in rust verzonken (fijne binnenschaduw bovenaan), open of met focus een stap omhoog (niveau 2) */
.${P}-veld { position: relative; isolation: isolate; display: flex; align-items: center; min-height: 46px; border: 1px solid var(--outline); border-radius: 8px; background: var(--surface-low); transition: transform .22s cubic-bezier(.2,.8,.2,1), background-color .22s; cursor: text; }
.${P}-veld::before { content: ""; position: absolute; inset: 0; z-index: 1; border-radius: inherit; box-shadow: inset 0 2px 3px rgba(15,42,92,.10); opacity: 1; transition: opacity .22s; pointer-events: none; }
.${P}-veld::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; box-shadow: var(--n2); opacity: 0; transition: opacity .22s; pointer-events: none; }
.${P}-veld:focus-within, .${P}-open .${P}-veld { background: var(--surface-lowest); transform: translateY(-1px); }
.${P}-veld:focus-within::before, .${P}-open .${P}-veld::before { opacity: 0; }
.${P}-veld:focus-within::after, .${P}-open .${P}-veld::after { opacity: 1; }
.${P}-veld:focus-within { outline: 3px solid var(--secondary); outline-offset: 1px; }
.${P}-veld .${P}-input { position: relative; z-index: 2; flex: 1 1 0; min-width: 0; min-height: 44px; padding: 0 40px 0 38px; border: 0; border-radius: inherit; background: transparent; box-shadow: none; outline: none; font: inherit; color: var(--on-surface); text-overflow: ellipsis; }
.${P}-zoek, .${P}-pijl, .${P}-vink { fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; pointer-events: none; }
.${P}-zoek { position: absolute; z-index: 2; left: 12px; width: 18px; height: 18px; color: var(--on-surface-variant); }
.${P}-pijl { position: absolute; z-index: 2; right: 12px; width: 18px; height: 18px; color: var(--on-surface-variant); transition: transform .22s cubic-bezier(.2,.8,.2,1); }
.${P}-open .${P}-pijl { transform: rotate(180deg); }
/* de lijst zweeft op niveau 3 */
.${P}-lijst { position: absolute; top: calc(100% + 6px); left: 0; right: 0; z-index: 5; margin: 0; padding: 4px; list-style: none; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: var(--n3); transform-origin: top center; animation: ${P}-op .26s cubic-bezier(.2,.8,.2,1) both; }
.${P}-lijst[hidden] { display: none; }
@keyframes ${P}-op { from { opacity: 0; transform: translateY(-6px) scale(.97); } }
.${P}-optie { position: relative; isolation: isolate; display: flex; flex-direction: column; justify-content: center; min-height: 44px; padding: 5px 38px 5px 12px; border-radius: 6px; color: var(--on-surface); font-size: .9rem; cursor: pointer; min-width: 0; }
.${P}-optie[hidden], .${P}-leeg[hidden], .${P}-kaartje[hidden], .${P}-nog[hidden] { display: none; }
.${P}-naam, .${P}-plaats { overflow-wrap: break-word; hyphens: manual; min-width: 0; }
.${P}-plaats { font-size: .76rem; color: var(--on-surface-variant); }
.${P}-vink { position: absolute; right: 12px; top: 50%; width: 18px; height: 18px; margin-top: -9px; color: var(--primary); opacity: 0; }
.${P}-gekozen .${P}-vink { opacity: 1; }
.${P}-gekozen .${P}-naam { font-weight: 700; }
.${P}-leeg { padding: 12px; color: var(--on-surface-variant); font-size: .84rem; overflow-wrap: break-word; }
.${P}-status { margin: 0; padding: 0 14px; min-height: 0; color: var(--primary); font-size: .8rem; font-weight: 600; overflow-wrap: break-word; }
.${P}-status:not(:empty) { padding: 8px 14px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); border-radius: 0 0 12px 12px; }
/* een gekozen relatie kleurt de rand van het veld; de keuze blijkt ook uit het vinkje en de vette naam in de lijst */
.${P}-app[data-gekozen] .${P}-veld { border-color: var(--primary); }

/* A: contactschaduw onder het veld, tonale actieve optie */
.${P}-a .${P}-anker::before { content: ""; position: absolute; left: 8px; right: 8px; top: calc(100% - 1px); z-index: 4; height: 6px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 2px rgba(15,42,92,.16), 0 5px 8px rgba(15,42,92,.12); opacity: 0; transition: opacity .22s; pointer-events: none; }
.${P}-a.${P}-open .${P}-anker::before { opacity: 1; }
.${P}-a .${P}-actief { background: var(--surface-low); box-shadow: inset 3px 0 0 var(--secondary); color: var(--primary); }
.${P}-a .${P}-optie:hover { background: var(--surface-low); }

/* B: sluier achter het veld, actieve optie als opgetilde tegel, gekozen relatie als kaartje dat landt */
.${P}-sluier { position: absolute; inset: 0; z-index: 2; border-radius: 0 0 12px 12px; background: rgba(15,42,92,.14); opacity: 0; transition: opacity .25s; pointer-events: none; }
.${P}-open .${P}-sluier { opacity: 1; }
.${P}-b .${P}-optie { margin: 2px 0; border: 1px solid transparent; transition: transform .22s cubic-bezier(.2,.8,.2,1); }
.${P}-b .${P}-optie::after { content: ""; position: absolute; inset: -1px; z-index: -1; border-radius: inherit; box-shadow: var(--n2); opacity: 0; transition: opacity .22s; pointer-events: none; }
.${P}-b .${P}-actief { z-index: 1; background: var(--surface-lowest); border-color: var(--outline-variant); color: var(--primary); transform: translateY(-1px); }
.${P}-b .${P}-actief::after { opacity: 1; }
.${P}-b .${P}-optie:active { transform: translateY(0); }
.${P}-b .${P}-optie:active::after { opacity: 0; }
.${P}-slot { margin-top: 14px; min-width: 0; }
.${P}-nog { margin: 0; padding: 12px; border: 1px dashed var(--outline-variant); border-radius: 10px; color: var(--on-surface-variant); font-size: .84rem; overflow-wrap: break-word; }
.${P}-kaartje { position: relative; isolation: isolate; display: flex; align-items: center; gap: 10px; min-width: 0; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: var(--n1); }
.${P}-kaartje::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; box-shadow: var(--n3); opacity: 0; pointer-events: none; }
.${P}-neer { animation: ${P}-land .5s cubic-bezier(.2,.8,.2,1) both; }
.${P}-neer::after { animation: ${P}-schaduw .5s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${P}-land { from { opacity: 0; transform: translateY(-10px) scale(1.03); } }
@keyframes ${P}-schaduw { from { opacity: 1; } to { opacity: 0; } }
.${P}-ini { flex: none; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: var(--primary); color: var(--on-primary); font-size: .85rem; font-weight: 700; }
.${P}-kt { min-width: 0; display: flex; flex-direction: column; }
.${P}-kn, .${P}-kp { overflow-wrap: break-word; hyphens: manual; min-width: 0; }
.${P}-kp { color: var(--on-surface-variant); font-size: .78rem; }
/* donker: een hoger vlak is lichter en heeft een rand; de sluier wordt donkerder */
:root[data-theme="dark"] .${P}-lijst, :root[data-theme="dark"] .${P}-kaartje, :root[data-theme="dark"] .${P}-b .${P}-actief { background: var(--surface-high); border-color: var(--outline); }
:root[data-theme="dark"] .${P}-a .${P}-actief { background: var(--surface-container); }
:root[data-theme="dark"] .${P}-a .${P}-optie:hover { background: var(--surface-container); }
:root[data-theme="dark"] .${P}-sluier { background: rgba(0,0,0,.4); }
:root[data-theme="dark"] .${P}-a .${P}-anker::before { box-shadow: 0 2px 2px rgba(0,0,0,.5), 0 5px 8px rgba(0,0,0,.4); }
@media (prefers-reduced-motion: reduce) {
  .${P}-lijst, .${P}-neer, .${P}-neer::after { animation: none !important; }
  .${P}-veld, .${P}-veld::before, .${P}-veld::after, .${P}-pijl, .${P}-sluier, .${P}-optie, .${P}-optie::after, .${P}-a .${P}-anker::before { transition: none !important; }
}
`;

/* Gedrag van beide varianten: combobox volgens WAI-ARIA (typen filtert, pijltjes kiezen, Enter bevestigt, Esc sluit). */
function motor(P) {
  const R = "[data-im-dz]";
  const open = new Set();
  const q = (r, s) => r.querySelector(s);
  const inp = (r) => q(r, "." + P + "-input");
  const lijst = (r) => q(r, "." + P + "-lijst");
  const alle = (r) => [...r.querySelectorAll("." + P + "-optie")];
  const zicht = (r) => alle(r).filter((o) => !o.hidden);
  const meld = (r, t) => { const s = q(r, "." + P + "-status"); if (s) s.textContent = t; };
  const isOpen = (r) => r.classList.contains(P + "-open");

  function actief(r, o) {
    alle(r).forEach((x) => { const aan = x === o; x.classList.toggle(P + "-actief", aan); });
    if (o) inp(r).setAttribute("aria-activedescendant", o.id); else inp(r).removeAttribute("aria-activedescendant");
  }
  function filter(r) {
    const tekst = inp(r).value.trim();
    const t = r.hasAttribute("data-gekozen") ? "" : tekst.toLowerCase();
    const l = alle(r);
    l.forEach((o) => { o.hidden = t !== "" && (o.dataset.dzNaam + " " + o.dataset.dzPlaats).toLowerCase().indexOf(t) < 0; });
    const z = l.filter((o) => !o.hidden);
    q(r, "." + P + "-leeg").hidden = z.length > 0;
    const nu = z.find((o) => o.classList.contains(P + "-actief"));
    actief(r, z.length ? nu || z[0] : null);
    meld(r, z.length ? z.length + (z.length === 1 ? " relatie gevonden" : " relaties gevonden") + (t ? " voor “" + tekst + "”" : "") : "Geen relatie gevonden voor “" + tekst + "”");
  }
  function openen(r) {
    if (isOpen(r)) return;
    lijst(r).hidden = false;
    inp(r).setAttribute("aria-expanded", "true");
    inp(r).setAttribute("aria-controls", lijst(r).id);
    r.classList.add(P + "-open");
    open.add(r);
    filter(r);
  }
  function sluit(r) {
    lijst(r).hidden = true;
    inp(r).setAttribute("aria-expanded", "false");
    inp(r).removeAttribute("aria-controls");
    inp(r).removeAttribute("aria-activedescendant");
    r.classList.remove(P + "-open");
    open.delete(r);
  }
  function wis(r) {
    r.removeAttribute("data-gekozen");
    alle(r).forEach((o) => { o.classList.remove(P + "-gekozen"); o.setAttribute("aria-selected", "false"); });
    const k = q(r, "." + P + "-kaartje");
    if (k) { k.hidden = true; k.classList.remove(P + "-neer"); q(r, "." + P + "-nog").hidden = false; }
  }
  function kies(r, o) {
    inp(r).value = o.dataset.dzNaam;
    r.setAttribute("data-gekozen", "");
    alle(r).forEach((x) => { const g = x === o; x.classList.toggle(P + "-gekozen", g); x.setAttribute("aria-selected", g ? "true" : "false"); });
    sluit(r);
    meld(r, "Gekozen: " + o.dataset.dzNaam + " (voorbeeld; er wordt niets bewaard).");
    const k = q(r, "." + P + "-kaartje");
    if (k) {
      q(k, "." + P + "-ini").textContent = o.dataset.dzNaam.charAt(0);
      q(k, "." + P + "-kn").textContent = o.dataset.dzNaam;
      q(k, "." + P + "-kp").textContent = o.dataset.dzPlaats + " · betaaltermijn " + o.dataset.dzTermijn;
      q(r, "." + P + "-nog").hidden = true;
      k.hidden = false;
      k.classList.remove(P + "-neer");
      void k.offsetWidth;
      k.classList.add(P + "-neer");
    }
    inp(r).focus({ preventScroll: true });
  }

  document.querySelectorAll(R).forEach((r) => { if (isOpen(r)) open.add(r); });

  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : null;
    if (!t || t.closest(".im-herspeel")) return;
    const r = t.closest(R);
    for (const x of [...open]) if (x !== r) sluit(x);
    if (!r) return;
    const o = t.closest("." + P + "-optie");
    if (o) { kies(r, o); return; }
    if (t.closest("." + P + "-veld")) { inp(r).focus({ preventScroll: true }); openen(r); return; }
    if (isOpen(r) && !t.closest("." + P + "-lijst")) sluit(r);
  });

  document.addEventListener("input", (e) => {
    const t = e.target;
    if (!t.matches || !t.matches("." + P + "-input")) return;
    const r = t.closest(R);
    if (!r) return;
    wis(r);
    if (!isOpen(r)) openen(r); else filter(r);
  });

  document.addEventListener("keydown", (e) => {
    const t = e.target;
    if (!t.matches || !t.matches("." + P + "-input")) return;
    const r = t.closest(R);
    if (!r) return;
    const z = zicht(r);
    const i = z.findIndex((o) => o.classList.contains(P + "-actief"));
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!isOpen(r)) { openen(r); return; }
      if (!z.length) return;
      const n = e.key === "ArrowDown" ? (i + 1) % z.length : (i - 1 + z.length) % z.length;
      actief(r, z[n]);
    } else if (e.key === "Enter") {
      if (isOpen(r) && i >= 0) { e.preventDefault(); kies(r, z[i]); }
    } else if (e.key === "Escape") {
      if (isOpen(r)) { e.preventDefault(); sluit(r); }
      else if (t.value) { e.preventDefault(); t.value = ""; wis(r); meld(r, ""); }
    } else if (e.key === "Tab") {
      if (isOpen(r)) sluit(r);
    }
  });

  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll(R).forEach((r) => {
      sluit(r);
      wis(r);
      inp(r).value = r.dataset.dzStart || "";
      void r.offsetWidth;
      openen(r);
    });
  });
}

export const js = `(${motor.toString()})(${JSON.stringify(P)});`;

export const varianten = [
  diepte(
    "Zwevende lijst met contactschaduw",
    bouw("a", ""),
    "Het veld is in rust verzonken (fijne binnenschaduw bovenaan) en tilt bij focus een stap omhoog naar niveau 2. De lijst zweeft op niveau 3 en schaalt uit het veld; direct onder het veld ligt een korte, scherpe contactschaduw die laat zien waar het paneel aan het veld hangt. De formulierregels erachter blijven ongemoeid. Typ om te filteren, kies met de pijltoetsen, bevestig met Enter of tik; Esc sluit.",
  ),
  diepte(
    "Veld boven een sluier, opgetilde keuze",
    bouw("b", "ba"),
    "Het veld en de lijst liggen boven een lichte sluier over de rest van het formulier, zodat de aandacht bij de keuze blijft. De optie die klaarstaat ligt als tegel een stap hoger (niveau 2) en zakt bij indrukken terug. Na de keuze landt de relatie als kaartje onder het veld: het zakt van niveau 3 naar 1. De gekozen optie draagt ook een vinkje en vetgedrukte naam.",
  ),
];

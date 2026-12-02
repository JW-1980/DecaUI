// Kandidaat-component Adresveld (postcode, huisnummer, toevoeging, straat, plaats, land). Ontwerp, geen implementatie in packages/ui (§2.1).
// Geen adressuggestie via een externe dienst: er gaat niets naar buiten (open punt in docs/COMPONENTEN-STANDAARDISATIE.md).
// Voorbeeldadressen zijn verzonnen (Voorbeeldstraat, Voorbeeldstad). De postcodecontrole is alleen de notatie 4 cijfers + 2 letters
// zoals OrganisatieFormulier.tsx die nu controleert; de echte controle blijft bij de rekenkern en de bron van de gebruiker.
import { variant, staat } from "../runtime.mjs";

const LANDEN = [["NL", "Nederland"], ["BE", "België"], ["DE", "Duitsland"], ["FR", "Frankrijk"]];
const ATTR = {
  postcode: 'autocomplete="postal-code" maxlength="10" spellcheck="false"',
  nr: 'inputmode="numeric" maxlength="6" spellcheck="false"',
  toev: 'maxlength="8" spellcheck="false"',
  straat: 'autocomplete="address-line1" maxlength="200"',
  plaats: 'autocomplete="address-level2" maxlength="200"',
};
const LABEL = { postcode: "Postcode", nr: "Huisnummer", toev: "Toevoeging", straat: "Straat", plaats: "Plaats" };
const CLS = { postcode: "nw-adresveld-pc", nr: "nw-adresveld-nr", toev: "nw-adresveld-toev", straat: "nw-adresveld-straat", plaats: "nw-adresveld-plaats", land: "nw-adresveld-land" };
const pcHint = (land) => (land === "NL" ? "Bijvoorbeeld 1234 AB" : "Notatie van het land, geen controle");
const FOUT = "Vul een postcode in zoals 1234 AB.";

// Eén cel van het raster: label, invoer, hulptekst en (alleen bij de postcode) een foutregel die met `hidden` verborgen is.
const cel = (p, k, w = {}, o = {}) => {
  const id = `${p}-${k}`;
  if (k === "land") {
    const opts = LANDEN.map(([c, n]) => `<option value="${c}"${c === (w.land || "NL") ? " selected" : ""}>${n}</option>`).join("");
    return `<div class="field ${CLS.land}"><label class="label" for="${id}">Land</label><select class="input" id="${id}" data-adr="land" autocomplete="country">${opts}</select></div>`;
  }
  const pc = k === "postcode";
  const waarde = w[k] ? ` value="${w[k]}"` : "";
  const hint = pc ? `<p class="hint" id="${id}-h" data-adr-pchint>${pcHint(w.land || "NL")}</p>` : "";
  const fout = pc ? `<p class="error" id="${id}-f"${o.fout ? "" : " hidden"}><span class="sr-only">Fout: </span><span data-t>${o.fout || ""}</span></p>` : "";
  const desc = pc ? [`${id}-h`, o.fout && `${id}-f`].filter(Boolean).join(" ") : "";
  return `<div class="field ${CLS[k]}"><label class="label" for="${id}">${LABEL[k]}</label><input class="input" id="${id}" type="text" data-adr="${k}" ${ATTR[k]}${waarde}${o.fout && pc ? ' aria-invalid="true"' : ""}${desc ? ` aria-describedby="${desc}"` : ""}>${hint}${fout}</div>`;
};
const ALLE = ["postcode", "nr", "toev", "straat", "plaats", "land"];
const raster = (p, w = {}, o = {}, sleutels = ALLE) => `<div class="nw-adresveld-raster">${sleutels.map((k) => cel(p, k, w, o)).join("")}</div>`;
const groep = (p, w = {}, o = {}) =>
  `<div class="nw-adresveld-wrap"><fieldset class="nw-adresveld${o.los ? " nw-adresveld-los" : ""}" data-nw-adr${o.attr ? " " + o.attr : ""}><legend${o.verborgen ? ' class="sr-only"' : ""}>${o.legenda || "Bezoekadres"}</legend>${raster(p, w, o, o.sleutels)}${o.extra || ""}</fieldset></div>`;
const blok = (naam, adres, pc, plaats, land = "") =>
  `<address class="nw-adresveld-blok" data-adresblok><p class="nw-adresveld-naam">${naam}</p><p>${adres}</p><p>${pc} ${plaats}</p>${land && land !== "NL" ? `<p>${land}</p>` : ""}</address>`;
const breed = (html) => html.replace('<figure class="state">', '<figure class="state nw-adresveld-breed">');
const tel = (html) => `<div class="nw-adresveld-tel">${html}</div>`;

const NL = { postcode: "1234 AB", nr: "12", toev: "A", straat: "Voorbeeldstraat", plaats: "Voorbeeldstad" };

// Flip- en lade-varianten hebben een samenvatting met dezelfde regels als Adresblok.
const samenvatting = (naam) =>
  `<address class="nw-adresveld-blok" data-adresblok><p class="nw-adresveld-naam">${naam}</p><p data-uit="straat">Voorbeeldstraat 12 A</p><p data-uit="plaats">1234 AB Voorbeeldstad</p><p data-uit="land" hidden></p></address>`;

export const css = `
.nw-adresveld-wrap { container-type: inline-size; width: 100%; min-width: 0; }
.nw-adresveld { margin: 0; min-width: 0; padding: 16px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); color: var(--on-surface); }
.nw-adresveld-los { padding: 0; border: 0; background: transparent; }
.nw-adresveld > legend { float: left; width: 100%; padding: 0; margin: 0 0 4px; font-size: 1rem; font-weight: 700; overflow-wrap: anywhere; }
.nw-adresveld > legend.sr-only { float: none; width: 1px; margin: -1px; }
.nw-adresveld > legend:not(.sr-only) ~ * { clear: both; }
.nw-adresveld-raster { display: grid; gap: 12px; grid-template-columns: minmax(0, 1fr); margin-top: 12px; }
.nw-adresveld-raster > .field { min-width: 0; }
.nw-adresveld .hint { overflow-wrap: anywhere; }
.nw-adresveld .error { display: flex; gap: 4px; font-weight: 600; overflow-wrap: anywhere; }
.nw-adresveld .error[hidden] { display: none; }
.nw-adresveld .input[aria-invalid="true"] { border-color: var(--error); background: var(--kritiek-vlak); }
.nw-adresveld select.input { padding-right: 8px; }
@container (min-width: 280px) {
  .nw-adresveld-raster { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .nw-adresveld-toev, .nw-adresveld-straat, .nw-adresveld-plaats, .nw-adresveld-land { grid-column: 1 / -1; }
}
@container (min-width: 560px) {
  .nw-adresveld-raster { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .nw-adresveld-pc, .nw-adresveld-straat, .nw-adresveld-plaats, .nw-adresveld-land { grid-column: span 2; }
  .nw-adresveld-nr, .nw-adresveld-toev { grid-column: span 1; }
}
.nw-adresveld-breed { grid-column: 1 / -1; }
.nw-adresveld-tel { flex: 1 1 100%; width: 100%; max-width: 268px; margin: 0 auto; padding: 14px 8px; border: 1px solid var(--outline); border-radius: 26px; background: var(--surface); }
.nw-adresveld-tel .nw-adresveld { padding: 6px; border: 0; background: transparent; }
.nw-adresveld-lees { display: grid; gap: 12px; }
.nw-adresveld-kop { margin: 0; font-size: 1rem; font-weight: 700; }
.nw-adresveld-blokken { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr)); gap: 12px; }
.nw-adresveld-blok { margin: 0; padding: 12px; font-style: normal; font-size: .92rem; line-height: 1.5; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); overflow-wrap: anywhere; }
.nw-adresveld-blok p { margin: 0; }
.nw-adresveld-blok p[hidden] { display: none; }
.nw-adresveld-naam { font-weight: 600; }

/* Variant 1: live envelopvoorbeeld */
.im-x-adresveld-env { position: relative; margin-top: 14px; padding: 14px 14px; min-height: 112px; border: 1px solid var(--outline-variant); border-radius: 8px; background: linear-gradient(160deg, #ffffff, #f3f6ff); }
.im-x-adresveld-env::before { content: ""; position: absolute; top: 9px; right: 9px; width: 20px; height: 26px; border: 1px dashed var(--outline); border-radius: 3px; }
.im-x-adresveld-env h4 { margin: 0 0 8px; padding-right: 28px; color: var(--on-surface-variant); font-size: .72rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.im-x-adresveld-env address { max-width: calc(100% - 26px); font-style: normal; font-size: .9rem; line-height: 1.5; overflow-wrap: anywhere; }
.im-x-adresveld-env address p { margin: 0; }
.im-x-adresveld-env address p[hidden] { display: none; }
.im-x-adresveld-env .im-x-adresveld-flits { animation: im-x-adresveld-flits .6s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-adresveld-flits { from { opacity: .2; transform: translateX(-5px); } }

/* Variant 2: postcodestatus met getekend vinkje */
.im-x-adresveld-rij { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 8px; }
.im-x-adresveld-chip { display: inline-flex; align-items: center; gap: 6px; max-width: 100%; padding: 2px 8px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-low); color: var(--on-surface-variant); font-size: .72rem; font-weight: 600; transition: color .3s, background-color .3s, border-color .3s; }
.im-x-adresveld-chip svg { flex: none; width: 14px; height: 14px; }
.im-x-adresveld-chip path { fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 18; stroke-dashoffset: 18; transition: stroke-dashoffset .5s cubic-bezier(.2,.8,.2,1); }
.im-x-adresveld-chip[data-s="leeg"] .p-punt, .im-x-adresveld-chip[data-s="bezig"] .p-punt { stroke-dashoffset: 0; }
.im-x-adresveld-chip[data-s="ok"] { color: var(--succes-tekst); background: var(--succes-vlak); border-color: var(--succes-rand); }
.im-x-adresveld-chip[data-s="ok"] .p-vink { stroke-dashoffset: 0; }
.im-x-adresveld-chip[data-s="fout"] { color: var(--kritiek-tekst); background: var(--kritiek-vlak); border-color: var(--kritiek-rand); }
.im-x-adresveld-chip[data-s="fout"] .p-uitroep { stroke-dashoffset: 0; }
.im-x-adresveld-chip[data-s="bezig"] { color: var(--info-tekst); background: var(--info-vlak); border-color: var(--info-rand); }
.im-x-adresveld-2 .input { transition: border-color .3s; }
.im-x-adresveld-2 .input[aria-invalid="true"] { border-color: var(--error); }

/* Variant 3: straat en plaats klappen open na postcode en huisnummer */
.im-x-adresveld-open { display: grid; grid-template-rows: 0fr; opacity: 0; visibility: hidden; transition: grid-template-rows .45s cubic-bezier(.2,.8,.2,1), opacity .3s, visibility 0s .45s; }
.im-x-adresveld-open > div { min-height: 0; overflow: hidden; margin: 0 -3px; padding: 0 3px; }
[data-im-x-adr="open"][data-open] .im-x-adresveld-open { grid-template-rows: 1fr; opacity: 1; visibility: visible; transition-delay: 0s; }
.im-x-adresveld-open .nw-adresveld-raster { margin-top: 12px; padding-bottom: 3px; }
.im-x-adresveld-stap { margin: 10px 0 0; font-size: .8rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }

/* Variant 4: landkiezer */
.im-x-adresveld-seg { min-width: 0; margin: 0; padding: 0; border: 0; }
.im-x-adresveld-seg > legend { padding: 0 0 4px; font-size: .78rem; font-weight: 600; }
.im-x-adresveld-seg-rij { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 104px), 1fr)); gap: 8px; }
.im-x-adresveld-seg label { position: relative; display: flex; align-items: center; justify-content: center; gap: 6px; min-height: 44px; padding: 0 10px; border: 1px solid var(--outline); border-radius: 8px; background: var(--surface-low); font-size: .88rem; font-weight: 600; text-align: center; cursor: pointer; transition: background-color .25s, border-color .25s, color .25s; }
.im-x-adresveld-seg label:hover { background: var(--surface-container); }
.im-x-adresveld-seg input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.im-x-adresveld-seg label:has(input:focus-visible) { outline: 2px solid var(--secondary); outline-offset: 2px; }
.im-x-adresveld-seg label:has(input:checked) { background: var(--info-vlak); border-color: var(--secondary); color: var(--primary); box-shadow: inset 0 0 0 1px var(--secondary); }
.im-x-adresveld-seg label svg { flex: none; width: 14px; height: 14px; transform: scale(0); transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.im-x-adresveld-seg label:has(input:checked) svg { transform: scale(1); }
.im-x-adresveld-seg label svg path { fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.im-x-adresveld-badgeregel { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; margin: 12px 0 0; font-size: .8rem; color: var(--on-surface-variant); }
.im-x-adresveld-badgeregel .badge { white-space: normal; }

/* Variant 5: telefoon met onderlade */
.im-x-adresveld-tel { position: relative; width: min(100%, 300px); height: 520px; margin: 0 auto; overflow: hidden; border: 1px solid var(--outline); border-radius: 30px; background: var(--surface); }
.im-x-adresveld-tel .im-x-adresveld-scherm { height: 100%; padding: 30px 14px 14px; display: flex; flex-direction: column; gap: 12px; }
.im-x-adresveld-tel .im-x-adresveld-scherm::before { content: ""; position: absolute; top: 9px; left: 50%; width: 56px; height: 6px; margin-left: -28px; border-radius: 6px; background: var(--outline-variant); }
.im-x-adresveld-tel h4 { margin: 0; font-size: 1rem; }
.im-x-adresveld-tel .im-x-adresveld-kaartje { padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); display: grid; gap: 10px; }
.im-x-adresveld-tel .im-x-adresveld-kaartje .nw-adresveld-blok { padding: 0; border: 0; background: transparent; }
.im-x-adresveld-tel .im-x-adresveld-regel { height: 10px; border-radius: 5px; background: var(--surface-container); }
.im-x-adresveld-tel .im-x-adresveld-achter { position: absolute; inset: 0; background: rgba(11,28,48,.3); opacity: 0; pointer-events: none; transition: opacity .3s; }
.im-x-adresveld-tel .im-x-adresveld-sheet { position: absolute; inset: auto 0 0 0; max-height: 86%; overflow: auto; padding: 8px 14px 0; border-top: 1px solid var(--outline-variant); border-radius: 20px 20px 0 0; background: var(--surface-lowest); transform: translateY(104%); visibility: hidden; transition: transform .45s cubic-bezier(.2,.8,.2,1), visibility 0s .45s; }
.im-x-adresveld-tel .im-x-adresveld-greep { display: block; width: 40px; height: 4px; margin: 0 auto 8px; border-radius: 4px; background: var(--outline-variant); }
.im-x-adresveld-tel .im-x-adresveld-sheet h4 { margin: 0; }
.im-x-adresveld-tel .im-x-adresveld-sheet .nw-adresveld-raster { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.im-x-adresveld-tel .im-x-adresveld-sheet .nw-adresveld-toev, .im-x-adresveld-tel .im-x-adresveld-sheet .nw-adresveld-straat, .im-x-adresveld-tel .im-x-adresveld-sheet .nw-adresveld-plaats, .im-x-adresveld-tel .im-x-adresveld-sheet .nw-adresveld-land { grid-column: 1 / -1; }
.im-x-adresveld-tel .im-x-adresveld-acties { position: sticky; bottom: 0; display: flex; flex-wrap: wrap; gap: 8px; margin: 14px -14px 0; padding: 10px 14px 16px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.im-x-adresveld-tel .im-x-adresveld-acties .btn { flex: 1 1 110px; }
.im-x-adresveld-tel[data-open] > .im-x-adresveld-achter { opacity: 1; pointer-events: auto; }
.im-x-adresveld-tel[data-open] > .im-x-adresveld-sheet { transform: none; visibility: visible; transition-delay: 0s; }

/* Variant 6: zwevende labels */
.im-x-adresveld-fl { position: relative; }
.im-x-adresveld-fl .im-x-adresveld-in { position: relative; }
.im-x-adresveld-fl .input { min-height: 52px; padding: 22px 34px 6px 12px; }
.im-x-adresveld-fl select.input { padding-right: 8px; }
.im-x-adresveld-fl .im-x-adresveld-lb { position: absolute; left: 13px; top: 14px; max-width: calc(100% - 46px); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; transform-origin: left top; color: var(--on-surface-variant); pointer-events: none; transition: transform .22s cubic-bezier(.2,.8,.2,1), color .2s; }
.im-x-adresveld-fl input:focus ~ .im-x-adresveld-lb, .im-x-adresveld-fl input:not(:placeholder-shown) ~ .im-x-adresveld-lb, .im-x-adresveld-fl select ~ .im-x-adresveld-lb { transform: translateY(-9px) scale(.74); }
.im-x-adresveld-fl input:focus ~ .im-x-adresveld-lb { color: var(--primary); }
.im-x-adresveld-fl .im-x-adresveld-vink { position: absolute; right: 11px; top: 18px; width: 16px; height: 16px; color: var(--succes-tekst); transform: scale(0); transition: transform .3s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
.im-x-adresveld-fl .im-x-adresveld-vink path { fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.im-x-adresveld-fl input:not(:placeholder-shown):not([aria-invalid="true"]) ~ .im-x-adresveld-vink { transform: scale(1); }

/* Variant 7: adres plakken en laten verdelen */
.im-x-adresveld-plak > .field { margin-bottom: 10px; }
.im-x-adresveld-plak textarea.input { min-height: 64px; padding: 10px 12px; resize: vertical; }
.im-x-adresveld-acties { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.im-x-adresveld-acties .btn[hidden] { display: none; }
.im-x-adresveld-status { margin: 8px 0 0; font-size: .8rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.im-x-adresveld-plak .nw-adresveld { margin-top: 12px; }
.im-x-adresveld-plak .im-x-adresveld-nieuw { animation: im-x-adresveld-in .5s cubic-bezier(.2,.8,.2,1) both; animation-delay: var(--d, 0ms); }
@keyframes im-x-adresveld-in { from { opacity: .15; transform: translateY(6px); } }

/* Variant 8: omdraaien tussen lezen en bewerken */
.im-x-adresveld-flip { position: relative; height: var(--h, 190px); perspective: 1100px; transition: height .4s cubic-bezier(.2,.8,.2,1); }
.im-x-adresveld-flip > .im-x-adresveld-vlak { position: absolute; top: 0; left: 0; width: 100%; box-sizing: border-box; min-width: 0; backface-visibility: hidden; transition: transform .6s cubic-bezier(.2,.8,.2,1), visibility 0s .6s; }
.im-x-adresveld-flip > .im-x-adresveld-voor { display: grid; align-content: start; gap: 12px; transform: rotateY(0deg); transition-delay: 0s; }
.im-x-adresveld-flip > .im-x-adresveld-achter { transform: rotateY(180deg); visibility: hidden; }
.im-x-adresveld-flip.im-x-adresveld-om > .im-x-adresveld-voor { transform: rotateY(-180deg); visibility: hidden; transition-delay: 0s, .6s; }
.im-x-adresveld-flip.im-x-adresveld-om > .im-x-adresveld-achter { transform: rotateY(0deg); visibility: visible; transition-delay: 0s; }
.im-x-adresveld-flip .im-x-adresveld-acties { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
.im-x-adresveld-flip .im-x-adresveld-voor .im-x-adresveld-acties { margin-top: 0; }
.im-x-adresveld-flip .im-x-adresveld-acties .btn { flex: 1 1 120px; }
@media (prefers-reduced-motion: reduce) { .im-x-adresveld-flip, .im-x-adresveld-flip > .im-x-adresveld-vlak { transition: none; } }
`;

export const js = `(() => {
  const RE = /^\\d{4}\\s?[A-Za-z]{2}$/;
  const FOUT = ${JSON.stringify(FOUT)};
  const mooi = (v) => { const m = /^(\\d{4})\\s?([A-Za-z]{2})$/.exec(v.trim()); return m ? m[1] + " " + m[2].toUpperCase() : v.trim(); };
  const veld = (root, k) => root.querySelector('[data-adr="' + k + '"]');
  const landVan = (root) => root.dataset.land || (veld(root, "land") ? veld(root, "land").value : "NL");
  const landNaam = (root) => { const l = veld(root, "land"); return l && l.options ? l.options[l.selectedIndex].text : ""; };
  const zetFout = (inp, tekst) => {
    const f = inp.closest(".field"), e = f && f.querySelector(".error"), h = f && f.querySelector(".hint");
    if (!e) return;
    e.querySelector("[data-t]").textContent = tekst || "";
    e.hidden = !tekst;
    if (tekst) inp.setAttribute("aria-invalid", "true"); else inp.removeAttribute("aria-invalid");
    const d = [h && h.id, tekst && e.id].filter(Boolean).join(" ");
    if (d) inp.setAttribute("aria-describedby", d); else inp.removeAttribute("aria-describedby");
  };
  const controleer = (root) => {
    const p = veld(root, "postcode"); if (!p) return true;
    const v = p.value.trim();
    if (landVan(root) !== "NL" || v === "") { zetFout(p, ""); return true; }
    if (RE.test(v)) { p.value = mooi(v); zetFout(p, ""); return true; }
    zetFout(p, FOUT); return false;
  };
  const landGewijzigd = (root) => {
    const h = root.querySelector("[data-adr-pchint]");
    if (h) h.textContent = landVan(root) === "NL" ? "Bijvoorbeeld 1234 AB" : "Notatie van het land, geen controle";
    controleer(root);
  };
  const rootVan = (h) => (h.matches("[data-nw-adr]") ? h : h.querySelector("[data-nw-adr]"));
  const waarde = (root, k) => { const e = veld(root, k); return e ? e.value.trim() : ""; };
  const flits = (p) => { p.classList.remove("im-x-adresveld-flits"); void p.offsetWidth; p.classList.add("im-x-adresveld-flits"); };
  // Vult een samenvatting (Adresblok-regels) uit de velden van een root.
  const vul = (host, root, effect) => {
    const toev = waarde(root, "toev");
    const r = {
      straat: (waarde(root, "straat") + " " + waarde(root, "nr") + (toev ? " " + toev : "")).trim() || "Straat en huisnummer",
      plaats: (waarde(root, "postcode") + " " + waarde(root, "plaats")).trim() || "Postcode en plaats",
      land: landVan(root) === "NL" ? "" : landNaam(root),
    };
    for (const k in r) {
      const p = host.querySelector('[data-uit="' + k + '"]'); if (!p) continue;
      p.hidden = k === "land" && !r[k];
      if (p.textContent !== r[k]) { p.textContent = r[k]; if (effect && !p.hidden) flits(p); }
    }
  };

  // Per variant: bijwerken bij typen, kiezen of verlaten van een veld.
  const bij = {
    env: (h, e) => { vul(h, rootVan(h), e.type === "input"); },
    chip: (h, e) => {
      const p = veld(h, "postcode"), chip = h.querySelector("[data-chip]"); if (!p || e.target !== p) return;
      const v = p.value.trim();
      if (e.type === "focusout" && RE.test(v)) p.value = mooi(v);
      const s = v === "" ? "leeg" : RE.test(v) ? "ok" : (e.type === "focusout" || v.length >= 7) ? "fout" : "bezig";
      const t = { leeg: "Nog niet ingevuld", bezig: "Typ door: 1234 AB", ok: "Notatie klopt", fout: "Notatie klopt niet" }[s];
      chip.dataset.s = s; chip.querySelector("[data-t]").textContent = t;
      if (s === "fout") p.setAttribute("aria-invalid", "true"); else p.removeAttribute("aria-invalid");
    },
    open: (h) => {
      const r = h.querySelector("[data-nw-adr]");
      const open = RE.test(waarde(r, "postcode")) && waarde(r, "nr") !== "";
      if (open) h.dataset.open = "1"; else delete h.dataset.open;
      h.querySelector(".im-x-adresveld-open").firstElementChild.inert = !open;
    },
    seg: (h, e) => {
      const r = rootVan(h);
      if (e.type === "change" && e.target.matches("[data-seg]")) { r.dataset.land = e.target.value; landGewijzigd(r); }
      const b = h.querySelector("[data-adr-badge]"), v = waarde(r, "postcode"), nl = r.dataset.land === "NL";
      const [k, t] = !nl ? ["info", "Geen controle op de notatie"] : v === "" ? ["neutraal", "Nog niet ingevuld"] : RE.test(v) ? ["succes", "Notatie klopt"] : ["aandacht", "Notatie klopt niet"];
      b.className = "badge badge-" + k; b.textContent = t;
    },
  };
  const loop = (e) => {
    const t = e.target; if (!t || !t.closest) return;
    const r = t.closest("[data-nw-adr]");
    if (r) {
      const pc = t.matches('[data-adr="postcode"]');
      if (e.type === "focusout" && pc) controleer(r);
      if (e.type === "input" && pc && t.hasAttribute("aria-invalid") && RE.test(t.value.trim())) zetFout(t, "");
      if (e.type === "change" && t.matches('[data-adr="land"]')) landGewijzigd(r);
    }
    const h = t.closest("[data-im-x-adr]");
    if (h && bij[h.dataset.imXAdr]) bij[h.dataset.imXAdr](h, e);
  };
  ["input", "change", "focusout"].forEach((n) => document.addEventListener(n, loop));

  // Lade (variant 5) en omdraaien (variant 8): focus gaat naar het eerste veld en komt terug op de opener.
  const lade = (h, open) => {
    const s = h.querySelector(".im-x-adresveld-sheet"), inh = h.querySelector(".im-x-adresveld-scherm"), knop = h.querySelector("[data-sheet-open]");
    if (open) {
      h.dataset.open = "1"; s.inert = false; inh.inert = true; knop.setAttribute("aria-expanded", "true");
      veld(s, "postcode").focus({ preventScroll: true });
    } else {
      delete h.dataset.open; s.inert = true; inh.inert = false; knop.setAttribute("aria-expanded", "false");
      knop.focus({ preventScroll: true });
    }
  };
  const omdraaien = (h, om) => {
    const v = h.querySelector(".im-x-adresveld-voor"), a = h.querySelector(".im-x-adresveld-achter");
    h.classList.toggle("im-x-adresveld-om", om); v.inert = om; a.inert = !om; pasHoogte(h);
    if (om) veld(a, "postcode").focus({ preventScroll: true });
    else h.querySelector("[data-flip-open]").focus({ preventScroll: true });
  };
  // De kaart van variant 8 is zo hoog als de zichtbare kant: beide kanten liggen over elkaar, de hoogte komt uit de meting.
  const pasHoogte = (h) => {
    const z = h.querySelector(h.classList.contains("im-x-adresveld-om") ? ".im-x-adresveld-achter" : ".im-x-adresveld-voor");
    if (z && z.offsetHeight) h.style.setProperty("--h", z.offsetHeight + "px");
  };
  const startFlip = () => {
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((l) => l.forEach((x) => { const h = x.target.closest('[data-im-x-adr="flip"]'); if (h) pasHoogte(h); }));
    document.querySelectorAll('[data-im-x-adr="flip"] > .im-x-adresveld-vlak').forEach((v) => ro.observe(v));
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", startFlip); else startFlip();
  const oud = new WeakMap();
  const bewaar = (host, root) => { const o = {}; ["postcode", "nr", "toev", "straat", "plaats", "land"].forEach((k) => { const e = veld(root, k); if (e) o[k] = e.value; }); oud.set(host, o); };
  const herstel = (host, root) => { const o = oud.get(host); if (!o) return; for (const k in o) veld(root, k).value = o[k]; root.dataset.land = ""; controleer(root); };

  // Plakken (variant 7): regelgebaseerd en lokaal; het resultaat is een voorstel dat de gebruiker nakijkt.
  const verdeel = (tekst) => {
    if (/^\\s*postbus\\b/i.test(tekst)) return null; // een postbus is een postadres zonder straat: niet verdelen
    const m = /^\\s*(.+?)\\s+(\\d+)\\s*([A-Za-z0-9\\-]{0,6})\\s*,?\\s*(\\d{4}\\s?[A-Za-z]{2})\\s+(.+?)\\s*$/.exec(tekst);
    return m ? { straat: m[1], nr: m[2], toev: m[3], postcode: mooi(m[4]), plaats: m[5] } : null;
  };

  document.addEventListener("click", (e) => {
    const t = e.target; if (!t || !t.closest) return;
    const h = t.closest("[data-im-x-adr]"); if (!h) return;
    const soort = h.dataset.imXAdr;
    if (soort === "sheet") {
      const root = h.querySelector("[data-nw-adr]");
      if (t.closest("[data-sheet-open]")) { bewaar(h, root); lade(h, true); }
      else if (t.closest("[data-sheet-sluit]") || t.classList.contains("im-x-adresveld-achter")) { herstel(h, root); lade(h, false); }
      else if (t.closest("[data-sheet-bewaar]")) {
        if (!controleer(root)) { veld(root, "postcode").focus({ preventScroll: true }); return; }
        vul(h.querySelector(".im-x-adresveld-kaartje"), root, true); lade(h, false);
      }
    } else if (soort === "flip") {
      const root = h.querySelector("[data-nw-adr]");
      if (t.closest("[data-flip-open]")) { bewaar(h, root); omdraaien(h, true); }
      else if (t.closest("[data-flip-annuleer]")) { herstel(h, root); omdraaien(h, false); }
      else if (t.closest("[data-flip-klaar]")) {
        if (!controleer(root)) { veld(root, "postcode").focus({ preventScroll: true }); return; }
        vul(h.querySelector(".im-x-adresveld-voor"), root, false); omdraaien(h, false);
      }
    } else if (soort === "plak") {
      const root = h.querySelector("[data-nw-adr]"), st = h.querySelector("[data-plak-status]"), terug = h.querySelector("[data-plak-terug]");
      if (t.closest("[data-plak-verdeel]")) {
        const r = verdeel(h.querySelector("[data-plak-tekst]").value);
        if (!r) { st.textContent = "Dit adres kon niet worden verdeeld. Vul de velden zelf in."; return; }
        bewaar(h, root);
        const velden = ["postcode", "nr", "toev", "straat", "plaats"];
        velden.forEach((k) => { veld(root, k).value = r[k] || ""; });
        const cellen = velden.map((k) => veld(root, k).closest(".field"));
        cellen.forEach((c) => c.classList.remove("im-x-adresveld-nieuw")); void root.offsetWidth;
        cellen.forEach((c, i) => { c.style.setProperty("--d", i * 70 + "ms"); c.classList.add("im-x-adresveld-nieuw"); });
        controleer(root); terug.hidden = false;
        st.textContent = "Voorstel ingevuld: controleer de velden en pas ze zo nodig aan.";
      } else if (t.closest("[data-plak-terug]")) {
        herstel(h, root); terug.hidden = true; st.textContent = "Teruggezet: de velden zijn zoals ze waren.";
        h.querySelector("[data-plak-tekst]").focus({ preventScroll: true });
      }
    }
  });
  document.addEventListener("keydown", (e) => {
    if ((e.key !== "Escape" && e.key !== "Tab") || !e.target.closest) return;
    const h = e.target.closest("[data-im-x-adr]"); if (!h) return;
    const root = h.querySelector("[data-nw-adr]");
    if (e.key === "Tab") {
      // De lade is modaal: Tab en Shift+Tab blijven binnen de lade.
      if (h.dataset.imXAdr !== "sheet" || !h.dataset.open) return;
      const s = h.querySelector(".im-x-adresveld-sheet");
      const f = [...s.querySelectorAll("button, input, select, textarea, [href]")].filter((x) => !x.disabled && !x.hidden && !x.closest("[hidden]"));
      if (!f.length) return;
      const eerste = f[0], laatste = f[f.length - 1];
      if (!s.contains(document.activeElement)) { e.preventDefault(); eerste.focus(); }
      else if (e.shiftKey && document.activeElement === eerste) { e.preventDefault(); laatste.focus(); }
      else if (!e.shiftKey && document.activeElement === laatste) { e.preventDefault(); eerste.focus(); }
      return;
    }
    if (h.dataset.imXAdr === "sheet" && h.dataset.open) { herstel(h, root); lade(h, false); }
    else if (h.dataset.imXAdr === "flip" && h.classList.contains("im-x-adresveld-om")) { herstel(h, root); omdraaien(h, false); }
  });
  // Opnieuw afspelen: het vinkje van variant 2 tekent zich opnieuw.
  document.addEventListener("im-herspeel", (e) => {
    const chip = e.target.querySelector && e.target.querySelector("[data-chip]"); if (!chip) return;
    const s = chip.dataset.s; chip.dataset.s = "leeg"; setTimeout(() => { chip.dataset.s = s; }, 250);
  });
})();`;

// ---------- Toestanden ----------
export const sectie = {
  titel: "Adresveld",
  doel:
    "Samengestelde invoer voor een Nederlands adres in vaste volgorde: postcode, huisnummer, toevoeging, straat, plaats en land, met een voorcontrole op de notatie van de postcode en een alleen-lezen weergave als Adresblok. Nog geen component in packages/ui; nu telkens los gebouwd met losse Invoervelden in 13 bestanden met een veld of label voor postcode, huisnummer of straat (eigen telling met grep; de opdracht noemde 11), o.a. apps/web/src/paginas/AdministratieFormulier.tsx, apps/web/src/paginas/BedrijfsgegevensKaart.tsx en apps/web/src/gemeenschap/organisatie/OrganisatieFormulier.tsx. De weergave bestaat al: Adresblok in packages/ui/src/componenten/BriefDocument.tsx. Er gaat niets naar een externe adresdienst; adressuggestie vraagt eerst een besluit.",
  props: [
    ["waarde", "{ straat, huisnummer, toevoeging?, postcode, plaats, land }", "Het adres als één object. Het land is een landcode (standaard `NL`), zoals `Adresblok` die nu al gebruikt."],
    ["onWijzig", "(waarde) => void", "Wordt aangeroepen bij elke wijziging van een deel; de postcode wordt bij verlaten van het veld genormaliseerd naar `1234 AB`."],
    ["label", "string", "Legenda van de groep, bijvoorbeeld *Bezoekadres* of *Postadres*; echte `fieldset` met `legend`."],
    ["fouten", "{ postcode?, huisnummer?, straat?, plaats? }", "Foutmelding per deel; de melding staat onder het veld en is gekoppeld met `aria-describedby` en `aria-invalid`."],
    ["alleenLezen", "boolean", "Toont de waarde als `Adresblok` in plaats van invoervelden."],
    ["uitgeschakeld", "boolean", "Zet `disabled` op de hele groep."],
    ["Toetsenbord", "Tab, Shift+Tab", "Volgorde: postcode, huisnummer, toevoeging, straat, plaats, land. Elk veld is minstens 44px hoog; autocomplete-waarden volgen de HTML-standaard (`postal-code`, `address-line1`, `address-level2`, `country`)."],
  ],
  staten: [
    staat(
      "Leeg",
      tel(groep("nw-adresveld-1", {})),
      "Alle delen onder elkaar op telefoonbreedte (hier in een telefoonkader van 268px). De postcode toont de notatiehulp *Bijvoorbeeld 1234 AB*; er is nog geen fout, want een leeg veld is aan de formuliercontrole van de pagina. Typ een postcode om de voorcontrole te zien.",
    ),
    breed(staat(
      "Volledig Nederlands adres",
      groep("nw-adresveld-2", NL),
      "Op een brede kaart staan postcode, huisnummer en toevoeging op één rij, daaronder straat en plaats naast elkaar en het land. De postcode staat genormaliseerd als `1234 AB`. Verzonnen adres.",
    )),
    breed(staat(
      "Postcode ongeldig",
      groep("nw-adresveld-3", { ...NL, postcode: "12345 A" }, { fout: FOUT }),
      "De melding is dezelfde tekst als nu in `OrganisatieFormulier.tsx`. Het veld krijgt `aria-invalid`, een rode rand en de melding met het verborgen woord *Fout* voor schermlezers; kleur is niet de enige aanwijzing. Verbeter de postcode en de melding verdwijnt.",
    )),
    breed(staat(
      "Buitenlands adres",
      groep("nw-adresveld-4", { postcode: "2000", nr: "8", straat: "Voorbeeldlaan", plaats: "Voorbeeldstad", land: "BE" }),
      "Bij een ander land dan Nederland zegt de hulptekst *Notatie van het land, geen controle*: de app verzint geen notatie voor andere landen. Wissel het land om de hulptekst en de controle te zien veranderen.",
    )),
    staat(
      "Alleen lezen (Adresblok)",
      `<div class="nw-adresveld nw-adresveld-lees" role="group" aria-labelledby="nw-adresveld-5-kop"><p class="nw-adresveld-kop" id="nw-adresveld-5-kop">Bezoekadres</p><div class="nw-adresveld-blokken">${blok("Voorbeeld B.V.", "Voorbeeldstraat 12 A", "1234 AB", "Voorbeeldstad")}${blok("Voorbeeld Handel", "Voorbeeldlaan 8", "2000", "Voorbeeldstad", "BE")}</div><div><button class="btn btn-text" type="button">Adres wijzigen</button></div></div>`,
      "De weergave volgt `Adresblok`: naam, straat met huisnummer, postcode en plaats, en het land alleen als het niet `NL` is (het blok toont nu de landcode). Daaronder een buitenlands voorbeeld.",
    ),
  ],
  verbeterpunten: [
    "Eén postcodecontrole en één volgorde. Nu controleert alleen `OrganisatieFormulier.tsx` de notatie (`/^\\d{4}\\s?[A-Za-z]{2}$/`); `BedrijfsgegevensKaart.tsx` accepteert elke tekst tot 32 tekens. Eén component geeft overal dezelfde voorcontrole en dezelfde foutmelding; de echte controle blijft bij de bron.",
    "Straat en huisnummer apart bewaren. Nu staat het in één veld (`adres` in `Bedrijfsgegevens`, `address_street` in de organisatie). Een apart huisnummer en toevoeging maken sorteren, opmaak en een latere adrescontrole mogelijk, maar vragen een wijziging van het contract en dus een besluit.",
    "Consistente invulhulp. `AdministratieFormulier.tsx` zet `autoComplete=\"postal-code\"` en `address-level2`, `BedrijfsgegevensKaart.tsx` zet niets. Eén component stelt de standaard `autocomplete`-waarden altijd goed in, zodat de browser en wachtwoordmanagers het adres kunnen invullen zonder dat er een gegeven naar een derde gaat.",
  ],
};

// ---------- Varianten ----------
const env = () => {
  const p = "im-x-adresveld-1";
  const veldenRoot = groep(p, NL, { legenda: "Bezoekadres", attr: 'data-im-x-adr="env"', extra: `<div class="im-x-adresveld-env"><h4>Zo staat het op de vensterenvelop</h4><address><p data-uit="straat">Voorbeeldstraat 12 A</p><p data-uit="plaats">1234 AB Voorbeeldstad</p><p data-uit="land" hidden></p></address></div>` });
  return veldenRoot;
};

export const varianten = [
  variant(
    "Live envelopvoorbeeld",
    env(),
    "Onder de velden staat het adres zoals het op een vensterenvelop komt. Elke wijziging in een veld schuift de regel zacht in beeld; een ander land dan Nederland voegt de landregel toe. Zo ziet de gebruiker meteen of de volgorde klopt.",
  ),
  variant(
    "Postcodestatus met getekend vinkje",
    `<div class="nw-adresveld-wrap im-x-adresveld-2" data-im-x-adr="chip"><fieldset class="nw-adresveld"><legend>Bezoekadres</legend><div class="nw-adresveld-raster">
      <div class="field nw-adresveld-pc"><div class="im-x-adresveld-rij"><label class="label" for="im-x-adresveld-2-postcode">Postcode</label><span class="im-x-adresveld-chip" id="im-x-adresveld-2-chip" data-chip data-s="ok" role="status"><svg viewBox="0 0 16 16" aria-hidden="true"><path class="p-vink" d="M3 8.5l3.2 3.2L13 4.8"/><path class="p-uitroep" d="M8 3.5v5.5M8 12v.1"/><path class="p-punt" d="M8 8v.01"/></svg><span data-t>Notatie klopt</span></span></div><input class="input" id="im-x-adresveld-2-postcode" type="text" data-adr="postcode" ${ATTR.postcode} value="1234 AB" aria-describedby="im-x-adresveld-2-h im-x-adresveld-2-chip"><p class="hint" id="im-x-adresveld-2-h">Bijvoorbeeld 1234 AB</p></div>
      ${cel("im-x-adresveld-2", "nr", { nr: "12" })}${cel("im-x-adresveld-2", "toev", { toev: "A" })}${cel("im-x-adresveld-2", "straat", { straat: "Voorbeeldstraat" })}${cel("im-x-adresveld-2", "plaats", { plaats: "Voorbeeldstad" })}
    </div></fieldset></div>`,
    "De postcode meldt zijn eigen status naast het label: een vinkje dat zich tekent bij een geldige notatie, een uitroepteken bij een foute en een stip tijdens het typen. De status staat ook als tekst en wordt aan schermlezers voorgelezen. *Opnieuw afspelen* tekent het vinkje opnieuw.",
  ),
  variant(
    "Straat en plaats klappen open",
    tel(`<div class="nw-adresveld-wrap" data-im-x-adr="open" data-open="1"><fieldset class="nw-adresveld" data-nw-adr><legend>Bezoekadres</legend>${raster("im-x-adresveld-3", NL, {}, ["postcode", "nr", "toev"])}<div class="im-x-adresveld-open"><div>${raster("im-x-adresveld-3", NL, {}, ["straat", "plaats", "land"])}</div></div><p class="im-x-adresveld-stap">Straat en plaats klappen open zodra postcode en huisnummer kloppen. Er wordt niets opgezocht; u vult ze zelf in.</p></fieldset></div>`),
    "Eerst alleen postcode en huisnummer; zodra de notatie klopt en het huisnummer is ingevuld, klappen straat, plaats en land open (zichtbaar in het telefoonkader). Wis het huisnummer en de rest klapt dicht, met de waarden bewaard en voor het toetsenbord niet bereikbaar.",
  ),
  variant(
    "Landkiezer",
    `<div class="nw-adresveld-wrap"><fieldset class="nw-adresveld" data-nw-adr data-im-x-adr="seg" data-land="NL"><legend>Bezoekadres</legend>
      <fieldset class="im-x-adresveld-seg" style="margin-top:8px"><legend>Land</legend><div class="im-x-adresveld-seg-rij">${LANDEN.map(([c, n]) => `<label><input type="radio" name="im-x-adresveld-4-land" value="${c}" data-seg${c === "NL" ? " checked" : ""}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg><span>${n}</span></label>`).join("")}</div></fieldset>
      ${raster("im-x-adresveld-4", NL, {}, ["postcode", "nr", "toev", "straat", "plaats"])}
      <p class="im-x-adresveld-badgeregel">Controle van de postcode: <span class="badge badge-succes" data-adr-badge role="status">Notatie klopt</span></p>
    </fieldset></div>`,
    "Het land staat bovenaan als vier grote knoppen (op een smal scherm twee bij twee). Kies je Nederland, dan controleert het veld de notatie; kies je een ander land, dan zegt de hulptekst en het label *Geen controle op de notatie*. De gekozen knop krijgt een vinkje, de keuze is dus niet alleen met kleur te zien.",
  ),
  variant(
    "Telefoon met onderlade",
    `<div class="im-x-adresveld-tel" data-im-x-adr="sheet"><div class="im-x-adresveld-scherm"><h4>Relatie</h4><div class="im-x-adresveld-kaartje">${samenvatting("Voorbeeld B.V.")}<button class="btn btn-secondary" type="button" data-sheet-open aria-haspopup="dialog" aria-expanded="false" aria-controls="im-x-adresveld-5-lade">Adres wijzigen</button></div><div class="im-x-adresveld-regel" style="width:70%"></div><div class="im-x-adresveld-regel" style="width:48%"></div></div><div class="im-x-adresveld-achter" aria-hidden="true"></div><div class="im-x-adresveld-sheet" id="im-x-adresveld-5-lade" role="dialog" aria-modal="true" aria-label="Adres wijzigen" inert><span class="im-x-adresveld-greep" aria-hidden="true"></span>${groep("im-x-adresveld-5", NL, { los: true, verborgen: true, legenda: "Adres wijzigen" })}<div class="im-x-adresveld-acties"><button class="btn btn-primary" type="button" data-sheet-bewaar>Bewaren</button><button class="btn btn-secondary" type="button" data-sheet-sluit>Annuleren</button></div></div></div>`,
    "Op een telefoon toont de relatie het adres als blok met één knop. *Adres wijzigen* schuift een onderlade omhoog met postcode en huisnummer naast elkaar en de rest eronder; *Bewaren* controleert de postcode en werkt het blok bij, Escape of *Annuleren* zet alles terug en geeft de focus terug aan de knop.",
  ),
  variant(
    "Zwevende labels",
    `<div class="nw-adresveld-wrap"><fieldset class="nw-adresveld" data-nw-adr><legend>Bezoekadres</legend><div class="nw-adresveld-raster">${[
      ["postcode", NL.postcode],
      ["nr", NL.nr],
      ["toev", ""],
      ["straat", NL.straat],
      ["plaats", NL.plaats],
    ]
      .map(([k, w]) => {
        const id = `im-x-adresveld-6-${k}`;
        const pc = k === "postcode";
        return `<div class="field im-x-adresveld-fl ${CLS[k]}"><div class="im-x-adresveld-in"><input class="input" id="${id}" type="text" data-adr="${k}" ${ATTR[k]} placeholder=" "${w ? ` value="${w}"` : ""}${pc ? ` aria-describedby="${id}-h"` : ""}><label class="im-x-adresveld-lb" for="${id}">${LABEL[k]}</label><svg class="im-x-adresveld-vink" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg></div>${pc ? `<p class="hint" id="${id}-h" data-adr-pchint>${pcHint("NL")}</p><p class="error" id="${id}-f" hidden><span class="sr-only">Fout: </span><span data-t></span></p>` : ""}</div>`;
      })
      .join("")}<div class="field im-x-adresveld-fl ${CLS.land}"><div class="im-x-adresveld-in"><select class="input" id="im-x-adresveld-6-land" data-adr="land" autocomplete="country">${LANDEN.map(([c, n]) => `<option value="${c}"${c === "NL" ? " selected" : ""}>${n}</option>`).join("")}</select><label class="im-x-adresveld-lb" for="im-x-adresveld-6-land">Land</label></div></div></div></fieldset></div>`,
    "Het label staat als tekst in het veld en zweeft omhoog zodra je het veld kiest of iets invult; een ingevuld veld krijgt rechts een klein vinkje. Het label blijft een echt `label` met `for`. De velden zijn 52px hoog in plaats van 44px, omdat het zwevende label ruimte nodig heeft.",
  ),
  variant(
    "Adres plakken en laten verdelen",
    `<div class="im-x-adresveld-plak" data-im-x-adr="plak"><div class="field"><label class="label" for="im-x-adresveld-7-tekst">Adres plakken</label><textarea class="input" id="im-x-adresveld-7-tekst" rows="2" data-plak-tekst aria-describedby="im-x-adresveld-7-h">Voorbeeldstraat 12 A, 1234 AB Voorbeeldstad</textarea><p class="hint" id="im-x-adresveld-7-h">Eén regel, zoals op een briefhoofd. De verdeling gebeurt op dit apparaat met vaste regels; er wordt niets verstuurd.</p></div><div class="im-x-adresveld-acties"><button class="btn btn-secondary" type="button" data-plak-verdeel>Verdeel over de velden</button><button class="btn btn-text" type="button" data-plak-terug hidden>Ongedaan maken</button></div><p class="im-x-adresveld-status" role="status" data-plak-status>Nog niet verdeeld.</p>${groep("im-x-adresveld-7", {})}</div>`,
    "Een adres uit een mail of van een briefhoofd plak je als één regel; de knop verdeelt het over postcode, huisnummer, toevoeging, straat en plaats. Het resultaat is een voorstel: de velden zijn gewoon bewerkbaar, de postcode wordt gecontroleerd en *Ongedaan maken* zet de oude waarden terug. Kan het niet worden verdeeld (ook een postbusadres niet, want dat heeft geen straat), dan staat er een melding en blijven de velden zoals ze waren.",
  ),
  variant(
    "Omdraaien tussen lezen en bewerken",
    `<div class="nw-adresveld-wrap im-x-adresveld-flip" data-im-x-adr="flip"><div class="im-x-adresveld-vlak im-x-adresveld-voor nw-adresveld"><div><p class="nw-adresveld-kop">Bezoekadres</p><div style="margin-top:10px">${samenvatting("Voorbeeld B.V.")}</div></div><div class="im-x-adresveld-acties"><button class="btn btn-secondary" type="button" data-flip-open>Adres wijzigen</button></div></div><fieldset class="im-x-adresveld-vlak im-x-adresveld-achter nw-adresveld" data-nw-adr inert><legend>Bezoekadres wijzigen</legend>${raster("im-x-adresveld-8", NL)}<div class="im-x-adresveld-acties"><button class="btn btn-primary" type="button" data-flip-klaar>Klaar</button><button class="btn btn-secondary" type="button" data-flip-annuleer>Annuleren</button></div></fieldset></div>`,
    "De kaart draait om: voorkant is het Adresblok, achterkant zijn de velden. *Klaar* controleert de postcode, werkt het blok bij en draait terug; *Annuleren* of Escape zet de oude waarden terug. De verborgen kant is niet bereikbaar voor toetsenbord of schermlezer en de focus gaat mee naar het eerste veld en terug naar de knop.",
  ),
];

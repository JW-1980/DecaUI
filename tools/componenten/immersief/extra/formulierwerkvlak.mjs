// Immersieve varianten van Formulierwerkvlak en FormulierSectie (packages/ui). Klassen: .im-x-formulierwerkvlak-
// Elke variant gebruikt de catalogusklassen van de toestanden (.werkvlak, .werkvlak-kop, .werkvlak-sectie,
// .werkvlak-voet, .field, .input) met echte labels (for/id). Alleen transform en opacity bewegen; reacties 100-200 ms.
// Samenhang: opslaan volgt FormulierVoet ("Opslaan wordt bevestiging"), uitklappen volgt Uitklapper.
import { variant } from "../runtime.mjs";

const p = "im-x-formulierwerkvlak-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
.${p}w { width: 100%; min-width: 0; text-align: left; }
.${p}w .werkvlak { min-width: 0; }
.${p}w .werkvlak-sectie, .${p}w .werkvlak-sectie > div, .${p}w .field { min-width: 0; }
.${p}w .werkvlak-sectie p, .${p}w .werkvlak-kop p { overflow-wrap: anywhere; }
.${p}w .input { width: 100%; min-width: 0; }
.${p}w { container-type: inline-size; }
.${p}w .werkvlak-sectie, .${p}w .werkvlak-sectie .velden { grid-template-columns: minmax(0, 1fr); }
.${p}w .werkvlak-sectie { padding-left: 20px; padding-right: 16px; }
@container (min-width: 640px) { .${p}w .werkvlak-sectie { grid-template-columns: 13rem minmax(0, 1fr); } .${p}w .werkvlak-sectie .velden { grid-template-columns: 1fr 1fr; } }
.${p}w :is(input, button):focus-visible { outline: 3px solid var(--primary); outline-offset: 2px; }
.${p}w .form-footer { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; }
/* Sectie met focus */
.${p}tint .werkvlak-sectie { position: relative; isolation: isolate; }
.${p}tint .werkvlak-sectie::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--surface-low); opacity: 0; transition: opacity 200ms ease; }
.${p}tint .werkvlak-sectie::after { content: ""; position: absolute; left: 4px; top: 12px; bottom: 12px; width: 3px; border-radius: 2px; background: var(--secondary); transform: scaleY(0); transition: transform 200ms ${zacht}; }
.${p}tint .werkvlak-sectie:focus-within::before { opacity: .7; }
.${p}tint .werkvlak-sectie:focus-within::after { transform: none; }
/* Knoplabel dat overvloeit */
.${p}kl { display: inline-grid; }
.${p}kl > span { grid-area: 1 / 1; transition: opacity 160ms ease, transform 180ms ${zacht}; }
.${p}kl .${p}na { opacity: 0; transform: translateY(5px); }
.${p}klaar .${p}kl .${p}voor { opacity: 0; transform: translateY(-5px); }
.${p}klaar .${p}kl .${p}na { opacity: 1; transform: none; }
/* Fout */
.${p}w .error[hidden], .${p}ok[hidden] { display: none; }
.${p}w .error:not([hidden]), .${p}ok:not([hidden]) { animation: ${p}in 200ms ${zacht}; }
.${p}ok { margin: 4px 0 0; font-size: .8rem; color: var(--succes-tekst); }
.${p}w input[aria-invalid="true"] { border: 2px solid var(--error); }
@keyframes ${p}in { from { opacity: 0; transform: translateY(-3px); } to { opacity: 1; transform: none; } }
/* Voortgang */
.${p}voortgang { flex-basis: 100%; display: grid; gap: 4px; font-size: .8rem; color: var(--on-surface-variant); }
.${p}balk { height: 4px; border-radius: 2px; background: var(--surface-container); overflow: hidden; }
.${p}balk > span { display: block; height: 100%; background: var(--secondary); transform-origin: left; transform: scaleX(var(--v, 0)); transition: transform 240ms ${zacht}; }
/* Plakkende voet */
.${p}scroll { max-height: 380px; overflow-y: auto; }
.${p}scroll .werkvlak-voet { position: sticky; bottom: 0; z-index: 1; }
.${p}scroll .werkvlak-voet::before { content: ""; position: absolute; inset: -10px 0 auto 0; height: 10px; background: linear-gradient(transparent, rgb(11 28 48 / .12)); opacity: 1; transition: opacity 200ms ease; pointer-events: none; }
.${p}scroll.${p}eind .werkvlak-voet::before { opacity: 0; }
/* Niet bewaard */
.${p}stand { display: inline-grid; font-size: .85rem; align-self: center; }
.${p}stand > span { grid-area: 1 / 1; transition: opacity 160ms ease, transform 180ms ${zacht}; }
.${p}stand .${p}gewijzigd { color: var(--on-surface-variant); }
.${p}stand .${p}bewaard { color: var(--succes-tekst); }
.${p}stand [data-zicht="false"] { opacity: 0; transform: translateY(4px); }
/* Inklappen */
.${p}klap .werkvlak-sectie h5 { margin: 0; }
.${p}klap .${p}sk { display: flex; width: 100%; min-height: 44px; align-items: center; justify-content: space-between; gap: 8px; padding: 0; border: 0; background: transparent; font: inherit; font-weight: 600; text-align: left; color: var(--on-surface); cursor: pointer; }
.${p}pijl { display: inline-block; transition: transform 220ms ${zacht}; }
[aria-expanded="true"] > .${p}pijl { transform: rotate(180deg); }
.${p}klap .velden[hidden] { display: none; }
.${p}klap .velden:not([hidden]) { animation: ${p}in 220ms ${zacht}; }
/* Bezig */
.${p}ring { display: none; width: 14px; height: 14px; margin-right: 6px; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: ${p}draai .8s linear infinite; }
.${p}bezig .${p}ring { display: inline-block; }
@keyframes ${p}draai { to { transform: rotate(360deg); } }
.${p}w fieldset { border: 0; margin: 0; padding: 0; min-width: 0; }
.${p}w fieldset:disabled { opacity: .6; transition: opacity 160ms ease; }
@media (prefers-reduced-motion: reduce) { .${p}w *, .${p}w *::before, .${p}w *::after { transition-duration: 0s !important; animation: none !important; } .${p}ring { border-right-color: currentColor; } }
`;

export const js = `
(() => {
  const P = "${p}";
  const postcode = /^[1-9][0-9]{3} ?[A-Za-z]{2}$/;
  function voortgang(w) {
    const v = [...w.querySelectorAll("input[required]")], n = v.filter((i) => i.value.trim() !== "").length;
    const t = w.querySelector("." + P + "tel"); if (t) t.textContent = n + " van " + v.length + " verplichte velden ingevuld";
    const b = w.querySelector("." + P + "balk > span"); if (b) b.style.setProperty("--v", v.length ? n / v.length : 0);
  }
  function zicht(w, gewijzigd) {
    const s = w.querySelector("." + P + "stand"); if (!s) return;
    s.querySelector("." + P + "gewijzigd").dataset.zicht = String(gewijzigd);
    s.querySelector("." + P + "bewaard").dataset.zicht = String(!gewijzigd);
  }
  document.addEventListener("input", (e) => {
    const w = e.target.closest && e.target.closest("." + P + "w"); if (!w) return;
    voortgang(w);
    if (w.querySelector("." + P + "stand")) zicht(w, true);
  });
  document.addEventListener("focusout", (e) => {
    const i = e.target.closest && e.target.closest("." + P + "w input[data-postcode]"); if (!i) return;
    const ok = postcode.test(i.value.trim()), w = i.closest("." + P + "w");
    i.setAttribute("aria-invalid", String(!ok));
    w.querySelector(".error").hidden = ok; w.querySelector("." + P + "ok").hidden = !ok;
  });
  document.addEventListener("submit", (e) => {
    const w = e.target.closest && e.target.closest("." + P + "w"); if (!w) return;
    e.preventDefault();
    const knop = w.querySelector("button[type=submit]");
    const klaar = () => { knop.classList.add(P + "klaar"); w.querySelector("[role=status]").textContent = "Bewaard."; zicht(w, false); clearTimeout(knop._t); knop._t = setTimeout(() => knop.classList.remove(P + "klaar"), 2500); };
    const fs = w.querySelector("fieldset." + P + "veld");
    if (fs) {
      fs.disabled = true; knop.disabled = true; knop.classList.add(P + "bezig"); w.querySelector("[role=status]").textContent = "Bezig met opslaan…";
      setTimeout(() => { fs.disabled = false; knop.disabled = false; knop.classList.remove(P + "bezig"); klaar(); }, 1200);
    } else klaar();
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("." + P + "w ." + P + "sk"); if (!b) return;
    const open = b.getAttribute("aria-expanded") !== "true"; b.setAttribute("aria-expanded", String(open));
    document.getElementById(b.getAttribute("aria-controls")).hidden = !open;
  });
  document.querySelectorAll("." + P + "scroll").forEach((s) => { const z = () => s.classList.toggle(P + "eind", s.scrollTop + s.clientHeight >= s.scrollHeight - 2); s.addEventListener("scroll", z, { passive: true }); z(); });
  document.querySelectorAll("." + P + "w").forEach(voortgang);
})();
`;

let n = 0;
const veld = (label, waarde = "", { verplicht = false, extra = "" } = {}) => {
  const i = `${p}${++n}`;
  return `<div class="field"><label class="label" for="${i}">${label}${verplicht ? " *" : ""}</label><input class="input" id="${i}" value="${waarde}"${verplicht ? " required" : ""}${extra}></div>`;
};
const sectie = (titel, uitleg, velden, kop = null) => `<div class="werkvlak-sectie" role="group" aria-label="${titel}"><div>${kop ?? `<h5>${titel}</h5>`}<p class="muted">${uitleg}</p></div>${velden}</div>`;
const opslaan = (bezig = false) => `<button type="submit" class="btn btn-primary">${bezig ? `<span class="${p}ring" aria-hidden="true"></span>` : ""}<span class="${p}kl"><span class="${p}voor">Opslaan</span><span class="${p}na" aria-hidden="true">✓ Bewaard</span></span></button>`;
const voet = (links = "", rechts = opslaan()) => `<div class="werkvlak-voet"><div class="form-footer" style="border:0;margin:0;padding:0"><div><button type="button" class="btn btn-text">Annuleren</button>${links}</div><div>${rechts}</div></div></div>`;
const werkvlak = (klasse, inhoud, { omschrijving = "Velden met * zijn verplicht", kopExtra = "", voetHtml = voet(), scroll = false } = {}) => {
  const binnen = `<div class="werkvlak-kop"><span class="tegel" aria-hidden="true">+</span><div style="flex:1;min-width:0"><h4>Gegevens van de relatie</h4>${omschrijving ? `<p>${omschrijving}</p>` : ""}</div>${kopExtra}</div>${inhoud}${voetHtml}<p class="sr-only" role="status"></p>`;
  return `<div class="${p}w ${klasse}"><form class="werkvlak" aria-label="Gegevens van de relatie" novalidate>${scroll ? `<div class="${p}scroll">${binnen}</div>` : binnen}</form></div>`;
};
const algemeen = (v = true) => sectie("Algemeen", "Basisgegevens en soort relatie.", `<div class="velden">${veld("Naam", v ? "Bakkerij De Eenvoud BV" : "", { verplicht: true })}${veld("KvK-nummer")}</div>`);
const adres = (v = true) => sectie("Adres", "Vestigingsadres voor offertes en facturen.", `<div class="velden">${veld("Straat en huisnummer", v ? "Keizersgracht 421" : "", { verplicht: true })}${veld("Plaats", v ? "Amsterdam" : "", { verplicht: true })}</div>`);

export const varianten = [
  variant(
    "Sectie met focus tint zacht",
    werkvlak(`${p}tint`, algemeen() + adres()),
    "De sectie waarin de focus staat, krijgt in 200 ms een lichte tint en een accentlijn links; zo is in een lang formulier zichtbaar waar je bent. Het veld zelf houdt de gewone focusrand."
  ),
  variant(
    "Opslaan wordt bevestiging",
    werkvlak("", algemeen() + adres()),
    "Opslaan wordt op dezelfde knop twee seconden ✓ Bewaard, zoals bij FormulierVoet; de status wordt ook voorgelezen. Geen aparte toast nodig."
  ),
  variant(
    "Fout na verlaten van het veld",
    werkvlak("", sectie("Adres", "Vestigingsadres voor offertes en facturen.", `<div class="velden"><div class="field"><label class="label" for="${p}pc">Postcode *</label><input class="input" id="${p}pc" value="1016EK" data-postcode aria-describedby="${p}pc-f"><p class="error" id="${p}pc-f" role="alert" hidden>Vul een geldige postcode in, bijvoorbeeld 1234 AB.</p><p class="${p}ok" role="status" hidden>✓ Postcode in orde</p></div>${veld("Plaats", "Amsterdam", { verplicht: true })}</div>`)),
    "De controle loopt pas als je het veld verlaat: een fout valt zacht in onder het veld (200 ms), een herstel bevestigt met een klein vinkje. Probeer bijvoorbeeld 101 EK."
  ),
  variant(
    "Voortgang verplichte velden",
    werkvlak("", algemeen(false) + adres(false), { kopExtra: `<div class="${p}voortgang"><span class="${p}tel">0 van 3 verplichte velden ingevuld</span><div class="${p}balk" aria-hidden="true"><span></span></div></div>` }),
    "In de kopband groeit een dunne balk mee met het aantal ingevulde verplichte velden; de telling staat als tekst ernaast. Voor lange formulieren met veel verplichte velden."
  ),
  variant(
    "Plakkende actiebalk met schaduw",
    werkvlak("", algemeen() + adres() + sectie("Betaling", "IBAN en betaaltermijn.", `<div class="velden">${veld("IBAN", "NL00 BANK 0123 4567 89")}${veld("Betaaltermijn in dagen", "30")}</div>`), { scroll: true }),
    "In een scrollend werkvlak blijft de actiebalk onderaan staan, met een zachte schaduw zolang er velden onder doorlopen; aan het eind verdwijnt de schaduw."
  ),
  variant(
    "Wijzigingen niet bewaard",
    werkvlak("", algemeen() + adres(), { voetHtml: voet(`<span class="${p}stand" aria-live="polite"><span class="${p}gewijzigd" data-zicht="false">Niet bewaard</span><span class="${p}bewaard" data-zicht="true">Alles bewaard</span></span>`) }),
    "Naast Annuleren staat de stand van het formulier; zodra je iets wijzigt, vloeit Alles bewaard over in Niet bewaard, en na opslaan weer terug."
  ),
  variant(
    "Secties inklappen",
    werkvlak(`${p}klap`, [["Algemeen", "Basisgegevens en soort relatie.", `${veld("Naam", "Bakkerij De Eenvoud BV", { verplicht: true })}${veld("KvK-nummer")}`, true], ["Adres", "Vestigingsadres voor offertes en facturen.", `${veld("Straat en huisnummer", "Keizersgracht 421", { verplicht: true })}${veld("Plaats", "Amsterdam", { verplicht: true })}`, false]].map(([t, u, v, open], i) => sectie(t, u, `<div class="velden" id="${p}sv${i}"${open ? "" : " hidden"}>${v}</div>`, `<h5><button type="button" class="${p}sk" aria-expanded="${open}" aria-controls="${p}sv${i}">${t}<span class="${p}pijl" aria-hidden="true">⌄</span></button></h5>`)).join("")),
    "De titel van een sectie is een knop die de velden in- en uitklapt (220 ms, pijl draait mee). Voor werkvlakken met veel secties waarvan je er meestal één nodig hebt."
  ),
  variant(
    "Bezig schakelt alles uit",
    werkvlak("", `<fieldset class="${p}veld">${algemeen()}${adres()}</fieldset>`, { voetHtml: voet("", opslaan(true)) }),
    "Tijdens opslaan staan de velden en de knop uit, draait een ring in de knop en meldt de status Bezig met opslaan; daarna bevestigt de knop met ✓ Bewaard."
  ),
];

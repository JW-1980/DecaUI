// Schermvullende kaartpagina: twee varianten met diepte (verzoek operator 25-11-2026).
// 1. Kaart die boven een getinte achtergrond zweeft (niveau 3 in rust, niveau 4 bij focus, verzonken velden).
// 2. Vergrendeld scherm: de pagina erachter ligt onder een getinte sluier, de kaart staat er als venster (niveau 4) voor.
// Schaduwen: contactschaduw plus omgevingsschaduw in #0f2a5c; de hogere schaduw staat vooraf op ::after en alleen
// opacity en transform bewegen. Hergebruikt de toestandenklassen (nw-schermvullende-kaartpagina-…) en hun haken.
import { diepte } from "../runtime.mjs";

const D = "im-d-schermvullende-kaartpagina-";
const N = "nw-schermvullende-kaartpagina-";

const PAD = {
  bank: "M3 10l9-6 9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 21h18",
  slot: "M6 11h12v10H6zM12 15v2M8 11V8a4 4 0 0 1 8 0v3",
  oog: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  ooguit: "M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.6 6.6C3.7 8.4 2 12 2 12s4 7 10 7a9.7 9.7 0 0 0 4.4-1M9.9 9.9a3 3 0 0 0 4.2 4.2",
};
const ic = (n, c = "") => `<svg class="${N}i${c}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${PAD[n]}"/></svg>`;
const merk = `<div class="${N}merk"><span class="${N}logo" aria-hidden="true">${ic("bank")}</span><span class="${N}merknaam">Boekhouder</span></div>`;

export const css = `
/* Gedeelde maat: ruimte rond de kaart zodat de schaduw niet wordt afgeknipt. */
.${N}app.${D}vlak { padding: 28px 16px 40px; min-height: 420px; }
/* 1. Kaart boven een getinte achtergrond */
.${D}tint { background: linear-gradient(180deg, color-mix(in srgb, var(--primary) 11%, var(--surface)), color-mix(in srgb, var(--primary) 5%, var(--surface))); }
.${D}zweef { position: relative; width: 100%; max-width: 26rem; min-width: 0; margin-block: auto; transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.${D}zweef > .${N}kaart { z-index: 1; border-color: color-mix(in srgb, var(--outline-variant) 70%, transparent); box-shadow: 0 4px 8px rgba(15,42,92,.08), 0 12px 28px rgba(15,42,92,.12); }
.${D}zweef::after { content: ""; position: absolute; inset: 0; z-index: 0; border-radius: 10px; pointer-events: none; opacity: 0; transition: opacity .3s cubic-bezier(.2,.8,.2,1); box-shadow: 0 8px 16px rgba(15,42,92,.10), 0 24px 56px rgba(15,42,92,.16); }
.${D}zweef:hover, .${D}zweef:focus-within { transform: translateY(-3px); }
.${D}zweef:hover::after, .${D}zweef:focus-within::after { opacity: 1; }
.${D}zweef .${N}kaart { max-width: none; }
/* Verzonken velden: fijne binnenschaduw bovenaan; de knop ligt erboven en zakt bij klikken in. */
.${D}zweef .input { box-shadow: inset 0 2px 3px rgba(15,42,92,.10), inset 0 1px 1px rgba(15,42,92,.08); }
.${D}zweef .input:focus { box-shadow: inset 0 2px 3px rgba(15,42,92,.10), 0 0 0 3px color-mix(in srgb, var(--secondary) 35%, transparent); }
.${D}zweef .btn-primary { position: relative; min-height: 44px; box-shadow: 0 1px 2px rgba(15,42,92,.14), 0 2px 6px rgba(15,42,92,.14); transition: transform .2s cubic-bezier(.2,.8,.2,1); }
.${D}zweef .btn-primary:hover { transform: translateY(-1px); }
.${D}zweef .btn-primary:active { transform: translateY(1px); box-shadow: 0 1px 1px rgba(15,42,92,.16); }
.${D}zweef :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${D}zweef .${N}oog { min-height: 44px; }
.${D}niveau { margin: 0; font-size: .78rem; font-weight: 600; color: var(--primary); }
.${D}niveau > span { display: none; }
.${D}niveau > .${D}n3 { display: inline; }
.${D}zweef:hover .${D}n3, .${D}zweef:focus-within .${D}n3 { display: none; }
.${D}zweef:hover .${D}n4, .${D}zweef:focus-within .${D}n4 { display: inline; }
/* De demo speelt alleen de binnenkomst; het niveau wisselt uitsluitend bij aanwijzen en focus, zodat tekst en diepte gelijk lopen. */
.${D}zweef.${D}demo { animation: ${D}komt .9s cubic-bezier(.2,.8,.2,1) backwards; }
@keyframes ${D}komt { from { opacity: 0; transform: translateY(14px); } }
/* 2. Vergrendeld: pagina erachter onder een sluier, kaart als venster ervoor */
.${D}pagina { position: relative; width: 100%; max-width: 30rem; min-width: 0; margin-block: auto; }
.${D}achter { display: grid; align-content: start; gap: 10px; min-height: 430px; padding: 14px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: 0 1px 2px rgba(15,42,92,.10), 0 1px 3px rgba(15,42,92,.10); }
.${D}achter-kop { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; font-size: .9rem; }
.${D}achter-kop .btn { min-height: 44px; }
.${D}balkjes { display: grid; gap: 8px; }
.${D}balkjes i { display: block; height: 12px; border-radius: 6px; background: var(--surface-container); }
.${D}balkjes i:nth-child(2) { width: 72%; }
.${D}balkjes i:nth-child(3) { width: 48%; }
.${D}balkjes i:nth-child(5) { width: 64%; }
.${D}sluier { position: absolute; inset: -6px; z-index: 1; border-radius: 14px; background: color-mix(in srgb, var(--primary) 26%, transparent); -webkit-backdrop-filter: blur(2px); backdrop-filter: blur(2px); transition: opacity .4s cubic-bezier(.2,.8,.2,1), visibility 0s; }
.${D}venster { position: absolute; z-index: 2; left: 50%; top: 50%; width: calc(100% - 24px); max-width: 22rem; margin: 0; transform: translate(-50%, -50%); transition: transform .4s cubic-bezier(.2,.8,.2,1), opacity .3s ease, visibility 0s; }
.${D}venster > .${N}kaart { max-width: none; background: var(--surface-lowest); box-shadow: 0 2px 4px rgba(15,42,92,.10), 0 8px 16px rgba(15,42,92,.12), 0 24px 56px rgba(15,42,92,.18); }
.${D}venster .input { box-shadow: inset 0 2px 3px rgba(15,42,92,.10), inset 0 1px 1px rgba(15,42,92,.08); }
.${D}venster .btn-primary { min-height: 44px; box-shadow: 0 1px 2px rgba(15,42,92,.14), 0 2px 6px rgba(15,42,92,.14); }
.${D}venster .btn-primary:active { transform: translateY(1px); }
.${D}venster :focus-visible, .${D}pagina :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${D}pagina.${D}open .${D}sluier { opacity: 0; visibility: hidden; transition: opacity .4s cubic-bezier(.2,.8,.2,1), visibility 0s .4s; }
.${D}pagina.${D}open .${D}venster { opacity: 0; visibility: hidden; transform: translate(-50%, -42%); transition: transform .4s cubic-bezier(.2,.8,.2,1), opacity .3s ease, visibility 0s .4s; }
.${D}pagina.${D}demo .${D}venster { animation: ${D}neer .8s cubic-bezier(.2,.8,.2,1) both; }
.${D}pagina.${D}demo .${D}sluier { animation: ${D}sluier .6s ease both; }
@keyframes ${D}neer { from { opacity: 0; transform: translate(-50%, -58%); } }
@keyframes ${D}sluier { from { opacity: 0; } }
.${D}meld { min-height: 1.3em; margin: 8px 0 0; font-size: .8rem; color: var(--on-surface-variant); }
.${D}venster .${N}tekst { margin-bottom: 12px; }
.${D}venster .${N}kaart { padding: 20px; }
.${D}venster .${N}slotrond { margin-bottom: 8px; }
@container (max-width: 359px) { .${D}venster > .${N}kaart { padding: 16px 12px; } .${D}zweef .${N}kaart { padding: 16px 12px; } }
/* Donker thema: schaduw valt weg, dus de hoogte blijft zichtbaar als lichtere vlakken en randen */
:root[data-theme="dark"] .${D}tint { background: linear-gradient(180deg, color-mix(in srgb, var(--primary) 16%, var(--surface)), color-mix(in srgb, var(--primary) 8%, var(--surface))); }
:root[data-theme="dark"] .${D}zweef > .${N}kaart, :root[data-theme="dark"] .${D}venster > .${N}kaart { background: var(--surface-high); border-color: var(--outline); }
:root[data-theme="dark"] .${D}zweef > .${N}kaart { box-shadow: 0 4px 8px rgba(0,0,0,.35), 0 12px 28px rgba(0,0,0,.4); }
:root[data-theme="dark"] .${D}zweef::after { box-shadow: 0 8px 16px rgba(0,0,0,.35), 0 24px 56px rgba(0,0,0,.5); }
:root[data-theme="dark"] .${D}venster > .${N}kaart { box-shadow: 0 2px 4px rgba(0,0,0,.4), 0 8px 16px rgba(0,0,0,.4), 0 24px 56px rgba(0,0,0,.55); }
:root[data-theme="dark"] .${D}sluier { background: rgba(0,0,0,.5); }
:root[data-theme="dark"] .${D}achter { background: var(--surface-low); border-color: var(--outline); }
@media (prefers-reduced-motion: reduce) {
  .${D}zweef, .${D}zweef::after, .${D}zweef .btn-primary, .${D}sluier, .${D}venster { transition: none; }
  .${D}demo, .${D}demo .${D}venster, .${D}demo .${D}sluier { animation: none; }
}
`;

export const js = `
(() => {
  const D = "${D}";
  const vergrendel = (p, focus) => {
    p.classList.remove(D + "open");
    p.querySelector("." + D + "achter").setAttribute("inert", "");
    p.querySelector("." + D + "achter").setAttribute("aria-hidden", "true");
    const v = p.querySelector("." + D + "venster");
    v.removeAttribute("inert");
    p.querySelector("." + D + "meld").textContent = "";
    p.querySelector("." + D + "veld input").value = "";
    if (focus) p.querySelector("." + D + "veld input").focus({ preventScroll: true });
  };
  const ontgrendel = (p) => {
    p.classList.add(D + "open");
    p.querySelector("." + D + "achter").removeAttribute("inert");
    p.querySelector("." + D + "achter").removeAttribute("aria-hidden");
    p.querySelector("." + D + "venster").setAttribute("inert", "");
    p.querySelector("." + D + "meld").textContent = "Voorbeeld: hier opent de administratie. Er is niets gecontroleerd.";
    p.querySelector("." + D + "weer").focus({ preventScroll: true });
  };
  document.addEventListener("submit", (e) => {
    const p = e.target.closest && e.target.closest("." + D + "pagina");
    if (!p) return;
    e.preventDefault();
    ontgrendel(p);
  });
  document.addEventListener("input", (e) => {
    const c = e.target.closest && e.target.closest("." + D + "veld input");
    if (c && e.target.closest("." + D + "pagina")) c.value = c.value.replace(/\\D/g, "");
  });
  document.addEventListener("click", (e) => {
    const p = e.target.closest && e.target.closest("." + D + "pagina");
    if (p && e.target.closest("." + D + "weer")) vergrendel(p, true);
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("." + D + "pagina").forEach((p) => vergrendel(p, false));
  });
})();
`;

const wachtwoord = (id) =>
  `<div class="${N}veld"><label for="${id}">Wachtwoord</label><div class="${N}pw"><input class="input" id="${id}" type="password" autocomplete="current-password"><button type="button" class="${N}oog" data-skp-toon data-skp-oog="${PAD.oog}" data-skp-ooguit="${PAD.ooguit}" aria-pressed="false" aria-controls="${id}">${ic("oog")}<span data-skp-oogtekst>Tonen</span></button></div></div>`;

const v1 = `<div class="${N}app ${D}vlak ${D}tint" data-skp-app><div class="${D}zweef ${D}demo"><section class="${N}kaart" data-vast aria-labelledby="${D}t1">${merk}<h4 class="${N}titel" id="${D}t1">Aanmelden</h4><p class="${N}tekst">Meld u aan om verder te gaan met uw administratie.</p><form class="${N}form" id="${D}f1" data-skp-form action="#" novalidate><div class="${N}veld"><label for="${D}e1">E-mailadres</label><input class="input" id="${D}e1" type="email" autocomplete="username" placeholder="naam@voorbeeld.example"></div>${wachtwoord(`${D}w1`)}<button type="submit" class="btn btn-primary">Aanmelden</button><p class="${N}status" role="status" data-skp-status></p><p class="${D}niveau"><span class="${D}n3">Kaart op niveau 3, in rust</span><span class="${D}n4">Kaart op niveau 4, opgetild</span></p></form><p class="${N}onder"><button type="button" class="btn btn-text">Wachtwoord vergeten?</button></p></section></div></div>`;

const v2 = `<div class="${N}app ${D}vlak" data-skp-app><div class="${D}pagina ${D}demo"><div class="${D}achter" inert aria-hidden="true"><div class="${D}achter-kop"><b>Overzicht</b><button type="button" class="btn btn-secondary ${D}weer">Vergrendelen</button></div><div class="${D}balkjes"><i></i><i></i><i></i><i></i><i></i><i></i></div></div><div class="${D}sluier" aria-hidden="true"></div><div class="${D}venster"><section class="${N}kaart" data-vast aria-labelledby="${D}t2">${merk}<span class="${N}slotrond" aria-hidden="true">${ic("slot", ` ${N}slot-i`)}</span><h4 class="${N}titel" id="${D}t2">Boekhouder is vergrendeld</h4><p class="${N}tekst">Voer de zescijferige code uit uw authenticator-app in.</p><form class="${N}form" action="#" novalidate><div class="${N}veld ${D}veld"><label for="${D}c2">Code</label><input class="input ${N}codeveld" id="${D}c2" type="text" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="000000"></div><button type="submit" class="btn btn-primary">Ontgrendelen</button></form></section></div><p class="${D}meld" role="status"></p></div></div>`;

export const varianten = [
  diepte(
    "Kaart boven een getinte achtergrond",
    v1,
    "De pagina krijgt een zachte blauwe tint; de kaart ligt daar als los vel op niveau 3 met een korte contactschaduw en een brede omgevingsschaduw. De invoervelden zijn verzonken met een fijne binnenschaduw bovenaan en de actieknop ligt er juist bovenop en zakt in bij klikken. Bij focus binnen de kaart of bij aanwijzen komt de kaart 3 px omhoog en verschijnt de schaduw van niveau 4, vooraf klaargezet op een pseudo-element zodat alleen opacity en transform bewegen. De tekst onder de knop noemt het niveau, dus de diepte is nooit het enige teken. In een donker thema is de kaart lichter dan de achtergrond met een duidelijke rand. Gebruik dit voor aanmelden, waar de kaart het enige is waar de aandacht heen moet.",
  ),
  diepte(
    "Vergrendeld: venster voor de pagina",
    v2,
    "De pagina erachter ligt onder een getinte sluier met een lichte vervaging, de kaart staat er als venster op niveau 4 voor, met een korte, een middelbare en een brede schaduw. Ontgrendelen laat de sluier verdwijnen en de kaart wegzakken; de pagina erachter is vergrendeld voor toetsenbord en schermlezer zolang de kaart voor staat (inert) en komt daarna beschikbaar, waarna de focus naar Vergrendelen gaat. Vergrendelen zet de kaart terug en de focus in het codeveld. Alleen opacity en transform bewegen; bij verminderde beweging wisselt de toestand direct. Demonstratie: er wordt niets gecontroleerd. Gebruik dit wanneer de gebruiker na inactiviteit terugkomt op de plek waar hij was.",
  ),
];

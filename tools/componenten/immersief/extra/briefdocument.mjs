// Aanvullende immersieve varianten van BriefDocument. Klassen: .im-x-briefdocument-
// Elke variant die iets toont, vraagt een zichtbare handeling (klik, tik of Enter), niet alleen aanwijzen.
import { variant } from "../runtime.mjs";

const p = "im-x-briefdocument-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
.${p}vak { display: grid; justify-items: center; gap: 10px; width: 100%; max-width: 340px; min-width: 0; }
.${p}brief { position: relative; width: 100%; min-width: 0; min-height: 230px; padding: 20px; border: 1px solid var(--outline-variant); background: #fff; box-shadow: 0 4px 14px rgba(12,25,56,.08); text-align: left; font-size: .84rem; overflow: hidden; overflow-wrap: anywhere; }
.${p}brief p { margin: 0 0 8px; }
.${p}hoofd { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 10px; margin-bottom: 14px; }
.${p}hoofd .muted { margin: 0; font-size: .76rem; }
.${p}knoppen { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
.${p}hint { margin: 0; font-size: .78rem; color: var(--on-surface-variant); text-align: center; }
/* 1. Memo */
.${p}memo dl { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 4px 10px; margin: 0 0 10px; }
.${p}memo dt { font-weight: 700; }
.${p}memo dd { margin: 0; }
.${p}memo .${p}body { opacity: 0; visibility: hidden; transform: translateY(6px); transition: opacity .45s ease, transform .5s ${zacht}, visibility 0s linear .5s; }
.${p}memo .${p}dicht { position: absolute; left: 0; right: 0; bottom: 0; top: 110px; display: grid; place-content: center; justify-items: center; gap: 6px; padding: 10px; border-top: 1px dashed var(--outline-variant); background: linear-gradient(180deg, rgba(255,255,255,.7), #f3f6fd); transition: opacity .4s ease, visibility 0s linear .4s; }
.${p}memo.${p}open .${p}body { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
.${p}memo.${p}open .${p}dicht { opacity: 0; visibility: hidden; }
/* 2. Logo */
.${p}logo { display: inline-block; margin-bottom: 16px; font-weight: 800; letter-spacing: .14em; color: var(--primary); }
.${p}logo i { display: inline-block; font-style: normal; opacity: .25; transition: opacity .45s ease, transform .5s ${zacht}; transform: translateY(3px); transition-delay: calc(var(--i) * 70ms); }
.${p}logobrief.${p}open .${p}logo i { opacity: 1; transform: none; }
.${p}logobrief .${p}r { opacity: 0; visibility: hidden; transition: opacity .5s ease 0s, visibility 0s linear .5s; }
.${p}logobrief.${p}open .${p}r { opacity: 1; visibility: visible; transition: opacity .5s ease calc(.4s + var(--i) * 100ms), visibility 0s linear 0s; }
.${p}logobrief .${p}plaats { display: grid; gap: 8px; }
.${p}logobrief .${p}plaats span { display: block; height: 9px; border-radius: 5px; background: var(--surface-container); transition: opacity .4s ease; }
.${p}logobrief.${p}open .${p}plaats { display: none; }
/* 3. Omslaan */
.${p}boek { position: relative; width: 100%; perspective: 1200px; display: grid; }
.${p}boek > .${p}brief { grid-area: 1 / 1; backface-visibility: hidden; transition: transform .8s ${zacht}; transform-origin: left center; }
.${p}boek > .${p}achter { transform: rotateY(180deg); }
.${p}boek.${p}om > .${p}voor { transform: rotateY(-180deg); }
.${p}boek.${p}om > .${p}achter { transform: rotateY(0deg); }
.${p}boek > .${p}brief { display: flex; flex-direction: column; }
.${p}voet { margin-top: auto; padding-top: 6px; border-top: 1px solid var(--outline-variant); color: var(--on-surface-variant); font-size: .74rem; }
/* 4. Velden markeren */
.${p}veld { position: relative; z-index: 0; white-space: nowrap; }
.${p}veld::before { content: ""; position: absolute; inset: -1px -3px; z-index: -1; border-radius: 3px; background: #fff3b0; transform: scaleX(0); transform-origin: left; transition: transform .55s ${zacht}; transition-delay: calc(var(--i) * 120ms); }
.${p}markeer.${p}aan .${p}veld::before { transform: scaleX(1); }
.${p}telveld { margin: 0; font-size: .78rem; color: var(--on-surface-variant); }
/* 5. Verzenden met bevestiging */
.${p}bevestig { display: none; width: 100%; padding: 12px; border: 1px solid var(--info-rand); border-radius: 8px; background: var(--info-vlak); font-size: .82rem; text-align: left; }
.${p}vak.${p}vraag .${p}bevestig { display: block; animation: ${p}uitvouw .5s ${zacht}; }
@keyframes ${p}uitvouw { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
.${p}vak [hidden] { display: none !important; }
.${p}bevestig p { margin: 0 0 8px; }
.${p}bevestig .${p}knoppen { justify-content: flex-start; }
/* 6. Adres ontbreekt */
.${p}adres { position: relative; margin-bottom: 12px; padding: 10px; border: 1.5px dashed var(--aandacht-rand); border-radius: 6px; color: var(--aandacht-tekst); background: var(--aandacht-vlak); font-size: .78rem; }
.${p}adres::after { content: ""; position: absolute; inset: -4px; border-radius: 9px; border: 2px solid var(--aandacht-rand); opacity: 0; transform: scale(.98); transition: opacity .4s ease, transform .5s ${zacht}; pointer-events: none; }
.${p}vak:has(.${p}adresknop:hover) .${p}adres::after, .${p}vak:has(.${p}adresknop:focus-visible) .${p}adres::after { opacity: 1; transform: none; }
.${p}adres.${p}gevuld { border-style: solid; border-color: var(--outline-variant); background: #fff; color: var(--on-surface); animation: ${p}vul .5s ${zacht}; }
@keyframes ${p}vul { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .${p}vak *, .${p}vak *::before, .${p}vak *::after { transition: none !important; animation: none !important; } }
`;

export const js = `
(() => {
  const P = "${p}";
  const doe = (e, attr) => e.target.closest && e.target.closest("[data-" + P + attr + "]");
  document.addEventListener("click", (e) => {
    let k;
    if ((k = doe(e, "open"))) { // memo en logo: tonen
      const b = document.getElementById(k.getAttribute("aria-controls"));
      const open = !b.classList.contains(P + "open");
      b.classList.toggle(P + "open", open); k.setAttribute("aria-expanded", String(open));
      k.textContent = open ? k.dataset.imXBriefdocumentDicht : k.dataset.imXBriefdocumentTekst;
    }
    if ((k = doe(e, "blad"))) {
      const boek = k.closest("." + P + "vak").querySelector("." + P + "boek"), om = !boek.classList.contains(P + "om");
      boek.classList.toggle(P + "om", om);
      boek.querySelector("." + P + "voor").inert = om; boek.querySelector("." + P + "achter").inert = !om;
      k.textContent = om ? "← Vorige pagina" : "Volgende pagina →";
      k.closest("." + P + "vak").querySelector("[role=status]").textContent = om ? "Pagina 2 van 2" : "Pagina 1 van 2";
    }
    if ((k = doe(e, "markeer"))) {
      const b = k.closest("." + P + "vak").querySelector("." + P + "markeer"), aan = !b.classList.contains(P + "aan");
      b.classList.toggle(P + "aan", aan); k.setAttribute("aria-pressed", String(aan));
    }
    if ((k = doe(e, "verstuur"))) { const v = k.closest("." + P + "vak"); v.classList.add(P + "vraag"); setTimeout(() => v.querySelector("[data-" + P + "annuleer]").focus({ preventScroll: true }), 60); }
    if ((k = doe(e, "annuleer"))) { const v = k.closest("." + P + "vak"); v.classList.remove(P + "vraag"); v.querySelector("[data-" + P + "verstuur]").focus({ preventScroll: true }); }
    if ((k = doe(e, "akkoord"))) { const v = k.closest("." + P + "vak"); v.classList.remove(P + "vraag"); v.querySelector("[data-" + P + "status]").textContent = "Bevestigd door jou. In dit voorbeeld wordt niets verstuurd."; v.querySelector("[data-" + P + "verstuur]").focus({ preventScroll: true }); }
    if ((k = doe(e, "adres"))) {
      const a = k.closest("." + P + "vak").querySelector("." + P + "adres");
      a.dataset.origineel = a.innerHTML;
      a.classList.add(P + "gevuld"); a.innerHTML = "Bakkerij De Korf B.V.<br>Korenstraat 12<br>3511 AB Utrecht"; k.hidden = true;
      a.tabIndex = -1; a.focus({ preventScroll: true });
      k.closest("." + P + "vak").querySelector("[role=status]").textContent = "Adres ingevuld uit de relatiegegevens.";
    }
  });
  document.addEventListener("im-herspeel", (e) => {
    const f = e.target;
    f.querySelectorAll("[data-" + P + "open][aria-expanded=true], [data-" + P + "markeer][aria-pressed=true]").forEach((k) => k.click());
    f.querySelectorAll("." + P + "boek." + P + "om").forEach((b) => b.closest("." + P + "vak").querySelector("[data-" + P + "blad]").click());
    f.querySelectorAll("." + P + "vraag").forEach((v) => v.classList.remove(P + "vraag"));
    f.querySelectorAll("[data-" + P + "status]").forEach((t) => { t.textContent = ""; });
    f.querySelectorAll("." + P + "gevuld").forEach((a) => {
      a.classList.remove(P + "gevuld"); a.innerHTML = a.dataset.origineel; a.removeAttribute("tabindex");
      const v = a.closest("." + P + "vak"); v.querySelector("[data-" + P + "adres]").hidden = false;
      v.querySelector("[role=status]").textContent = "";
    });
  });
})();
`;

const knop = (id, tekst, dicht) => `<button type="button" class="btn btn-secondary" data-${p}open aria-expanded="false" aria-controls="${id}" data-im-x-briefdocument-tekst="${tekst}" data-im-x-briefdocument-dicht="${dicht}">${tekst}</button>`;

export const varianten = [
  variant(
    "Memo openen",
    `<div class="${p}vak"><article class="${p}brief ${p}memo" id="${p}m1" aria-label="Memo jaarafsluiting (fictief)"><p class="kicker">Memo</p><dl><dt>Aan</dt><dd>directie</dd><dt>Van</dt><dd>administratie</dd><dt>Onderwerp</dt><dd>jaarafsluiting</dd></dl><p class="${p}body">De jaarafsluiting 2026 is klaar voor controle. Graag uw akkoord vóór 15 januari.</p><div class="${p}dicht" aria-hidden="true"><span class="muted">Inhoud verborgen</span></div></article>${knop(`${p}m1`, "Memo openen", "Memo inklappen")}</div>`,
    "De kop is zichtbaar; de knop Memo openen laat de inhoud rustig verschijnen en heet daarna Memo inklappen. Voor een lijst met interne memo's."
  ),
  variant(
    "Briefhoofd dat zich opbouwt",
    `<div class="${p}vak"><article class="${p}brief ${p}logobrief" id="${p}l1" aria-label="Brief met logo (fictief)"><div class="${p}logo" role="img" aria-label="Logo Studio Lindeboom">${[..."LINDEBOOM"].map((c, i) => `<i style="--i:${i}">${c}</i>`).join("")}</div><div class="${p}plaats" aria-hidden="true"><span style="width:60%"></span><span style="width:90%"></span><span style="width:75%"></span></div><p class="${p}r" style="--i:0">Geachte heer Jansen,</p><p class="${p}r" style="--i:1">Hierbij ontvangt u de offerte voor het onderhoud in 2027.</p><p class="${p}r" style="--i:2">Met vriendelijke groet,</p></article>${knop(`${p}l1`, "Voorbeeld tonen", "Voorbeeld verbergen")}<p class="${p}hint">Klik om de brief met je huisstijl te zien.</p></div>`,
    "Eerst staan er grijze plaatshouders; Voorbeeld tonen laat het logo letter voor letter inkleuren en de tekst verschijnen. Voor de toestand Met logo bij het kiezen van een sjabloon."
  ),
  variant(
    "Pagina omslaan",
    `<div class="${p}vak"><div class="${p}boek"><article class="${p}brief ${p}voor" aria-label="Brief, pagina 1"><div class="${p}hoofd"><strong>Bakkerij De Korf B.V.</strong><p class="muted">Utrecht, 25-11-2026</p></div><p><strong>Betreft: betalingsherinnering</strong></p><p>Geachte heer Jansen,</p><p>Wij verzoeken u het openstaande bedrag van €&nbsp;1.234,56 te voldoen.</p><p class="${p}voet" style="margin-top:auto">Pagina 1 van 2</p></article><article class="${p}brief ${p}achter" aria-label="Brief, pagina 2" inert><p>…vervolg van de brief.</p><p>Met vriendelijke groet,</p><p>Bakkerij De Korf B.V.</p><p class="${p}voet" style="margin-top:auto">Pagina 2 van 2</p></article></div><button type="button" class="btn btn-secondary" data-${p}blad>Volgende pagina →</button><p class="${p}hint" role="status" aria-live="polite">Pagina 1 van 2</p></div>`,
    "De knop slaat de pagina om als in een boek (draaiing om de linkerrand); de verborgen pagina is inert, dus de focus komt er niet. Voor de toestand Pagina 2."
  ),
  variant(
    "Samenvoegvelden markeren",
    `<div class="${p}vak"><article class="${p}brief ${p}markeer" aria-label="Herinnering met samenvoegvelden (fictief)"><div class="${p}hoofd"><strong>Studio Lindeboom</strong><p class="muted">Utrecht, <span class="${p}veld" style="--i:0">25-11-2026</span></p></div><p>Geachte <span class="${p}veld" style="--i:1">heer Jansen</span>,</p><p>Factuur <span class="${p}veld" style="--i:2">2026-0142</span> van <span class="${p}veld" style="--i:3">€&nbsp;1.234,56</span> staat nog open.</p></article><button type="button" class="btn btn-secondary" data-${p}markeer aria-pressed="false">Ingevulde velden markeren</button><p class="${p}telveld">4 velden komen uit de administratie.</p></div>`,
    "De knop legt na elkaar een zachtgele markering onder elk veld dat uit de administratie komt, zodat je vóór verzenden ziet wat er automatisch is ingevuld. Nogmaals klikken haalt de markering weg."
  ),
  variant(
    "Verzenden vraagt bevestiging",
    `<div class="${p}vak"><article class="${p}brief" aria-label="Herinnering (fictief)" style="min-height:160px"><div class="${p}hoofd"><strong>Studio Lindeboom</strong><p class="muted">25-11-2026</p></div><p>Geachte heer Jansen,</p><p>Factuur 2026-0142 van €&nbsp;1.234,56 staat nog open.</p></article><button type="button" class="btn btn-primary" data-${p}verstuur>Versturen…</button><div class="${p}bevestig" role="group" aria-label="Bevestigen"><p><strong>Precies deze brief versturen?</strong> Aan bakkerij@voorbeeld.example, via je eigen mailverbinding.</p><div class="${p}knoppen"><button type="button" class="btn btn-primary" data-${p}akkoord>Ja, versturen</button><button type="button" class="btn btn-text" data-${p}annuleer>Annuleren</button></div></div><p class="${p}hint" data-${p}status role="status" aria-live="polite"></p></div>`,
    "Versturen… opent eerst rustig een bevestiging die zegt wat er precies gaat en waarheen; pas na Ja, versturen gaat het (in dit voorbeeld niets). Verzenden blijft altijd een menselijke handeling."
  ),
  variant(
    "Adres ontbreekt",
    `<div class="${p}vak"><article class="${p}brief" aria-label="Brief zonder adres (fictief)" style="min-height:190px"><div class="${p}adres">Adres van de ontvanger ontbreekt.</div><p><strong>Betreft: algemene mededeling</strong></p><p>Geachte heer, mevrouw,</p></article><button type="button" class="btn btn-secondary ${p}adresknop" data-${p}adres>Adres invullen uit relatie</button><p class="${p}hint" role="status" aria-live="polite"></p></div>`,
    "Het lege adresvak is gestippeld en geel; bij aanwijzen of focus van de knop licht het vak op, zodat je ziet waar de knop over gaat. Klikken vult het adres zacht in. Voor de toestand Zonder adres."
  ),
];
